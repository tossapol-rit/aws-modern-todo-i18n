import React from 'react';
import { useTranslation } from 'react-i18next';

function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'th' ? 'en' : 'th';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="glass glass-hover rounded-xl px-4 py-2 text-sm font-medium text-white/80 
                 flex items-center gap-2 transition-all duration-300 hover:scale-105"
      aria-label="Toggle language"
    >
      <span className="text-lg">
        {i18n.language === 'th' ? '🇬🇧' : '🇹🇭'}
      </span>
      <span>{t('app.langSwitch')}</span>
    </button>
  );
}

export default LanguageSwitcher;
