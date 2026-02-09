import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { InputSection } from './components/InputSection';
import { PaymentGateway } from './components/PaymentGateway';
import { InfoBlock } from './components/InfoBlock';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Shop } from './components/Shop';
import { MoneyForVideo } from './components/MoneyForVideo';
import { PaymentConfirmation } from './components/PaymentConfirmation';
import { PrivacyPolicy, PublicOffer, ProjectRules } from './components/LegalDocuments';
import { AdminPanel } from './components/AdminPanel';
import { Auth } from './components/Auth';
import { UserCabinet } from './components/UserCabinet';
import { PaymentMethodType, Step, User } from './types';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Gamepad2, ChevronDown, Headset, Banknote, ShoppingBag, User as UserIcon, LogIn } from 'lucide-react';

// Use relative path for API. Vite proxy handles this in dev, Express handles it in prod.
const API_URL = '/api';

const App: React.FC = () => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType | null>(null);
  const [steamId, setSteamId] = useState<string>('');
  const [amount, setAmount] = useState<number>(100);
  const [step, setStep] = useState<Step>(Step.SELECT_METHOD);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [resetToken, setResetToken] = useState<string | null>(null);

  // Check for token on mount and URL Params (Discord/Reset)
  useEffect(() => {
    const init = async () => {
      // 1. Check URL Params
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');
      const rToken = urlParams.get('reset_token');

      const storedToken = localStorage.getItem('token');

      // 2. Load User if logged in
      if (storedToken) {
        try {
          const res = await fetch(`${API_URL}/auth/me`, {
            headers: { 'Authorization': `Bearer ${storedToken}` }
          });
          const data = await res.json();
          if (data.success) {
            setUser(data.user);
            
            // Handle Discord Callback if logged in
            if (code) {
               await handleDiscordCallback(code, storedToken);
            }
          } else {
            localStorage.removeItem('token');
          }
        } catch (err) {
          localStorage.removeItem('token');
        }
      }

      // 3. Handle Reset Token (regardless of auth)
      if (rToken) {
          setResetToken(rToken);
          setStep(Step.RESET_PASSWORD);
          // Clean URL
          window.history.replaceState({}, document.title, "/");
      }

      setIsAuthChecking(false);
    };

    init();
  }, []);

  const handleDiscordCallback = async (code: string, token: string) => {
      try {
          const res = await fetch(`${API_URL}/user/link-discord`, {
              method: 'POST',
              headers: { 
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify({ code })
          });
          const data = await res.json();
          if (data.success) {
              alert(`Discord успешно привязан: ${data.username}`);
              window.location.href = "/"; 
          } else {
              alert(`Ошибка привязки Discord: ${data.message}`);
          }
      } catch (e) {
          console.error(e);
      }
  };

  const handleLoginSuccess = (token: string, userData: User) => {
    localStorage.setItem('token', token);
    setUser(userData);
    setStep(Step.CABINET);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setStep(Step.SELECT_METHOD);
  };

  const handleSelectMethod = (method: PaymentMethodType) => {
    setSelectedMethod(method);
  };

  const handleContinueToInput = () => {
    if (selectedMethod) {
      setStep(Step.INPUT_DATA);
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }
  };

  const handleProceedToPayment = () => {
    setStep(Step.PAYMENT_PROCESS);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToMethod = () => {
    setStep(Step.SELECT_METHOD);
  };

  const handleBackToInput = () => {
    setStep(Step.INPUT_DATA);
  };

  const handleProceedToConfirmation = () => {
    setStep(Step.PAYMENT_CONFIRMATION);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenShop = () => {
    setStep(Step.SHOP);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMoneyForVideo = () => {
    setStep(Step.MONEY_FOR_VIDEO);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (newStep: Step) => {
    setStep(newStep);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthClick = () => {
    if (user) {
      handleNavigate(Step.CABINET);
    } else {
      handleNavigate(Step.LOGIN);
    }
  };

  // Helper to check if we are on a "Static" home page view
  const isHomeView = step === Step.SELECT_METHOD || step === Step.INPUT_DATA;

  return (
    <div className="min-h-screen text-white font-sans selection:bg-gmod-accent/30 selection:text-white bg-[#0f1014]">
      {/* Modern Blurred Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0f1014]/60 backdrop-blur-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex justify-between items-center">
          {/* Logo */}
          <div 
            className="font-display font-bold text-2xl tracking-wider select-none cursor-pointer flex items-center gap-2"
            onClick={() => handleNavigate(Step.SELECT_METHOD)}
          >
            KYIV<span className="text-gmod-cyan">RP</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
             {['Главная', 'Правила', 'Форум', 'Бан-лист'].map((item) => (
               <button 
                 key={item} 
                 className="text-sm font-medium text-gray-400 hover:text-white transition-colors hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                 onClick={() => {
                   if (item === 'Главная') handleNavigate(Step.SELECT_METHOD);
                   if (item === 'Правила') handleNavigate(Step.RULES);
                   // Other links placeholder
                 }}
               >
                 {item}
               </button>
             ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={handleOpenMoneyForVideo}
              className="px-4 py-2 rounded-lg bg-gmod-accent/10 hover:bg-gmod-accent/20 text-gmod-cyan text-xs font-bold uppercase tracking-wider transition-colors border border-gmod-accent/20"
            >
               Деньги за видео
            </button>

            <button 
              onClick={handleOpenShop}
              className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider transition-colors border border-white/5 flex items-center gap-2"
            >
               <ShoppingBag size={14} />
               Магазин
            </button>

            <button 
              onClick={handleAuthClick}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-black hover:bg-gray-200 transition-colors text-xs font-bold uppercase tracking-wider"
            >
               {user ? <UserIcon size={14} /> : <LogIn size={14} />}
               {user ? 'Кабинет' : 'Войти'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-white/80 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-x-0 top-16 md:hidden bg-[#0f1014] border-b border-white/10 z-40 overflow-hidden"
          >
             <div className="p-6 space-y-4">
                <button onClick={() => handleNavigate(Step.SELECT_METHOD)} className="block w-full text-left p-3 rounded-lg hover:bg-white/5 font-medium">Главная</button>
                <button onClick={() => handleNavigate(Step.RULES)} className="block w-full text-left p-3 rounded-lg hover:bg-white/5 font-medium">Правила</button>
                <button onClick={handleOpenShop} className="block w-full text-left p-3 rounded-lg hover:bg-white/5 font-medium">Магазин услуг</button>
                <button onClick={handleOpenMoneyForVideo} className="block w-full text-left p-3 rounded-lg hover:bg-white/5 font-medium">Деньги за видео</button>
                <button onClick={handleAuthClick} className="block w-full text-left p-3 rounded-lg bg-white text-black font-bold flex items-center gap-2 justify-center">
                  {user ? 'Личный кабинет' : 'Войти в аккаунт'}
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {step === Step.SELECT_METHOD && (
            <motion.div key="hero" exit={{ opacity: 0 }}>
              <Hero 
                selectedMethod={selectedMethod} 
                onSelectMethod={handleSelectMethod} 
                onContinue={handleContinueToInput}
              />
            </motion.div>
          )}

          {step === Step.INPUT_DATA && (
            <motion.div key="input">
              <InputSection
                method={selectedMethod!}
                steamId={steamId}
                amount={amount}
                setSteamId={setSteamId}
                setAmount={setAmount}
                onProceed={handleProceedToPayment}
                onBack={handleBackToMethod}
              />
            </motion.div>
          )}

          {step === Step.PAYMENT_PROCESS && (
            <motion.div key="payment">
              <PaymentGateway
                method={selectedMethod!}
                amount={amount}
                steamId={steamId}
                onBack={handleBackToInput}
                onConfirm={handleProceedToConfirmation}
              />
            </motion.div>
          )}

          {step === Step.PAYMENT_CONFIRMATION && (
            <motion.div key="confirmation">
              <PaymentConfirmation
                method={selectedMethod!}
                amount={amount}
                steamId={steamId}
                onBack={handleProceedToPayment}
              />
            </motion.div>
          )}

          {step === Step.SHOP && <Shop key="shop" />}
          {step === Step.MONEY_FOR_VIDEO && <MoneyForVideo key="video" />}
          {step === Step.RULES && <ProjectRules onBack={() => handleNavigate(Step.SELECT_METHOD)} key="rules" />}
          {step === Step.OFFER && <PublicOffer onBack={() => handleNavigate(Step.SELECT_METHOD)} key="offer" />}
          {step === Step.PRIVACY && <PrivacyPolicy onBack={() => handleNavigate(Step.SELECT_METHOD)} key="privacy" />}
          {step === Step.ADMIN && <AdminPanel onExit={() => handleNavigate(Step.SELECT_METHOD)} key="admin" />}
          
          {(step === Step.LOGIN || step === Step.REGISTER || step === Step.FORGOT_PASSWORD || step === Step.RESET_PASSWORD) && (
             <Auth 
               key="auth"
               mode={
                   step === Step.LOGIN ? 'LOGIN' : 
                   step === Step.REGISTER ? 'REGISTER' : 
                   step === Step.FORGOT_PASSWORD ? 'FORGOT' : 'RESET'
               }
               onNavigate={handleNavigate}
               onLoginSuccess={handleLoginSuccess}
               resetToken={resetToken}
             />
          )}

          {step === Step.CABINET && user && (
             <UserCabinet 
               key="cabinet"
               user={user}
               onLogout={handleLogout}
               onNavigate={handleNavigate}
             />
          )}
        </AnimatePresence>
      </main>

      {/* Footer & Extras shown on landing or related pages */}
      {(isHomeView || step === Step.PAYMENT_PROCESS) && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
           <InfoBlock />
           <FAQ />
        </motion.div>
      )}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;