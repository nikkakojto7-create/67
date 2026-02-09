import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Info, AlertTriangle, CreditCard, QrCode } from 'lucide-react';
import { PaymentMethodType } from '../types';

interface PaymentGatewayProps {
  method: PaymentMethodType;
  amount: number;
  steamId: string;
  onBack: () => void;
  onConfirm: () => void;
}

export const PaymentGateway: React.FC<PaymentGatewayProps> = ({
  method,
  amount,
  steamId,
  onBack,
  onConfirm
}) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  // Mock Data
  const cardNumber = "4441 1144 1234 5678";
  const cardHolder = "KYIVRP ADMIN";
  const usdtAddress = "T9yD14Nj9j7xAB4dbGeTv453...K8j";
  const currency = method === 'monobank' ? 'UAH' : 'USDT';

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    
    // Calculate rotation (max 15 degrees)
    const rotateX = ((y - centerY) / centerY) * -15; 
    const rotateY = ((x - centerX) / centerX) * 15;

    setRotate({ x: rotateX, y: rotateY });
    setGlare({ x: (x / box.width) * 100, y: (y / box.height) * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto px-4 pb-20"
    >
      <button onClick={onBack} className="text-gray-500 hover:text-white mb-6 text-sm flex items-center gap-1 transition-colors">
          ← Изменить сумму
      </button>

      <div className="grid gap-6">
        {/* Confirmation Header */}
        <div className="text-center mb-4">
           <h2 className="text-2xl font-bold text-white mb-2">Подтверждение оплаты</h2>
           <p className="text-gray-400 text-sm">Переведите средства для завершения транзакции</p>
        </div>

        {/* Dynamic Payment Card Area */}
        <div className="w-full flex justify-center mb-6 py-4 perspective-1000">
          {method === 'monobank' ? (
            // Monobank Card Look with 3D Effect
            <motion.div 
               initial={{ rotateX: 20, opacity: 0 }}
               animate={{ rotateX: 0, opacity: 1 }}
               transition={{ type: "spring", stiffness: 100 }}
               className="relative w-full max-w-sm aspect-[1.586/1] rounded-2xl bg-black text-white shadow-2xl shadow-black/80 cursor-pointer"
               style={{ 
                 background: 'linear-gradient(135deg, #18181b 0%, #000000 100%)',
                 transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.02, 1.02, 1.02)`,
                 transition: 'transform 0.1s ease-out',
                 transformStyle: 'preserve-3d'
               }}
               onMouseMove={handleMouseMove}
               onMouseLeave={handleMouseLeave}
            >
              {/* Glare Effect */}
              <div 
                 className="absolute inset-0 rounded-2xl pointer-events-none z-20 mix-blend-overlay"
                 style={{
                    background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.3) 0%, transparent 60%)`,
                    opacity: glare.opacity,
                    transition: 'opacity 0.3s ease'
                 }}
              />

              {/* Card Texture/Content */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
              
              <div className="absolute inset-0 p-7 flex flex-col justify-between z-10 select-none">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                     <span className="font-bold tracking-wider text-xl italic">monobank</span>
                     <div className="h-4 w-[1px] bg-white/20 mx-1"></div>
                     <span className="text-xs text-gray-400 font-medium uppercase tracking-widest">Universal</span>
                  </div>
                  <div className="flex gap-3 items-center">
                     {/* Chip */}
                     <div className="w-11 h-8 bg-gradient-to-br from-yellow-200 to-yellow-600 rounded-md border border-yellow-500/50 flex items-center justify-center relative overflow-hidden shadow-inner">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
                        <div className="w-full h-[1px] bg-black/30"></div>
                        <div className="h-full w-[1px] bg-black/30 absolute"></div>
                     </div>
                     {/* Contactless */}
                     <div className="opacity-60 rotate-90"><CreditCard size={20} /></div>
                  </div>
                </div>

                <div className="space-y-5">
                   <div className="font-mono text-2xl md:text-[27px] tracking-[0.15em] drop-shadow-md text-gray-100" style={{textShadow: '0 2px 4px rgba(0,0,0,0.5)'}}>
                      {cardNumber}
                   </div>
                   <div className="flex justify-between items-end">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[9px] text-gray-500 uppercase font-bold tracking-widest">VALID THRU 12/28</span>
                        <span className="text-sm font-medium tracking-widest uppercase text-gray-300">{cardHolder}</span>
                      </div>
                      {/* Mastercard Logo */}
                      <div className="flex flex-col items-end">
                        <div className="flex -space-x-4 relative">
                           <div className="w-10 h-10 rounded-full bg-red-600/90 mix-blend-screen shadow-sm"></div>
                           <div className="w-10 h-10 rounded-full bg-yellow-500/90 mix-blend-screen shadow-sm"></div>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          ) : (
            // USDT QR Layout
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white p-6 rounded-3xl shadow-[0_0_40px_rgba(255,255,255,0.1)] flex flex-col items-center max-w-sm w-full"
            >
               <div className="w-56 h-56 bg-gray-100 rounded-xl overflow-hidden mb-4 relative flex items-center justify-center border-4 border-black">
                  {/* Placeholder for QR Code */}
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=TRC20-WALLET-ADDRESS" alt="USDT QR" className="w-full h-full object-cover p-2" />
               </div>
               <p className="font-bold text-black text-xl">USDT (TRC20)</p>
               <p className="text-gray-500 text-sm text-center mt-1 max-w-[200px]">Отсканируйте QR код для быстрой оплаты</p>
            </motion.div>
          )}
        </div>

        {/* Action Panel */}
        <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
           <div className="flex justify-between items-end border-b border-white/10 pb-4">
              <span className="text-gray-400">Сумма к отправке:</span>
              <span className="text-3xl font-bold text-gmod-cyan">{amount} {currency}</span>
           </div>

           {/* Copy Fields */}
           <div className="space-y-4">
              {method === 'monobank' ? (
                <div>
                   <label className="text-xs text-gray-500 uppercase font-bold mb-1 block">Номер карты</label>
                   <div className="flex gap-2">
                      <div className="bg-black/30 border border-white/10 rounded-lg p-3 flex-1 font-mono text-white tracking-wide">
                        {cardNumber}
                      </div>
                      <button 
                        onClick={() => handleCopy(cardNumber, 'card')}
                        className={`px-4 rounded-lg border flex items-center justify-center transition-all ${
                          copiedField === 'card' 
                          ? 'bg-green-500/20 border-green-500 text-green-400' 
                          : 'bg-white/5 border-white/10 hover:bg-white/10 text-white'
                        }`}
                      >
                         {copiedField === 'card' ? <Check size={20} /> : <Copy size={20} />}
                      </button>
                   </div>
                </div>
              ) : (
                <div>
                   <label className="text-xs text-gray-500 uppercase font-bold mb-1 block">Адрес кошелька (TRC20)</label>
                   <div className="flex gap-2">
                      <div className="bg-black/30 border border-white/10 rounded-lg p-3 flex-1 font-mono text-white text-sm break-all">
                        {usdtAddress}
                      </div>
                      <button 
                        onClick={() => handleCopy(usdtAddress, 'addr')}
                        className={`px-4 rounded-lg border flex items-center justify-center transition-all ${
                          copiedField === 'addr' 
                          ? 'bg-green-500/20 border-green-500 text-green-400' 
                          : 'bg-white/5 border-white/10 hover:bg-white/10 text-white'
                        }`}
                      >
                         {copiedField === 'addr' ? <Check size={20} /> : <Copy size={20} />}
                      </button>
                   </div>
                   <div className="mt-3 bg-red-500/10 border border-red-500/20 p-3 rounded-lg flex gap-3 items-start">
                      <AlertTriangle className="text-red-400 w-5 h-5 shrink-0" />
                      <p className="text-xs text-red-200">
                         Убедитесь, что отправляете USDT в сети <span className="font-bold text-white">TRC20</span>. Отправка в другой сети приведет к потере средств.
                      </p>
                   </div>
                </div>
              )}
           </div>

           {/* Info Box */}
           <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl flex gap-3">
              <div className="mt-0.5"><Info className="text-blue-400 w-5 h-5" /></div>
              <div className="text-sm text-blue-100/80">
                 <p className="mb-1">Система автоматически зачислит <span className="text-white font-bold">{Math.floor(amount * 2)} монет</span> на аккаунт <span className="text-white font-mono">{steamId}</span>.</p>
                 <p className="text-xs opacity-70">Обычно это занимает от 1 до 5 минут после подтверждения транзакции сетью.</p>
              </div>
           </div>
           
           <button 
             onClick={onConfirm}
             className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-900/20 transition-all transform hover:-translate-y-0.5 active:scale-[0.98]"
           >
             Я оплатил
           </button>
        </div>
      </div>
    </motion.div>
  );
};