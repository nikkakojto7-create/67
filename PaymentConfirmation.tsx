import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, X, Check, FileImage, MessageSquare, Loader2, ArrowLeft, AlertCircle, RefreshCw, WifiOff } from 'lucide-react';
import { PaymentMethodType, DonationStatus } from '../types';

interface PaymentConfirmationProps {
  method: PaymentMethodType;
  amount: number;
  steamId: string;
  onBack: () => void;
}

// Use relative path so it works in both Dev (via Vite proxy) and Prod (served by Express)
const API_URL = '/api';

export const PaymentConfirmation: React.FC<PaymentConfirmationProps> = ({
  method,
  amount,
  steamId,
  onBack
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [comment, setComment] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Status Logic
  const [transactionId, setTransactionId] = useState<number | null>(null);
  const [status, setStatus] = useState<DonationStatus | null>(null);
  const [rejectReason, setRejectReason] = useState<string | null>(null);
  
  // Demo Mode State
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currency = method === 'monobank' ? 'UAH' : 'USDT';
  const receivedAmount = Math.floor(amount * 2);

  // Polling Effect
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (transactionId && status === 'PENDING') {
      interval = setInterval(async () => {
        if (isDemoMode) {
          // Simulation logic for Demo Mode
          // Randomly approve after ~10 seconds
          if (Math.random() > 0.90) {
             setStatus('APPROVED');
          }
          return;
        }

        try {
          const response = await fetch(`${API_URL}/donate/status/${transactionId}`);
          const data = await response.json();
          
          if (data.success) {
            if (data.status !== 'PENDING') {
              setStatus(data.status);
              if (data.reason) setRejectReason(data.reason);
            }
          }
        } catch (error) {
          console.error("Polling error:", error);
        }
      }, 3000); // Poll every 3 seconds
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [transactionId, status, isDemoMode]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (selectedFile: File) => {
    if (selectedFile.type.startsWith('image/')) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      alert('Пожалуйста, загрузите изображение (JPG или PNG)');
    }
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async () => {
    if (!file) return;

    setIsSubmitting(true);
    setConnectionError(null);

    const formData = new FormData();
    formData.append('steamId', steamId);
    formData.append('method', method === 'monobank' ? 'Monobank' : 'USDT');
    formData.append('amount', amount.toString());
    formData.append('currency', currency);
    formData.append('comment', comment);
    formData.append('screenshot', file);

    try {
      // Trying to connect to the real backend
      const response = await fetch(`${API_URL}/donate`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
         throw new Error(`Ошибка сервера: ${response.status}`);
      }

      const data = await response.json();
      if (!data.success) {
        throw new Error(data.message || 'Ошибка сервера');
      }

      // Success - Real Mode
      setTransactionId(data.donationId);
      setIsDemoMode(false);
      setStatus('PENDING'); 

    } catch (error: any) {
      console.warn('Backend unavailable:', error);
      
      // Fallback to Demo Mode but showing specific error
      setIsDemoMode(true);
      setConnectionError(error.message === 'Failed to fetch' ? 'Сервер недоступен' : error.message);
      
      // Simulate ID
      setTransactionId(Math.floor(Math.random() * 10000) + 1000);
      setStatus('PENDING');
      
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- RENDER STATES ---

  // 1. APPROVED STATE
  if (status === 'APPROVED') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto px-4 pt-32 pb-16 min-h-[60vh] flex items-center justify-center"
      >
        <div className="bg-[#111] border border-green-500/30 rounded-2xl p-8 text-center max-w-md w-full relative overflow-hidden shadow-[0_0_50px_rgba(34,197,94,0.1)]">
           <div className="absolute inset-0 bg-green-500/5 pointer-events-none" />
           <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-400 border border-green-500/30">
              <Check size={40} />
           </div>
           <h2 className="text-2xl font-bold text-white mb-2">Оплата принята!</h2>
           <p className="text-gray-400 mb-6">
             Ваш донат успешно обработан.
           </p>
           {isDemoMode && (
             <div className="mb-6 px-4 py-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-200 text-xs text-left flex items-start gap-2">
                <WifiOff size={16} className="mt-0.5 shrink-0 text-yellow-500" />
                <div>
                  <span className="font-bold block text-yellow-500 mb-1">Демо-режим (Тест)</span>
                  Сервер не был доступен, поэтому реальная запись в базу данных не произошла. Это симуляция успеха.
                </div>
             </div>
           )}
           <div className="bg-black/30 rounded-lg p-4 text-sm text-gray-500 mb-6 border border-white/5">
              На аккаунт <span className="text-white font-mono">{steamId}</span> зачислено:<br/>
              <span className="text-gmod-cyan font-bold text-2xl mt-2 block">{receivedAmount} IGC</span>
           </div>
           <button 
             onClick={() => window.location.reload()}
             className="w-full bg-white text-black hover:bg-gray-200 font-bold py-3 rounded-xl transition-colors"
           >
             Вернуться на главную
           </button>
        </div>
      </motion.div>
    );
  }

  // 2. REJECTED STATE
  if (status === 'REJECTED') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto px-4 pt-32 pb-16 min-h-[60vh] flex items-center justify-center"
      >
        <div className="bg-[#111] border border-red-500/30 rounded-2xl p-8 text-center max-w-md w-full relative overflow-hidden shadow-[0_0_50px_rgba(239,68,68,0.1)]">
           <div className="absolute inset-0 bg-red-500/5 pointer-events-none" />
           <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-red-400 border border-red-500/30">
              <X size={40} />
           </div>
           <h2 className="text-2xl font-bold text-white mb-2">Отклонено</h2>
           <p className="text-gray-400 mb-6">
             Администратор отклонил вашу заявку.
           </p>
           {rejectReason && (
             <div className="bg-red-900/20 border border-red-500/20 p-4 rounded-lg text-red-200 mb-6 text-sm">
               Причина: {rejectReason}
             </div>
           )}
           <button 
             onClick={() => { setStatus(null); setTransactionId(null); setIsDemoMode(false); setConnectionError(null); }}
             className="w-full bg-white/5 hover:bg-white/10 text-white font-medium py-3 rounded-xl transition-colors"
           >
             Попробовать снова
           </button>
        </div>
      </motion.div>
    );
  }

  // 3. PENDING STATE (POLLING)
  if (status === 'PENDING') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto px-4 pt-32 pb-16 min-h-[60vh] flex items-center justify-center"
      >
        <div className="bg-[#111] border border-white/10 rounded-2xl p-8 text-center max-w-md w-full relative overflow-hidden">
           <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50 loading-bar" />
           
           <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-400 animate-pulse">
              <RefreshCw size={40} className="animate-spin" />
           </div>
           
           <h2 className="text-2xl font-bold text-white mb-2">Проверка платежа...</h2>
           <p className="text-gray-400 mb-6 text-sm">
             Пожалуйста, ожидайте. Это может занять от 1 до 5 минут.<br/>
             Не закрывайте эту страницу.
           </p>

           <div className="bg-white/5 rounded-lg p-4 space-y-2 text-sm border border-white/5">
              <div className="flex justify-between">
                <span className="text-gray-500">ID транзакции:</span>
                <span className="font-mono text-white">#{transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Статус:</span>
                <span className="text-blue-400 font-bold uppercase text-xs px-2 py-0.5 bg-blue-400/10 rounded">На проверке</span>
              </div>
           </div>

           {connectionError && (
             <div className="mt-6 flex items-start gap-2 text-left bg-yellow-500/10 border border-yellow-500/20 p-3 rounded-lg text-xs text-yellow-200">
               <AlertCircle size={14} className="mt-0.5 shrink-0" />
               <p>
                 <span className="font-bold">Внимание:</span> {connectionError}.<br/>
                 Мы работаем в демо-режиме. Ваш платеж будет симулирован как успешный через несколько секунд.
               </p>
             </div>
           )}
        </div>
      </motion.div>
    );
  }

  // 4. DEFAULT FORM STATE
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto px-4 pb-20 pt-10"
    >
      <button onClick={onBack} className="text-gray-500 hover:text-white mb-6 text-sm flex items-center gap-2 transition-colors group">
         <div className="p-1 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
            <ArrowLeft size={16} />
         </div>
         Я еще не оплатил
      </button>

      <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
           <span className="flex items-center justify-center w-8 h-8 rounded bg-green-500 text-black text-sm font-bold">3</span>
           Подтверждение
        </h2>

        {/* Summary */}
        <div className="flex flex-wrap gap-4 mb-8 bg-black/20 p-4 rounded-xl border border-white/5">
           <div className="flex-1 min-w-[120px]">
              <div className="text-xs text-gray-500 uppercase font-bold mb-1">Метод</div>
              <div className="text-white font-medium">{method === 'monobank' ? 'Monobank' : 'USDT TRC20'}</div>
           </div>
           <div className="flex-1 min-w-[120px]">
              <div className="text-xs text-gray-500 uppercase font-bold mb-1">Сумма</div>
              <div className="text-white font-medium">{amount} {currency}</div>
           </div>
           <div className="flex-1 min-w-[120px]">
              <div className="text-xs text-gray-500 uppercase font-bold mb-1">Аккаунт</div>
              <div className="text-white font-mono text-sm bg-white/10 px-2 py-0.5 rounded w-fit">{steamId}</div>
           </div>
        </div>

        {/* Upload Area */}
        <div className="space-y-6">
           <div>
              <label className="block text-sm font-medium text-white mb-2">
                 Скриншот или квитанция оплаты <span className="text-red-500">*</span>
              </label>
              
              {!file ? (
                <div
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer group ${
                    isDragging 
                    ? 'border-gmod-cyan bg-gmod-cyan/10' 
                    : 'border-white/10 bg-black/20 hover:border-white/30 hover:bg-black/30'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                   <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Upload className={`w-8 h-8 ${isDragging ? 'text-gmod-cyan' : 'text-gray-400'}`} />
                   </div>
                   <p className="text-white font-medium mb-1">Нажмите для загрузки</p>
                   <p className="text-gray-500 text-sm">или перетащите файл сюда (JPG, PNG)</p>
                   <input 
                     type="file" 
                     ref={fileInputRef} 
                     onChange={handleFileSelect} 
                     className="hidden" 
                     accept="image/png, image/jpeg, image/jpg"
                   />
                </div>
              ) : (
                <div className="relative rounded-xl overflow-hidden border border-white/20 group">
                   <img src={preview!} alt="Preview" className="w-full max-h-[300px] object-contain bg-black/50" />
                   <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                        title="Заменить"
                      >
                         <RefreshCw size={20} />
                      </button>
                      <button 
                        onClick={removeFile}
                        className="p-3 bg-red-500/20 hover:bg-red-500/40 rounded-full text-red-400 transition-colors"
                        title="Удалить"
                      >
                         <X size={20} />
                      </button>
                   </div>
                   <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-4 py-2 text-xs text-gray-300 flex items-center gap-2">
                      <FileImage size={12} />
                      {file.name}
                   </div>
                </div>
              )}
           </div>

           {/* Comment */}
           <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                 Комментарий (необязательно)
              </label>
              <div className="relative">
                 <div className="absolute top-3.5 left-3.5 text-gray-500 pointer-events-none">
                    <MessageSquare size={18} />
                 </div>
                 <textarea
                   value={comment}
                   onChange={(e) => setComment(e.target.value)}
                   placeholder="Время оплаты, ФИО отправителя или детали..."
                   className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-gmod-cyan focus:ring-1 focus:ring-gmod-cyan transition-all outline-none min-h-[80px]"
                 />
              </div>
           </div>

           {/* Submit */}
           <button
             onClick={handleSubmit}
             disabled={!file || isSubmitting}
             className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
               !file || isSubmitting
                 ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                 : 'bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-900/20 hover:shadow-green-900/40 transform hover:-translate-y-0.5'
             }`}
           >
             {isSubmitting ? (
               <>
                 <Loader2 className="animate-spin" />
                 Отправка...
               </>
             ) : (
               <>
                 <Check className="w-5 h-5" />
                 Отправить на проверку
               </>
             )}
           </button>
        </div>
      </div>
    </motion.div>
  );
};