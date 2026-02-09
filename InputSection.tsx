import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Coins, ArrowRight, Wallet } from 'lucide-react';
import { PaymentMethodType } from '../types';

interface InputSectionProps {
  method: PaymentMethodType;
  steamId: string;
  amount: number;
  setSteamId: (val: string) => void;
  setAmount: (val: number) => void;
  onProceed: () => void;
  onBack: () => void;
}

const PRESET_AMOUNTS = [50, 100, 250, 500, 1000];

export const InputSection: React.FC<InputSectionProps> = ({
  method,
  steamId,
  amount,
  setSteamId,
  setAmount,
  onProceed,
  onBack
}) => {
  const currencySymbol = method === 'monobank' ? '₴' : '$';
  const currencyName = method === 'monobank' ? 'UAH' : 'USDT';
  const receivedAmount = Math.floor(amount * 2); // x2 Logic

  const handlePresetClick = (val: number) => {
    setAmount(val);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-2xl mx-auto px-4"
    >
      <div className="glass-panel rounded-2xl p-6 md:p-8 border border-white/5 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gmod-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <button onClick={onBack} className="text-gray-500 hover:text-white mb-6 text-sm flex items-center gap-1 transition-colors">
          ← Вернуться к выбору
        </button>

        <h2 className="text-2xl font-bold font-display text-white mb-8 flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded bg-white/10 text-sm">2</span>
          Ввод данных
        </h2>

        <div className="space-y-6">
          {/* SteamID Input */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              SteamID или Никнейм
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type="text"
                value={steamId}
                onChange={(e) => setSteamId(e.target.value)}
                placeholder="STEAM_0:1:12345678"
                className="block w-full pl-12 pr-4 py-4 bg-black/20 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:ring-2 focus:ring-gmod-accent/50 focus:border-gmod-accent/50 transition-all outline-none font-mono"
              />
            </div>
          </div>

          {/* Amount Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Сумма пополнения
            </label>
            
            {/* Presets */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-4">
              {PRESET_AMOUNTS.map((val) => (
                <button
                  key={val}
                  onClick={() => handlePresetClick(val)}
                  className={`py-2 px-1 rounded-lg text-sm font-medium transition-all ${
                    amount === val
                      ? 'bg-white text-black shadow-lg'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {val} {currencySymbol}
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Wallet className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="block w-full pl-12 pr-12 py-4 bg-black/20 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-gmod-accent/50 focus:border-gmod-accent/50 transition-all outline-none font-mono text-lg"
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <span className="text-gray-400 font-bold">{currencyName}</span>
              </div>
            </div>
          </div>

          {/* Calculator Visualizer */}
          <div className="bg-gradient-to-r from-gray-900 to-black rounded-xl p-6 border border-white/5 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gmod-accent/5 animate-pulse"></div>
            <div className="relative z-10 flex items-center justify-between">
              <div className="text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Вы платите</p>
                <p className="text-2xl font-bold text-white">{amount} <span className="text-sm font-normal text-gray-400">{currencyName}</span></p>
              </div>
              
              <div className="flex flex-col items-center justify-center text-gmod-cyan">
                 <ArrowRight className="w-6 h-6 animate-pulse" />
                 <span className="text-[10px] font-bold bg-gmod-cyan text-black px-1.5 rounded mt-1">x2 PROMO</span>
              </div>

              <div className="text-center">
                <p className="text-xs text-gmod-cyan uppercase tracking-wide mb-1 font-bold shadow-cyan-500">Вы получаете</p>
                <p className="text-3xl font-bold text-gmod-cyan drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                  {receivedAmount} <span className="text-sm font-normal text-cyan-200/70">IGC</span>
                </p>
              </div>
            </div>
          </div>

          {/* Proceed Button */}
          <button
            onClick={onProceed}
            disabled={!steamId || amount <= 0}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
              !steamId || amount <= 0
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                : 'bg-gmod-accent hover:bg-blue-600 text-white shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transform hover:-translate-y-0.5'
            }`}
          >
            <Coins className="w-5 h-5" />
            Перейти к оплате
          </button>
        </div>
      </div>
    </motion.div>
  );
};