import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'am';

interface Translations {
  [key: string]: {
    en: string;
    am: string;
  };
}

const translations: Translations = {
  // Navbar & General
  'nav.home': { en: 'Home', am: 'መነሻ' },
  'nav.about': { en: 'About', am: 'ስለ እኛ' },
  'nav.news': { en: 'News', am: 'ዜና' },
  'nav.announcements': { en: 'Announcements', am: 'ማስታወቂያዎች' },
  'nav.services': { en: 'Services', am: 'አገልግሎቶች' },
  'nav.contact': { en: 'Contact', am: 'ግንኙነት' },
  'nav.login': { en: 'Admin Login', am: 'የአስተዳዳሪ መግቢያ' },
  'nav.dashboard': { en: 'Dashboard', am: 'ዳሽቦርድ' },
  'nav.logout': { en: 'Logout', am: 'ውጣ' },
  
  // Home Hero (Static fallbacks)
  'hero.title': { en: 'Modernizing Transport In Central Ethiopia', am: 'የማዕከላዊ ኢትዮጵያ የትራንስፖርት ዘመናዊነት' },
  'hero.subtitle': { en: 'Dedicated to building a world-class network through innovation and public service.', am: 'በትራንስፖርት ዘርፍ ዘመናዊና ቀልጣፋ አገልግሎት በመስጠት ክልላችንን እናበለጽጋለን።' },
  'hero.cta.services': { en: 'Explore Services', am: 'አገልግሎቶችን ይመልከቱ' },
  'hero.cta.about': { en: 'About Bureau', am: 'ስለ ቢሮው' },

  // Stats
  'stats.projects': { en: 'Active Projects', am: 'ንቁ ፕሮጀክቶች' },
  'stats.served': { en: 'Citizens Served', am: 'አገልግሎት ያገኙ ዜጎች' },
  'stats.zones': { en: 'Zones Covered', am: 'የተሸፈኑ ዞኖች' },
  'stats.monitoring': { en: '24/7 Monitoring', am: 'የ24 ሰዓት ክትትል' },

  // Admin Sidebar - ADDED Leadership, About, Contact
  'admin.overview': { en: 'Overview', am: 'አጠቃላይ እይታ' },
  'admin.manage_news': { en: 'Manage News', am: 'ዜና ማስተዳደር' },
  'admin.manage_services': { en: 'Manage Services', am: 'አገልግሎት ማስተዳደር' },
  'admin.announcements': { en: 'Announcements', am: 'ማስታወቂያዎች' },
  'admin.leadership': { en: 'Leadership', am: 'አመራር' }, // ADD THIS
  'admin.about': { en: 'About', am: 'ስለ እኛ' }, // ADD THIS
  'admin.contact': { en: 'Contact', am: 'ግንኙነት' }, // ADD THIS
  'admin.manage_users': { en: 'Manage Users', am: 'ተጠቃሚዎችን ማስተዳደር' },
  'admin.settings': { en: 'Site Settings', am: 'የድረ-ገጽ ቅንብሮች' },

  // Admin Dashboard
  'dash.title': { en: 'System Overview', am: 'የስርዓቱ አጠቃላይ እይታ' },
  'dash.total_news': { en: 'Total News', am: 'ጠቅላላ ዜና' },
  'dash.pending': { en: 'Pending Contacts', am: 'በጥበቃ ላይ ያሉ መልዕክቶች' },
  'dash.activity': { en: 'Recent Announcements', am: 'የቅርብ ጊዜ ማስታወቂያዎች' },

  // Section Headers
  'home.core_services': { en: 'Bureau Core Services', am: 'የቢሮው ዋና ዋና አገልግሎቶች' },
  'home.latest_news': { en: 'Official News & Insights', am: 'ይፋዊ ዜናዎችና መረጃዎች' },
  'home.cta_title': { en: 'Need Regional Assistance?', am: 'የክልላዊ ድጋፍ ይፈልጋሉ?' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(
    (localStorage.getItem('lang') as Language) || 'en'
  );

  useEffect(() => {
    localStorage.setItem('lang', language);
    document.documentElement.className = language === 'am' ? 'lang-am' : 'lang-en';
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => setLanguageState(lang);

  const t = (key: string): string => {
    if (!translations[key]) return key;
    return translations[key][language];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};