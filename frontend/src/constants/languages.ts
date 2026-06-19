export type LanguageCode = 'ru' | 'en' | 'zh' | 'ar' | 'fr' | 'es' | 'tk' | 'uz' | 'tg' | 'kk';

export interface LanguageData {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
}

export const languages: LanguageData[] = [
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: 'https://flagcdn.com/w80/ru.png' },
  { code: 'en', name: 'English', nativeName: 'English', flag: 'https://flagcdn.com/w80/gb.png' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: 'https://flagcdn.com/w80/cn.png' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: 'https://flagcdn.com/w80/ae.png' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: 'https://flagcdn.com/w80/fr.png' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: 'https://flagcdn.com/w80/es.png' },
  { code: 'tk', name: 'Turkmen', nativeName: 'Türkmençe', flag: 'https://flagcdn.com/w80/tm.png' },
  { code: 'uz', name: 'Uzbek', nativeName: 'Oʻzbekcha', flag: 'https://flagcdn.com/w80/uz.png' },
  { code: 'tg', name: 'Tajik', nativeName: 'Тоҷикӣ', flag: 'https://flagcdn.com/w80/tj.png' },
  { code: 'kk', name: 'Kazakh', nativeName: 'Қазақша', flag: 'https://flagcdn.com/w80/kz.png' },
];

export type Language = LanguageCode;
