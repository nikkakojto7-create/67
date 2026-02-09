import React from 'react';
import { MessageCircle, Mail, Lock } from 'lucide-react';
import { Step } from '../types';

interface FooterProps {
  onNavigate: (step: Step) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-white/5 bg-[#0a0a0a] pt-12 pb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white font-display tracking-wider">KYIVRP</h3>
            <p className="text-gray-500 text-sm mt-2">Лучший DarkRP сервер в СНГ.</p>
          </div>
          
          <div className="flex gap-4">
            <a href="#" className="flex items-center gap-2 px-4 py-2 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-lg transition-colors font-medium text-sm">
              <MessageCircle size={18} />
              Discord
            </a>
            <a href="#" className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors font-medium text-sm">
              <Mail size={18} />
              Контакты
            </a>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 gap-4">
          <p>&copy; 2024 KyivRP Project. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6 items-center">
            <button onClick={() => onNavigate(Step.RULES)} className="hover:text-white transition-colors">Правила</button>
            <button onClick={() => onNavigate(Step.OFFER)} className="hover:text-white transition-colors">Публичная оферта</button>
            <button onClick={() => onNavigate(Step.PRIVACY)} className="hover:text-white transition-colors">Политика конфиденциальности</button>
            
            {/* Secret Admin Button */}
            <button 
              onClick={() => onNavigate(Step.ADMIN)} 
              className="ml-4 text-gray-800 hover:text-red-900 transition-colors flex items-center gap-1"
              title="Admin Login"
            >
               <Lock size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};