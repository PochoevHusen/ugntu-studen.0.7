import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { LanguageData } from '../constants/languages';

interface LanguageSelectorProps {
  languages: LanguageData[];
  currentLanguage: string;
  onLanguageChange: (lang: string) => void;
}

export function LanguageSelector({ languages, currentLanguage, onLanguageChange }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentLang = languages.find(lang => lang.code === currentLanguage);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors language-button"
        aria-label="Select language"
      >
        <img
          src={currentLang?.flag}
          alt={currentLang?.name}
          className="w-8 h-6 object-contain rounded"
          title={currentLang?.name}
        />
        <span className="text-sm text-gray-700 language-current-name">{currentLang?.nativeName}</span>
        <ChevronDown className={`w-4 h-4 text-gray-700 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 max-h-96 overflow-y-auto language-dropdown">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                onLanguageChange(lang.code);
                setIsOpen(false);
              }}
              className={`
                w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors
                ${currentLanguage === lang.code ? 'bg-blue-50 text-blue-700' : 'text-gray-700'}
              `}
            >
              <div className="flex justify-between items-center">
                <span className="text-sm flex items-center space-x-2">
                  <img src={lang.flag} alt={lang.name} className="w-8 h-6 object-contain rounded" />
                  <span>{lang.nativeName}</span>
                </span>
                <span className="text-xs text-gray-500">{lang.name}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
