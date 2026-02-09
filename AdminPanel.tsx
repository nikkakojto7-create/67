import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, LogIn, Check, X, RefreshCw, Clock, Image as ImageIcon, AlertTriangle } from 'lucide-react';
import { DonationStatus } from '../types';

const API_URL = '/api';

interface DonationRequest {
  id: number;
  steam_id: string;
  amount: number;
  amount_with_bonus: number;
  payment_method: string;
  status: DonationStatus;
  screenshot_url: string;
  created_at: string;
  reject_reason?: string;
}

interface AdminPanelProps {
  onExit: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onExit }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const [donations, setDonations] = useState<DonationRequest[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Auto-login if session saved (optional, keeping simple for now)
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_URL}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      
      if (data.success) {
        setIsAuthenticated(true);
        fetchDonations(password);
      } else {
        setError('Неверный пароль');
      }
    } catch (err) {
      setError('Ошибка соединения с сервером');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDonations = async (pwd: string) => {
    try {
      const res = await fetch(`${API_URL}/admin/donations`, {
        headers: { 'Authorization': `Bearer ${pwd}` }
      });
      const data = await res.json();
      if (data.success) {
        setDonations(data.donations);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id: number, newStatus: 'APPROVED' | 'REJECTED', reason?: string) => {
    try {
      await fetch(`${API_URL}/admin/update-status`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${password}` 
        },
        body: JSON.stringify({ id, status: newStatus, reason })
      });
      
      // Refresh list locally
      setDonations(prev => prev.map(d => 
        d.id === id ? { ...d, status: newStatus } : d
      ));
    } catch (err) {
      alert('Ошибка обновления');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="bg-[#111] p-8 rounded-2xl border border-white/10 w-full max-w-md shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-red-500/10 rounded-full text-red-500">
               <Lock size={32} />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-white mb-6">Admin Panel</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Введите пароль администратора..."
                className="w-full bg-black/30 border border-white/20 rounded-xl p-3 text-white focus:border-red-500 focus:outline-none transition-colors"
              />
            </div>
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            >
              {isLoading ? <RefreshCw className="animate-spin" /> : <LogIn size={18} />}
              Войти
            </button>
          </form>
          <button onClick={onExit} className="w-full text-center text-gray-500 mt-4 text-sm hover:text-white">
            Вернуться на сайт
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 min-h-screen max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
         <h2 className="text-3xl font-bold text-white flex items-center gap-3">
           <ShieldIcon /> Панель управления
         </h2>
         <div className="flex gap-3">
            <button 
              onClick={() => fetchDonations(password)}
              className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-white transition-colors"
              title="Обновить список"
            >
              <RefreshCw size={20} />
            </button>
            <button 
              onClick={onExit}
              className="px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/20 rounded-lg hover:bg-red-500/30 transition-colors"
            >
              Выход
            </button>
         </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#111] shadow-2xl">
         <table className="w-full text-left border-collapse">
            <thead>
               <tr className="bg-white/5 text-gray-400 text-sm uppercase tracking-wider border-b border-white/10">
                  <th className="p-4">ID</th>
                  <th className="p-4">Игрок</th>
                  <th className="p-4">Сумма</th>
                  <th className="p-4">Метод</th>
                  <th className="p-4">Скриншот</th>
                  <th className="p-4">Статус</th>
                  <th className="p-4 text-right">Действия</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
               {donations.map((d) => (
                 <tr key={d.id} className={`hover:bg-white/[0.02] transition-colors ${d.status === 'PENDING' ? 'bg-blue-500/[0.02]' : ''}`}>
                    <td className="p-4 font-mono text-gray-500">#{d.id}</td>
                    <td className="p-4 font-medium text-white select-all">{d.steam_id}</td>
                    <td className="p-4">
                       <div className="text-white font-bold">{d.amount} {d.payment_method === 'MONOBANK' ? '₴' : '$'}</div>
                       <div className="text-xs text-gmod-cyan">+{d.amount_with_bonus} IGC</div>
                    </td>
                    <td className="p-4 text-sm text-gray-400">{d.payment_method}</td>
                    <td className="p-4">
                       <button 
                         onClick={() => setSelectedImage(d.screenshot_url)}
                         className="flex items-center gap-2 text-xs bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-colors text-blue-400"
                       >
                         <ImageIcon size={14} /> Смотреть
                       </button>
                    </td>
                    <td className="p-4">
                       <StatusBadge status={d.status} />
                    </td>
                    <td className="p-4 text-right">
                       {d.status === 'PENDING' ? (
                          <div className="flex justify-end gap-2">
                             <button 
                               onClick={() => updateStatus(d.id, 'APPROVED')}
                               className="p-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 border border-green-500/20 transition-colors"
                               title="Одобрить"
                             >
                               <Check size={18} />
                             </button>
                             <button 
                               onClick={() => updateStatus(d.id, 'REJECTED', 'Некорректный скриншот')}
                               className="p-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 border border-red-500/20 transition-colors"
                               title="Отклонить"
                             >
                               <X size={18} />
                             </button>
                          </div>
                       ) : (
                         <span className="text-xs text-gray-600 italic">Обработано</span>
                       )}
                    </td>
                 </tr>
               ))}
               {donations.length === 0 && (
                 <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-500">
                       Заявок пока нет
                    </td>
                 </tr>
               )}
            </tbody>
         </table>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
           <div className="relative max-w-4xl w-full max-h-[90vh]">
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-gray-300"
              >
                 <X size={32} />
              </button>
              {/* Note: We need full URL for image. Since API is separate, prepend API_URL base if it's relative */}
              <img 
                src={selectedImage} 
                alt="Receipt" 
                className="w-full h-full object-contain rounded-lg border border-white/20" 
              />
           </div>
        </div>
      )}
    </div>
  );
};

const StatusBadge = ({ status }: { status: DonationStatus }) => {
  switch (status) {
    case 'APPROVED':
      return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">Одобрено</span>;
    case 'REJECTED':
      return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">Отклонено</span>;
    default:
      return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20"><Clock size={10} /> Ожидает</span>;
  }
};

const ShieldIcon = () => (
   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
);