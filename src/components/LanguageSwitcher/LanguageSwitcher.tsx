import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface Language {
  code: string;
  nameKey: string;
  flagClassName: string;
}

const languages: Language[] = [
  { code: 'en', nameKey: 'languages.english', flagClassName: 'fi fi-us' },
  { code: 'es', nameKey: 'languages.spanish', flagClassName: 'fi fi-es' },
  { code: 'fr', nameKey: 'languages.french', flagClassName: 'fi fi-fr' },
  { code: 'ru', nameKey: 'languages.russian', flagClassName: 'fi fi-ru' },
  { code: 'el', nameKey: 'languages.greek', flagClassName: 'fi fi-gr' }
];

const LanguageSwitcher: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setIsOpen(false);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block', width: '100%' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          padding: '8px 12px',
          backgroundColor: 'transparent',
          color: '#333',
          border: '1px solid rgba(0, 0, 0, 0.12)',
          borderRadius: '4px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          fontSize: '16px',
          transition: 'background 0.2s',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '20px' }} className={t(currentLanguage.flagClassName)}></span>
          <span style={{ fontSize: '14px' }}>{t(currentLanguage.nameKey)}</span>
        </div>
        <span style={{ fontSize: '14px' }}>▼</span>
      </button>

      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            marginTop: '8px',
            backgroundColor: 'transparent',
            border: '1px solid #ccc',
            borderRadius: '4px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: 1000,
            minWidth: '150px',
            overflow: 'hidden'
          }}
        >
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              style={{
                width: '100%',
                padding: '10px 16px',
                backgroundColor: 'transparent',
                color: '#333',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '14px',
                transition: 'background 0.2s'
              }}
            >
              <span style={{ fontSize: '20px' }} className={t(lang.flagClassName)}></span>
              <span>{t(lang.nameKey)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
