require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken'); 
const crypto = require('crypto');
const pool = require('./db');
const { sendDonationRequest } = require('./bot');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-key-change-in-prod';

// --- CONFIGURATION ---
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123'; 

// DISCORD CONFIG
const DISCORD_CLIENT_ID = process.env.DISCORD_CLIENT_ID || '1470138646324580577';
const DISCORD_CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET || 'k_dpZKlVeepNe3Wd8TQy8JxHCOxWuUpC';
// Redirect URI for production should be dynamic or env var
const DISCORD_REDIRECT_URI = process.env.DISCORD_REDIRECT_URI || 'http://localhost:5173'; 

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Middleware
app.use(cors()); 
app.use(express.json());
app.use('/uploads', express.static(uploadDir)); 

// Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// --- API ROUTES ---

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password, email } = req.body;
    if (!username || !password || !email) {
      return res.status(400).json({ success: false, message: 'Все поля обязательны' });
    }
    const userCheck = await pool.query('SELECT id FROM users WHERE username = $1 OR email = $2', [username, email]);
    if (userCheck.rows.length > 0) return res.status(400).json({ success: false, message: 'Пользователь уже существует' });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const newUser = await pool.query(
      `INSERT INTO users (username, email, password_hash, is_blocked, created_at) VALUES ($1, $2, $3, false, NOW()) RETURNING id, username, email`,
      [username, email, passwordHash]
    );
    res.json({ success: true, user: newUser.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { login, password } = req.body;
    const result = await pool.query('SELECT * FROM users WHERE username = $1 OR email = $1', [login]);
    if (result.rows.length === 0) return res.status(400).json({ success: false, message: 'Неверный логин или пароль' });

    const user = result.rows[0];
    if (user.is_blocked) return res.status(403).json({ success: false, message: 'Аккаунт заблокирован' });

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return res.status(400).json({ success: false, message: 'Неверный логин или пароль' });

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ success: true, token, user: { id: user.id, username: user.username, email: user.email, steam_id: user.steam_id, discord_id: user.discord_id, created_at: user.created_at } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

app.get('/api/auth/me', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const result = await pool.query('SELECT id, username, email, steam_id, discord_id, created_at FROM users WHERE id = $1', [decoded.id]);
    if (result.rows.length === 0) return res.status(404).json({ success: false });
    res.json({ success: true, user: result.rows[0] });
  } catch (err) {
    res.status(401).json({ success: false });
  }
});

// User Profile
app.post('/api/user/update-steam', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const { steam_id } = req.body;
    await pool.query('UPDATE users SET steam_id = $1 WHERE id = $2', [steam_id, decoded.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

app.post('/api/user/link-discord', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false });
  try {
    const { code } = req.body;
    const params = new URLSearchParams({
      client_id: DISCORD_CLIENT_ID,
      client_secret: DISCORD_CLIENT_SECRET,
      grant_type: 'authorization_code',
      code,
      redirect_uri: DISCORD_REDIRECT_URI,
    });
    const tokenResponse = await fetch('https://discord.com/api/oauth2/token', { method: 'POST', body: params, headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
    const tokenData = await tokenResponse.json();
    if (tokenData.error) return res.status(400).json({ success: false, message: tokenData.error_description });

    const userResponse = await fetch('https://discord.com/api/users/@me', { headers: { authorization: `${tokenData.token_type} ${tokenData.access_token}` } });
    const userData = await userResponse.json();
    
    const decoded = jwt.verify(token, JWT_SECRET);
    await pool.query('UPDATE users SET discord_id = $1 WHERE id = $2', [userData.id, decoded.id]);
    res.json({ success: true, username: userData.username });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// Donation Routes
app.post('/api/donate', upload.single('screenshot'), async (req, res) => {
  try {
    const { steamId, method, amount } = req.body;
    if (!req.file) return res.status(400).json({ success: false, message: 'Screenshot required' });

    const publicUrl = `/uploads/${req.file.filename}`;
    const amountReceived = Math.floor(Number(amount) * 2);
    const dbMethod = method === 'Monobank' ? 'MONOBANK' : 'USDT_TRC20';

    const result = await pool.query(
      `INSERT INTO donation_requests (steam_id, payment_method, amount, amount_with_bonus, status, screenshot_url, created_at) 
       VALUES ($1, $2, $3, $4, 'PENDING', $5, NOW()) RETURNING *`,
      [steamId, dbMethod, amount, amountReceived, publicUrl]
    );

    const donation = result.rows[0];
    donation.full_path = req.file.path;
    sendDonationRequest(donation).catch(e => console.error(e));

    res.json({ success: true, donationId: donation.id });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.get('/api/donate/status/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT status, reject_reason FROM donation_requests WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ success: false });
    res.json({ success: true, status: result.rows[0].status, reason: result.rows[0].reject_reason });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// Admin Routes
const checkAdmin = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader || authHeader !== `Bearer ${ADMIN_PASSWORD}`) return res.status(401).json({ success: false });
  next();
};

app.post('/api/admin/login', (req, res) => {
  if (req.body.password === ADMIN_PASSWORD) res.json({ success: true });
  else res.status(401).json({ success: false });
});

app.get('/api/admin/donations', checkAdmin, async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM donation_requests ORDER BY CASE WHEN status = 'PENDING' THEN 1 ELSE 2 END, created_at DESC LIMIT 50`);
    res.json({ success: true, donations: result.rows });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

app.post('/api/admin/update-status', checkAdmin, async (req, res) => {
  try {
    const { id, status, reason } = req.body;
    await pool.query('UPDATE donation_requests SET status = $1, reject_reason = $2 WHERE id = $3', [status, reason, id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// --- SERVE STATIC FILES (REACT APP) ---
// This must be after API routes
const distPath = path.join(__dirname, '../dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  // Catch-all route for SPA
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.send('<h1>Server is running</h1><p>Frontend not found. Did you run `npm run build`?</p>');
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT}`);
});