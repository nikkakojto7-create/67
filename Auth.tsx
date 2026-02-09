import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, Mail, ArrowRight, Loader2, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import { Step } from '../types';

interface AuthProps {
  mode: 'LOGIN' | 'REGISTER' | 'FORGOT' | 'RESET';
  onNavigate: (step: Step) => void;
  onLoginSuccess: (token: string, user: any) => void;
  resetToken?: string | null;
}

const API_URL = '/api'; 

export const Auth: React.FC<AuthProps> = ({ mode, onNavigate, onLoginSuccess, resetToken }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Form State
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const clearState = () => {
      setError(null);
      setSuccessMsg(null);
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    clearState();

    if (password !== confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Ошибка регистрации');

      alert('Регистрация успешна! Теперь вы можете войти.');
      onNavigate(Step.LOGIN);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    clearState();
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login: username, password }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Ошибка входа');

      onLoginSuccess(data.token, data.user);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    clearState();
    setIsLoading(true);
    
    try {
        const response = await fetch(`${API_URL}/auth/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email }),
        });
        // Always show success to prevent email enumeration
        setSuccessMsg('Если аккаунт с таким Email существует, мы отправили инструкцию по сбросу пароля.');
    } catch (err) {
        setError('Ошибка сети. Попробуйте позже.');
    } finally {
        setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
      e.preventDefault();
      clearState();

      if (password !== confirmPassword) {
          setError('Пароли не совпадают');
          return;
      }
      setIsLoading(true);

      try {
        const response = await fetch(`${API_URL}/auth/reset-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token: resetToken, newPassword: password }),
        });
        
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Ошибка сброса');

        alert('Пароль успешно изменен!');
        onNavigate(Step.LOGIN);
      } catch (err: any) {
          setError(err.message);
      } finally {
          setIsLoading(false);
      }
  }

  // UI Render Helpers
  const renderTitle = () => {
      if (mode === 'LOGIN') return 'Вход в аккаунт';
      if (mode === 'REGISTER') return 'Регистрация';
      if (mode === 'FORGOT') return 'Забыли пароль?';
      if (mode === 'RESET') return 'Новый пароль';
      return '';
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen pt-32 pb-16 px-4 flex items-center justify-center"
    >
      <div className="glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl w-full max-w-md relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-2 bg-gradient-to-r from-transparent via-gmod-cyan to-transparent opacity-50" />
        
        <h2 className="text-3xl font-bold text-white text-center mb-2 font-display">
          {renderTitle()}
        </h2>
        
        {mode === 'FORGOT' && (
             <p className="text-gray-400 text-center mb-8 text-sm">
                 Введите Email, указанный при регистрации. Мы отправим ссылку для сброса.
             </p>
        )}
        
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl flex items-center gap-3 mb-6 text-red-200 text-sm">
            <AlertCircle size={18} className="shrink-0 text-red-500" />
            {error}
          </div>
        )}

        {successMsg && (
             <div className="bg-green-500/10 border border-green-500/20 p-3 rounded-xl flex items-center gap-3 mb-6 text-green-200 text-sm">
                 <CheckCircle size={18} className="shrink-0 text-green-500" />
                 {successMsg}
             </div>
        )}

        <form onSubmit={
            mode === 'LOGIN' ? handleLogin : 
            mode === 'REGISTER' ? handleRegister :
            mode === 'FORGOT' ? handleForgotPassword :
            handleResetPassword
        } className="space-y-4">
          
          {/* USERNAME FIELD (Login/Register) */}
          {(mode === 'LOGIN' || mode === 'REGISTER') && (
            <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">
                {mode === 'LOGIN' ? 'Никнейм или Email' : 'Никнейм'}
                </label>
                <div className="relative">
                <User className="absolute left-3 top-3.5 text-gray-500 w-5 h-5" />
                <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={mode === 'LOGIN' ? "Введите логин" : "Придумайте никнейм"}
                    className="w-full bg-black/30 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-gmod-cyan focus:ring-1 focus:ring-gmod-cyan transition-all outline-none"
                />
                </div>
            </div>
          )}

          {/* EMAIL FIELD (Register/Forgot) */}
          {(mode === 'REGISTER' || mode === 'FORGOT') && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-gray-500 w-5 h-5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-black/30 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-gmod-cyan focus:ring-1 focus:ring-gmod-cyan transition-all outline-none"
                />
              </div>
            </motion.div>
          )}

          {/* PASSWORD FIELD (Login/Register/Reset) */}
          {(mode !== 'FORGOT') && (
            <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">
                    {mode === 'RESET' ? 'Новый пароль' : 'Пароль'}
                </label>
                <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-gray-500 w-5 h-5" />
                <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-black/30 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-gmod-cyan focus:ring-1 focus:ring-gmod-cyan transition-all outline-none"
                />
                </div>
            </div>
          )}

          {/* CONFIRM PASSWORD (Register/Reset) */}
          {(mode === 'REGISTER' || mode === 'RESET') && (
             <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Подтвердите пароль</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-gray-500 w-5 h-5" />
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/30 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-gmod-cyan focus:ring-1 focus:ring-gmod-cyan transition-all outline-none"
                />
              </div>
            </motion.div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gmod-accent hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 mt-4"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <>
                {mode === 'LOGIN' ? 'Войти' : 
                 mode === 'REGISTER' ? 'Зарегистрироваться' : 
                 mode === 'FORGOT' ? 'Отправить ссылку' : 'Сменить пароль'}
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400 flex flex-col gap-2">
          {mode === 'LOGIN' && (
              <>
                <button 
                    onClick={() => onNavigate(Step.FORGOT_PASSWORD)} 
                    className="text-gray-500 hover:text-white transition-colors text-xs"
                >
                    Забыли пароль?
                </button>
                <div className="mt-2">
                    Нет аккаунта?{' '}
                    <button onClick={() => onNavigate(Step.REGISTER)} className="text-gmod-cyan hover:underline font-medium">
                        Зарегистрируйтесь
                    </button>
                </div>
              </>
          )}
          {mode === 'REGISTER' && (
             <div>
                Уже имеете аккаунт?{' '}
                <button onClick={() => onNavigate(Step.LOGIN)} className="text-blue-400 hover:underline font-medium">
                    Войдите
                </button>
             </div>
          )}
          {(mode === 'FORGOT' || mode === 'RESET') && (
             <button onClick={() => onNavigate(Step.LOGIN)} className="text-gray-400 hover:text-white flex items-center justify-center gap-1 mx-auto mt-2">
                 <ArrowLeft size={14} /> Назад ко входу
             </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};