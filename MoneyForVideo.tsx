import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, FileText, PenTool, X, ChevronRight } from 'lucide-react';

export const MoneyForVideo: React.FC = () => {
  const [videoLink, setVideoLink] = useState('');
  const [telegram, setTelegram] = useState('');
  const [selectedPayout, setSelectedPayout] = useState<'usdt' | 'monobank' | null>('usdt');
  const [showRequirements, setShowRequirements] = useState(false);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (showRequirements) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showRequirements]);

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-24 pb-16 px-4 max-w-2xl mx-auto min-h-screen font-sans text-gray-200"
      >
        {/* Header */}
        <h2 className="text-2xl font-bold text-white text-center mb-8 leading-snug">
          Получи выплату за видео с <br/> KyivRP
        </h2>

        {/* Form Section */}
        <div className="space-y-4 mb-8">
          <div>
            <label className="block text-gray-500 text-sm mb-2">Ссылка на видео с нашим сервером</label>
            <input 
              type="text" 
              value={videoLink}
              onChange={(e) => setVideoLink(e.target.value)}
              placeholder="youtube.com/tiktok.com"
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-3 text-white placeholder-gray-600 focus:outline-none focus:border-gmod-accent transition-colors"
            />
          </div>

          <div>
            <label className="block text-gray-500 text-sm mb-2">Ссылка на ваш Telegram для связи</label>
            <input 
              type="text" 
              value={telegram}
              onChange={(e) => setTelegram(e.target.value)}
              placeholder="t.me/username"
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-3 text-white placeholder-gray-600 focus:outline-none focus:border-gmod-accent transition-colors"
            />
          </div>

          <div>
             <label className="block text-gray-500 text-sm mb-2">Выберите способ выплаты</label>
             <div className="grid gap-3">
                <button 
                  onClick={() => setSelectedPayout('usdt')}
                  className={`flex items-center justify-center gap-3 p-4 rounded-lg border transition-all ${
                    selectedPayout === 'usdt' 
                    ? 'bg-[#222] border-white/20' 
                    : 'bg-[#1a1a1a] border-[#2a2a2a] hover:bg-[#222]'
                  }`}
                >
                   <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-[10px]">T</div>
                   <span className="font-medium text-white">USDT TRC20</span>
                </button>

                <button 
                  onClick={() => setSelectedPayout('monobank')}
                  className={`flex items-center justify-center gap-3 p-4 rounded-lg border transition-all ${
                    selectedPayout === 'monobank' 
                    ? 'bg-[#222] border-white/20' 
                    : 'bg-[#1a1a1a] border-[#2a2a2a] hover:bg-[#222]'
                  }`}
                >
                   <div className="w-6 h-6 rounded bg-black text-white flex items-center justify-center font-bold text-[8px] border border-white/20">mono</div>
                   <span className="font-medium text-white">Monobank</span>
                </button>
             </div>
          </div>
        </div>

        {/* Stats Preview */}
        <div className="mb-6">
           <p className="text-gray-500 text-sm mb-1">Вы получите за видео</p>
           <p className="text-white text-lg font-medium">0 просмотров ~ 0 ₴ / 0 €</p>
        </div>

        {/* Action Buttons */}
        <div className="grid gap-3 mb-12">
          <button className="w-full bg-[#0066cc] hover:bg-[#0055aa] text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20">
             <Send size={18} />
             Отправить заявку
          </button>
          
          <button 
            onClick={() => setShowRequirements(true)}
            className="w-full bg-[#2a2a2a] hover:bg-[#333] text-gray-300 font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2 group relative overflow-hidden"
          >
             <FileText size={18} />
             <span>Обязательные требования</span>
             <ChevronRight size={16} className="absolute right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0" />
          </button>

          <button className="w-full bg-[#2a2a2a] hover:bg-[#333] text-gray-300 font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
             <PenTool size={18} />
             Мои заявки
          </button>
        </div>
      </motion.div>

      {/* REQUIREMENTS MODAL / SHEET */}
      <AnimatePresence>
        {showRequirements && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRequirements(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 top-16 md:top-24 z-[70] bg-[#111] rounded-t-2xl border-t border-white/10 shadow-2xl overflow-hidden flex flex-col max-w-3xl mx-auto md:rounded-xl md:bottom-8 md:border"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/5 bg-[#18181b]">
                <h3 className="text-lg font-bold text-white">Требования и Тарифы</h3>
                <button 
                  onClick={() => setShowRequirements(false)}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto p-4 md:p-8 space-y-8 pb-20 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                
                {/* Tariffs Section */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                    Тарифы (Выплаты)
                  </h3>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                       <h4 className="text-white font-bold mb-3 border-b border-white/10 pb-2">YouTube видео</h4>
                       <ul className="space-y-2 text-gray-400 text-sm">
                         <li className="flex justify-between"><span>5k просмотров</span> <span className="text-white font-medium">500 ₴</span></li>
                         <li className="flex justify-between"><span>10k просмотров</span> <span className="text-white font-medium">1 000 ₴</span></li>
                         <li className="flex justify-between"><span>25k просмотров</span> <span className="text-white font-medium">2 000 ₴</span></li>
                         <li className="flex justify-between"><span>50k просмотров</span> <span className="text-white font-medium">5 000 ₴</span></li>
                         <li className="flex justify-between"><span>100k просмотров</span> <span className="text-white font-medium">10 000 ₴</span></li>
                       </ul>
                    </div>

                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                       <h4 className="text-white font-bold mb-3 border-b border-white/10 pb-2">TikTok / Shorts</h4>
                       <ul className="space-y-2 text-gray-400 text-sm">
                         <li className="flex justify-between"><span>5k просмотров</span> <span className="text-white font-medium">300 ₴</span></li>
                         <li className="flex justify-between"><span>10k просмотров</span> <span className="text-white font-medium">500 ₴</span></li>
                         <li className="flex justify-between"><span>25k просмотров</span> <span className="text-white font-medium">1 000 ₴</span></li>
                         <li className="flex justify-between"><span>50k просмотров</span> <span className="text-white font-medium">2 000 ₴</span></li>
                         <li className="flex justify-between"><span>100k просмотров</span> <span className="text-white font-medium">5 000 ₴</span></li>
                       </ul>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-white/5" />

                {/* Requirements Text */}
                <div className="space-y-6 text-sm text-gray-300">
                   <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <span className="w-1 h-6 bg-red-500 rounded-full"></span>
                    Требования к видео
                  </h3>

                   <div className="space-y-6">
                      <div className="bg-[#0f1014] p-4 rounded-lg border border-white/5">
                         <h4 className="text-white font-bold mb-2">1. Контент</h4>
                         <p>Видео должно быть снято на проекте <span className="text-blue-400">KyivRP</span>. Интерфейс (HUD) сервера должен быть виден минимум 75% времени.</p>
                      </div>

                      <div className="bg-[#0f1014] p-4 rounded-lg border border-white/5">
                         <h4 className="text-white font-bold mb-2">2. Оформление</h4>
                         <ul className="list-disc pl-5 space-y-1 marker:text-gray-600">
                            <li>В описании ссылка: <span className="text-white">https://kyivrp.com</span></li>
                            <li>Хэштег: <span className="text-white">#kyivrp</span></li>
                            <li>Рекламная вставка (анимация) в начале или середине видео.</li>
                         </ul>
                      </div>

                      <div className="bg-[#0f1014] p-4 rounded-lg border border-white/5">
                         <h4 className="text-white font-bold mb-2">3. Условия</h4>
                         <ul className="list-disc pl-5 space-y-1 marker:text-gray-600">
                            <li>Срок подачи: не позднее 7 дней после публикации.</li>
                            <li>Только личные каналы.</li>
                            <li>Открытые комментарии.</li>
                         </ul>
                      </div>
                   </div>
                </div>

                <div className="space-y-4 text-sm bg-red-500/5 p-4 rounded-xl border border-red-500/10">
                   <p className="text-red-400">
                      <span className="font-bold">Важно:</span> Накрутка просмотров строго запрещена. При обнаружении накрутки аккаунт будет заблокирован навсегда без права на выплату.
                   </p>
                </div>

                {/* Footer Button inside modal */}
                <div className="pt-4">
                   <button 
                     onClick={() => setShowRequirements(false)}
                     className="w-full bg-white text-black hover:bg-gray-200 py-3 rounded-lg font-bold transition-colors"
                   >
                      Всё понятно, закрыть
                   </button>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};