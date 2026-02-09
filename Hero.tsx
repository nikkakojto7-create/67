import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Bitcoin, ShieldCheck, Zap } from 'lucide-react';
import { PaymentMethodType } from '../types';

interface HeroProps {
  selectedMethod: PaymentMethodType | null;
  onSelectMethod: (method: PaymentMethodType) => void;
  onContinue: () => void;
}

export const Hero: React.FC<HeroProps> = ({ selectedMethod, onSelectMethod, onContinue }) => {
  return (
    <div className="relative w-full pt-32 pb-16 px-4 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-[0.05] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-gmod-accent/10 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gmod-accent/10 border border-gmod-accent/20 text-gmod-cyan mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="text-xs font-bold tracking-wider uppercase">Акция активна</span>
          </div>
          
          {/* Text Title (Replaces Logo) */}
          <h1 className="text-6xl md:text-8xl font-black text-white font-display tracking-wider mb-4 drop-shadow-[0_0_25px_rgba(6,182,212,0.2)]">
            KYIV <span className="text-gmod-cyan">RP</span>
          </h1>
          
          <div className="flex flex-col items-center justify-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 font-display">
              x2 ДОНАТ
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto text-lg">
              Пополни игровой баланс сейчас и получи <span className="text-gmod-cyan font-bold">в 2 раза больше</span> монет.
              Ограниченное предложение.
            </p>
          </div>
        </motion.div>

        {/* Payment Methods */}
        <motion.div 
          className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Monobank Card */}
          <button
            onClick={() => onSelectMethod('monobank')}
            className={`group relative p-6 rounded-2xl border transition-all duration-500 ease-out text-left overflow-hidden ${
              selectedMethod === 'monobank'
                ? 'bg-gmod-card border-gmod-cyan ring-2 ring-gmod-cyan/20 shadow-[0_0_40px_rgba(6,182,212,0.2)] scale-[1.02] -translate-y-1'
                : 'bg-gmod-card/60 border-white/5 hover:border-white/20 hover:bg-gmod-card hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]'
            }`}
          >
            <div className="absolute top-0 right-0 p-4 opacity-[0.05] group-hover:opacity-[0.15] group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 ease-out">
              <CreditCard size={140} />
            </div>
            
            {/* Hover shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full justify-between min-h-[140px]">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-xl transition-colors duration-300 ${selectedMethod === 'monobank' ? 'bg-gradient-to-br from-black to-gray-800 text-white' : 'bg-gray-800 text-gray-400 group-hover:text-white group-hover:bg-gray-700'}`}>
                   <span className="font-bold text-lg">mono</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-gmod-cyan transition-colors">Monobank</h3>
                <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">Банковская карта (UAH)</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-green-400 bg-green-400/10 w-fit px-2 py-1 rounded border border-green-400/20">
                   <Zap size={12} />
                   <span>Моментально</span>
                </div>
              </div>
            </div>
          </button>

          {/* USDT Card */}
          <button
            onClick={() => onSelectMethod('usdt')}
            className={`group relative p-6 rounded-2xl border transition-all duration-500 ease-out text-left overflow-hidden ${
              selectedMethod === 'usdt'
                ? 'bg-gmod-card border-green-500 ring-2 ring-green-500/20 shadow-[0_0_40px_rgba(34,197,94,0.2)] scale-[1.02] -translate-y-1'
                : 'bg-gmod-card/60 border-white/5 hover:border-green-500/40 hover:bg-gmod-card hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.15)]'
            }`}
          >
            <div className="absolute top-0 right-0 p-4 opacity-[0.05] group-hover:opacity-[0.15] group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500 ease-out">
              <Bitcoin size={140} />
            </div>

             {/* Hover shine effect */}
             <div className="absolute inset-0 bg-gradient-to-tr from-green-400/0 via-green-400/5 to-green-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full justify-between min-h-[140px]">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-xl transition-colors duration-300 ${selectedMethod === 'usdt' ? 'bg-green-500/20 text-green-400' : 'bg-gray-800 text-gray-400 group-hover:text-green-400 group-hover:bg-green-500/10'}`}>
                  <Bitcoin size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-green-400 transition-colors">USDT (TRC20)</h3>
                <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">Криптовалюта</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-blue-400 bg-blue-400/10 w-fit px-2 py-1 rounded border border-blue-400/20">
                   <ShieldCheck size={12} />
                   <span>Анонимно</span>
                </div>
              </div>
            </div>
          </button>
        </motion.div>

        {/* Continue Button Area */}
        {selectedMethod && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="flex justify-center"
          >
            <button
              onClick={onContinue}
              className="bg-white text-black hover:bg-gmod-cyan hover:text-white transition-all duration-300 font-bold text-lg px-8 py-4 rounded-xl flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transform hover:-translate-y-1"
            >
              Продолжить пополнение
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};