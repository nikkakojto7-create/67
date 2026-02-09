import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, FileText, Book } from 'lucide-react';

interface LegalPageProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  onBack: () => void;
}

const LegalPageLayout: React.FC<LegalPageProps> = ({ title, icon, children, onBack }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-16 px-4 max-w-3xl mx-auto min-h-screen"
    >
      <button 
        onClick={onBack} 
        className="text-gray-400 hover:text-white mb-8 text-sm flex items-center gap-2 transition-colors group"
      >
        <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
            <ArrowLeft size={16} />
        </div>
        Назад на главную
      </button>

      <div className="glass-panel p-8 md:p-10 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
        {/* Decor */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gmod-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
            <div className="p-3 bg-gmod-accent/10 rounded-xl text-gmod-accent">
                {icon}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white font-display tracking-wide">{title}</h1>
          </div>

          <div className="space-y-6 text-gray-300 leading-relaxed font-sans text-sm md:text-base">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const PrivacyPolicy: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <LegalPageLayout title="Політика конфіденційності" icon={<Shield size={32} />} onBack={onBack}>
    <p className="mb-4">
      Ця Політика конфіденційності визначає порядок збору, використання, зберігання та захисту персональних даних користувачів сайту проєкту <strong className="text-white">KyivRP</strong>.
      Користуючись сайтом, користувач підтверджує свою згоду з умовами цієї Політики.
    </p>

    <h3 className="text-xl font-bold text-white mt-8 mb-4">1. Які дані ми збираємо</h3>
    <p>Адміністрація сайту може збирати такі дані:</p>
    <ul className="list-disc pl-5 space-y-2 mt-2 marker:text-gmod-accent">
      <li>Ігровий нікнейм та/або SteamID;</li>
      <li>Адресу електронної пошти (за бажанням користувача);</li>
      <li>Технічну інформацію (IP-адреса, cookies, тип браузера та пристрою);</li>
      <li>Інформацію про платіж (без зберігання даних банківських карт).</li>
    </ul>

    <h3 className="text-xl font-bold text-white mt-8 mb-4">2. Мета збору даних</h3>
    <p>Персональні дані використовуються виключно для:</p>
    <ul className="list-disc pl-5 space-y-2 mt-2 marker:text-gmod-accent">
      <li>Обробки добровільних донатів;</li>
      <li>Надання внутрішньоігрових послуг;</li>
      <li>Зв’язку з користувачем у разі виникнення технічних питань;</li>
      <li>Виконання вимог законодавства України.</li>
    </ul>

    <h3 className="text-xl font-bold text-white mt-8 mb-4">3. Передача даних третім особам</h3>
    <p>
      Персональні дані можуть передаватися виключно платіжним сервісам, які беруть участь в обробці платежів, і лише в межах, необхідних для здійснення транзакції.
    </p>

    <h3 className="text-xl font-bold text-white mt-8 mb-4">4. Захист персональних даних</h3>
    <p>
      Адміністрація вживає всіх розумних технічних та організаційних заходів для захисту персональних даних користувачів від несанкціонованого доступу.
    </p>

    <h3 className="text-xl font-bold text-white mt-8 mb-4">5. Права користувача</h3>
    <p>
      Користувач має право звернутися до адміністрації проєкту з проханням змінити або видалити свої персональні дані.
    </p>
  </LegalPageLayout>
);

export const PublicOffer: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <LegalPageLayout title="Публічна оферта" icon={<FileText size={32} />} onBack={onBack}>
    <p className="mb-4">
      Цей документ є офіційною публічною офертою адміністрації ігрового проєкту <strong className="text-white">KyivRP</strong> щодо укладення договору добровільного пожертвування.
    </p>

    <h3 className="text-xl font-bold text-white mt-8 mb-4">1. Загальні положення</h3>
    <p>
      Донат є добровільним пожертвуванням на підтримку та розвиток ігрового проєкту KyivRP і не є купівлею товарів або послуг у класичному розумінні.
    </p>

    <h3 className="text-xl font-bold text-white mt-8 mb-4">2. Предмет оферти</h3>
    <p>
      Користувач добровільно перераховує грошові кошти, а адміністрація проєкту може надати внутрішньоігрові бонуси, привілеї або послуги у межах сервера Garry’s Mod.
    </p>

    <h3 className="text-xl font-bold text-white mt-8 mb-4">3. Віртуальний характер послуг</h3>
    <p>
      Усі бонуси, привілеї та послуги є виключно віртуальними, не мають реальної грошової вартості та діють лише в межах ігрового сервера KyivRP.
    </p>

    <h3 className="text-xl font-bold text-white mt-8 mb-4">4. Відсутність гарантій</h3>
    <p>
      Адміністрація не гарантує безперебійну роботу сервера, збереження ігрових даних або привілеїв у разі технічних збоїв, оновлень, форс-мажорних обставин або закриття проєкту.
    </p>

    <h3 className="text-xl font-bold text-white mt-8 mb-4">5. Повернення коштів</h3>
    <div className="bg-red-500/10 border-l-4 border-red-500 p-4 rounded-r-lg my-4">
      <p className="font-bold text-red-400 mb-2">⚠️ Повернення добровільних пожертвувань НЕ здійснюється за жодних обставин, незалежно від:</p>
      <ul className="list-disc pl-5 space-y-1 text-red-200/80 marker:text-red-500">
        <li>Блокування акаунта;</li>
        <li>Втрати доступу до ігрового облікового запису;</li>
        <li>Порушення правил сервера;</li>
        <li>Припинення гри користувачем.</li>
      </ul>
    </div>

    <h3 className="text-xl font-bold text-white mt-8 mb-4">6. Прийняття оферти</h3>
    <p>Здійснюючи донат, користувач підтверджує, що:</p>
    <ul className="list-disc pl-5 space-y-2 mt-2 marker:text-gmod-accent">
      <li>Ознайомився з умовами цієї оферти;</li>
      <li>Повністю їх приймає;</li>
      <li>Усвідомлює відсутність права на повернення коштів.</li>
    </ul>
  </LegalPageLayout>
);

export const ProjectRules: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <LegalPageLayout title="Правила проєкту KyivRP" icon={<Book size={32} />} onBack={onBack}>
    <h3 className="text-xl font-bold text-white mb-4">Правила використання донат-послуг</h3>
    
    <div className="space-y-4">
      <div className="bg-white/5 p-4 rounded-xl border border-white/5">
        <p>🚫 <strong className="text-white">Донат не надає імунітету</strong> від правил сервера.</p>
      </div>
      
      <div className="bg-white/5 p-4 rounded-xl border border-white/5">
        <p>⚖️ Донат не звільняє гравця від відповідальності за порушення правил.</p>
      </div>

      <div className="bg-white/5 p-4 rounded-xl border border-white/5">
        <p>🔒 У разі бану, муту, вайпу або інших санкцій <strong className="text-white">донат не повертається</strong>.</p>
      </div>

      <div className="bg-white/5 p-4 rounded-xl border border-white/5">
        <p>📝 Адміністрація має право змінювати правила, умови донату та перелік послуг без попереднього повідомлення.</p>
      </div>

      <div className="bg-white/5 p-4 rounded-xl border border-white/5">
        <p>🤝 Усі спірні ситуації вирішуються адміністрацією проєкту KyivRP.</p>
      </div>

      <div className="bg-gmod-accent/10 p-4 rounded-xl border border-gmod-accent/20">
        <p className="text-gmod-cyan font-bold text-center">✅ Рішення адміністрації є остаточним і не підлягає оскарженню.</p>
      </div>
    </div>
  </LegalPageLayout>
);