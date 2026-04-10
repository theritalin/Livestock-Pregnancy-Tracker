import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { translations } from '../i18n/translations';

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [locale, setLocale] = useState('tr'); // Default to Turkish
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLang = async () => {
      try {
        const savedLang = await AsyncStorage.getItem('@app_language');
        if (savedLang) {
          setLocale(savedLang);
        }
      } catch (e) {
        console.error('Failed to load language', e);
      } finally {
        setLoading(false);
      }
    };
    loadLang();
  }, []);

  const toggleLanguage = async () => {
    try {
      const newLang = locale === 'tr' ? 'en' : 'tr';
      await AsyncStorage.setItem('@app_language', newLang);
      setLocale(newLang);
    } catch (e) {
      console.error('Failed to save language', e);
    }
  };

  const t = (key) => {
    return translations[locale][key] || key;
  };

  if (loading) return null;

  return (
    <LanguageContext.Provider value={{ locale, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
