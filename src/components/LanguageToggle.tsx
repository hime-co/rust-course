'use client';
import { useLanguage } from '@/lib/language';

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex items-center gap-1 bg-gray-800 rounded-lg p-1">
      <button
        onClick={() => setLang('th')}
        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
          lang === 'th' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-gray-200'
        }`}
      >
        TH
      </button>
      <button
        onClick={() => setLang('en')}
        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
          lang === 'en' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-gray-200'
        }`}
      >
        EN
      </button>
    </div>
  );
}
