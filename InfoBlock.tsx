import React from 'react';
import { Clock, Shield, HeartHandshake, Server } from 'lucide-react';

export const InfoBlock: React.FC = () => {
  const features = [
    {
      icon: <Clock className="w-8 h-8 text-gray-200" />,
      title: "Мгновенно",
      desc: "Автоматическая выдача доната сразу после оплаты."
    },
    {
      icon: <Shield className="w-8 h-8 text-gray-200" />,
      title: "Безопасно",
      desc: "Используем защищенные шлюзы и SSL шифрование."
    },
    {
      icon: <Server className="w-8 h-8 text-gray-200" />,
      title: "Стабильно",
      desc: "Сервер работает 24/7 без лагов и перебоев."
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-gray-200" />,
      title: "Поддержка",
      desc: "Администрация поможет с любым вопросом."
    }
  ];

  return (
    <div className="py-16 border-t border-white/5 bg-black/40 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-4 hover:bg-white/5 rounded-2xl transition-colors duration-300 group">
              <div className="mb-4 p-3 bg-white/5 rounded-xl rounded-tl-none border-b-2 border-r-2 border-gray-500/50 group-hover:border-white/80 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};