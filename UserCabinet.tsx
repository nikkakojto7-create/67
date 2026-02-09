import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogOut, User as UserIcon, Calendar, ShieldCheck, Gamepad2, Save, Link2 } from 'lucide-react';
import { User, Step } from '../types';

const API_URL = '/api'; 
// CLIENT_ID updated to the one provided by user
const DISCORD_CLIENT_ID = '1470138646324580577'; 
// Use current origin for redirect. Ensure this URL is added to Discord Developer Portal
const REDIRECT_URI = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173';

interface UserCabinetProps {
  user: User;
  onLogout: () => void;
  onNavigate: (step: Step) => void;
}

export const UserCabinet: React.FC<UserCabinetProps> = ({ user, onLogout, onNavigate }) => {
  const [steamId, setSteamId] = useState(user.steam_id || '');
  const [isUpdatingSteam, setIsUpdatingSteam] = useState(false);

  const joinDate = new Date(user.created_at).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleSaveSteam = async () => {
      setIsUpdatingSteam(true);
      try {
          const token = localStorage.getItem('token');
          const res = await fetch(`${API_URL}/user/update-steam`, {
              method: 'POST',
              headers: { 
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify({ steam_id: steamId })
          });
          const data = await res.json();
          if (data.success) {
              alert('SteamID сохранен!');
              // In a real app, you'd update the parent User state or refetch 'me'
              // For now we assume the local state is enough for visual
          } else {
              alert(data.message);
          }
      } catch (err) {
          alert('Ошибка сохранения');
      } finally {
          setIsUpdatingSteam(false);
      }
  };

  const handleDiscordLink = () => {
     // Discord OAuth URL
     const url = `https://discord.com/api/oauth2/authorize?client_id=${DISCORD_CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&response_type=code&scope=identify`;
     window.location.href = url;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen pt-32 pb-16 px-4 max-w-4xl mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-white font-display">Личный кабинет</h2>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors border border-red-500/10"
        >
          <LogOut size={18} />
          Выйти
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="md:col-span-1 glass-panel p-6 rounded-2xl border border-white/10 flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-gmod-cyan to-blue-600 rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <span className="text-4xl font-bold text-white uppercase">{user.username.charAt(0)}</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-1">{user.username}</h3>
          <p className="text-sm text-gray-500 mb-6">{user.email || 'Email не указан'}</p>
          
          <div className="w-full pt-6 border-t border-white/5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400 flex items-center gap-2">
                 <Calendar size={14} /> Регистрация
              </span>
              <span className="text-white">{joinDate}</span>
            </div>
            
            <div className="flex flex-col gap-2 pt-2">
                 <div className="text-left text-xs text-gray-500 font-bold uppercase">Привязки</div>
                 
                 {/* SteamID Input */}
                 <div className="flex gap-2">
                    <input 
                        className="bg-black/30 border border-white/10 rounded text-xs px-2 py-1.5 w-full text-white font-mono focus:border-gmod-cyan outline-none"
                        value={steamId}
                        onChange={(e) => setSteamId(e.target.value)}
                        placeholder="STEAM_0:0:000000"
                    />
                    <button 
                        onClick={handleSaveSteam}
                        disabled={isUpdatingSteam}
                        className="bg-white/10 hover:bg-white/20 text-white rounded px-2 transition-colors"
                        title="Сохранить SteamID"
                    >
                        <Save size={14} />
                    </button>
                 </div>

                 {/* Discord Link Button */}
                 {user.discord_id ? (
                     <div className="flex items-center gap-2 bg-[#5865F2]/20 border border-[#5865F2]/40 rounded p-2 text-xs text-[#5865F2] font-bold justify-center">
                         <img src="https://assets-global.website-files.com/6257adef93867e56f84d3092/636e0a6a49cf127bf92de1e2_icon_clyde_blurple_RGB.png" className="w-4 h-4" alt="Discord" />
                         Привязано
                     </div>
                 ) : (
                     <button 
                        onClick={handleDiscordLink}
                        className="flex items-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] text-white text-xs font-bold py-2 rounded justify-center transition-colors shadow shadow-[#5865F2]/20"
                     >
                        <Link2 size={14} />
                        Привязать Discord
                     </button>
                 )}
            </div>
          </div>
        </div>

        {/* Dashboard Actions / Stats */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-900/40 to-gmod-cyan/20 border border-blue-500/20 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-black/50 to-transparent pointer-events-none" />
            <h3 className="text-2xl font-bold text-white mb-2">Добро пожаловать, {user.username}!</h3>
            <p className="text-gray-300 max-w-md">
              Укажите SteamID в профиле слева для корректного начисления доната и бонусов на сервере.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <button 
                onClick={() => onNavigate(Step.INPUT_DATA)}
                className="bg-white/5 hover:bg-white/10 border border-white/5 p-6 rounded-2xl flex flex-col items-center gap-3 transition-colors group"
             >
                <div className="p-3 bg-gmod-accent/20 rounded-xl text-gmod-accent group-hover:scale-110 transition-transform">
                   <Gamepad2 size={28} />
                </div>
                <span className="font-bold text-white">Пополнить баланс</span>
             </button>

             <div className="bg-white/5 border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center gap-2 text-gray-500">
                <span className="text-2xl font-bold text-gray-700">0 IGC</span>
                <span className="text-xs uppercase tracking-wider">Текущий баланс</span>
                <span className="text-[10px] text-gray-600">(Синхронизация скоро)</span>
             </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 border border-white/5">
             <h4 className="text-lg font-bold text-white mb-4">История операций</h4>
             <div className="text-center py-8 text-gray-500 text-sm">
                История транзакций пуста
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};