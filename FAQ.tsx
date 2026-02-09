import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const questions = [
  {
    q: "Как быстро придет донат?",
    a: "Зачисление происходит автоматически в течение 1-5 минут после подтверждения оплаты банком или сетью блокчейн."
  },
  {
    q: "Что делать, если валюта не пришла?",
    a: "Не паникуйте. Сохраните чек об оплате или хэш транзакции и напишите нам в Discord. Мы проверим платеж вручную и выдадим донат."
  },
  {
    q: "Можно ли вернуть средства?",
    a: "Донат является добровольным пожертвованием серверу. Возврат средств технически не предусмотрен после начисления игровой валюты."
  },
  {
    q: "Как работает акция x2?",
    a: "Всё просто: пополняете на 100 гривен — получаете 200 единиц донат-валюты. Множитель применяется автоматически при расчете."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="py-16 max-w-3xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-white mb-8 text-center font-display">Частые вопросы</h2>
      <div className="space-y-4">
        {questions.map((item, idx) => (
          <div key={idx} className="border border-white/10 rounded-xl overflow-hidden bg-gmod-card/40">
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
            >
              <span className="font-medium text-gray-200">{item.q}</span>
              <ChevronDown 
                className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`} 
              />
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-5 pt-0 text-gray-400 text-sm leading-relaxed border-t border-white/5">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};