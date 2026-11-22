import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './i18n';
import { Header, Footer } from './components';
import {
  HomePage, DoctorsPage, DoctorProfilePage, BookingPage, LoginPage,
  PatientDashboardPage, DoctorDashboardPage, AdminDashboardPage,
  DiagnosticsPage, PharmacyPage, PlansPage, CorporatePage, AboutPage,
  HelpPage, PrivacyPage, TermsPage, NotFoundPage, DoctorJoinPage, ConsultationRoomPage
} from './pages';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) { target.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function AppRoutes() {
  return <>
    <ScrollToTop/>
    <Header/>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/doctors" element={<DoctorsPage/>}/>
      <Route path="/doctors/:id" element={<DoctorProfilePage/>}/>
      <Route path="/book/:id" element={<BookingPage/>}/>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/patient" element={<PatientDashboardPage/>}/>
      <Route path="/doctor" element={<DoctorDashboardPage/>}/>
      <Route path="/join-as-doctor" element={<DoctorJoinPage/>}/>
      <Route path="/consultation/:id" element={<ConsultationRoomPage/>}/>
      <Route path="/admin" element={<AdminDashboardPage/>}/>
      <Route path="/diagnostics" element={<DiagnosticsPage/>}/>
      <Route path="/pharmacy" element={<PharmacyPage/>}/>
      <Route path="/plans" element={<PlansPage/>}/>
      <Route path="/corporate" element={<CorporatePage/>}/>
      <Route path="/about" element={<AboutPage/>}/>
      <Route path="/help" element={<HelpPage/>}/>
      <Route path="/privacy" element={<PrivacyPage/>}/>
      <Route path="/terms" element={<TermsPage/>}/>
      <Route path="*" element={<NotFoundPage/>}/>
    </Routes>
    <Footer/>
  </>;
}

export default function App() {
  return <BrowserRouter><LanguageProvider><AppRoutes/></LanguageProvider></BrowserRouter>;
}
