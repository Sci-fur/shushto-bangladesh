import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getLanguage, saveLanguage } from './store';

const translations = {
  en: {
    home: 'Home', doctors: 'Find doctors', diagnostics: 'Diagnostics', pharmacy: 'Pharmacy', plans: 'Health plans', about: 'About', help: 'Help', signIn: 'Sign in', dashboard: 'Dashboard', book: 'Book a consultation',
    heroEyebrow: 'CARE THAT COMES CLOSER', heroTitle: 'Good health should be within reach.', heroBody: 'Talk to qualified healthcare professionals, organise your health records and find the next right step — all in one place.',
    searchPlaceholder: 'Doctor or service', location: 'Your city', search: 'Search', findDoctor: 'Find a doctor', exploreServices: 'Explore services',
    trusted: 'Designed around the way Bangladesh gets healthcare', emergency: 'Medical emergency? Call 999 or go to your nearest emergency department. Shustho is not an emergency service.',
    specialities: 'Care for every stage of life', popularDoctors: 'Meet doctors on Shustho', seeAll: 'See all', howWorks: 'Healthcare, made simpler', whyShustho: 'A more connected way to care',
    consultations: 'Online consultations', records: 'Health records', family: 'Family care', diagnosticsLabel: 'Diagnostics', pharmacyLabel: 'Pharmacy',
    startJourney: 'Start your health journey', startBody: 'A clearer, calmer way to manage healthcare for you and your family.',
    bookNow: 'Book now', learnMore: 'Learn more', viewProfile: 'View profile', demo: 'Demo environment'
  },
  bn: {
    home: 'হোম', doctors: 'ডাক্তার খুঁজুন', diagnostics: 'ডায়াগনস্টিক', pharmacy: 'ফার্মেসি', plans: 'হেলথ প্ল্যান', about: 'আমাদের সম্পর্কে', help: 'সহায়তা', signIn: 'সাইন ইন', dashboard: 'ড্যাশবোর্ড', book: 'কনসালটেশন বুক করুন',
    heroEyebrow: 'আপনার আরও কাছে স্বাস্থ্যসেবা', heroTitle: 'মানসম্মত স্বাস্থ্যসেবা এখন হাতের নাগালে।', heroBody: 'যোগ্য স্বাস্থ্যসেবা পেশাজীবীর পরামর্শ নিন, স্বাস্থ্য-তথ্য গুছিয়ে রাখুন এবং পরবর্তী সঠিক পদক্ষেপ খুঁজে নিন — একই প্ল্যাটফর্মে।',
    searchPlaceholder: 'ডাক্তার বা সেবা', location: 'আপনার শহর', search: 'খুঁজুন', findDoctor: 'ডাক্তার খুঁজুন', exploreServices: 'সেবাসমূহ দেখুন',
    trusted: 'বাংলাদেশের স্বাস্থ্যসেবার বাস্তবতা মাথায় রেখে তৈরি', emergency: 'জরুরি চিকিৎসা প্রয়োজন? ৯৯৯ নম্বরে কল করুন অথবা নিকটস্থ জরুরি বিভাগে যান। Shustho জরুরি সেবা নয়।',
    specialities: 'জীবনের প্রতিটি পর্যায়ে যত্ন', popularDoctors: 'Shustho-তে চিকিৎসক দেখুন', seeAll: 'সব দেখুন', howWorks: 'স্বাস্থ্যসেবা আরও সহজ', whyShustho: 'একটি সংযুক্ত স্বাস্থ্যসেবা অভিজ্ঞতা',
    consultations: 'অনলাইন কনসালটেশন', records: 'স্বাস্থ্য রেকর্ড', family: 'পরিবারের যত্ন', diagnosticsLabel: 'ডায়াগনস্টিক', pharmacyLabel: 'ফার্মেসি',
    startJourney: 'স্বাস্থ্যযাত্রা শুরু করুন', startBody: 'আপনার ও পরিবারের স্বাস্থ্যসেবা ব্যবস্থাপনায় আরও সহজ, স্বচ্ছ ও নির্ভরযোগ্য অভিজ্ঞতা।',
    bookNow: 'বুক করুন', learnMore: 'আরও জানুন', viewProfile: 'প্রোফাইল দেখুন', demo: 'ডেমো পরিবেশ'
  }
};

const LanguageContext = createContext(null);
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getLanguage());
  useEffect(() => { document.documentElement.lang = language === 'bn' ? 'bn' : 'en'; }, [language]);
  const toggle = () => setLanguage((current) => {
    const next = current === 'en' ? 'bn' : 'en';
    saveLanguage(next);
    return next;
  });
  const value = useMemo(() => ({ language, toggle, t: (key) => translations[language][key] || translations.en[key] || key }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
