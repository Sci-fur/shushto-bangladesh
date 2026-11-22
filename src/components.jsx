import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity, ArrowRight, Baby, BadgeCheck, Bone, Brain, CalendarDays, Check, ChevronDown,
  CircleHelp, Clock3, Facebook, Heart, HeartHandshake, HeartPulse, Instagram, Languages,
  Mail, MapPin, Menu, MessageCircle, Phone, ShieldCheck, Stethoscope, Video, X, Apple,
  ScanFace, FlaskConical, Pill, Users, Building2, FileHeart, Wallet, ClipboardList, Star,
  ArrowUpRight, LockKeyhole, Headset, Sparkles
} from 'lucide-react';
import { navItems, specialties } from './data';
import { getUser } from './store';
import { useLanguage } from './i18n';

export const IconMap = { Stethoscope, HeartPulse, ScanFace, Baby, HeartHandshake, Bone, Brain, Apple, FlaskConical, Pill, Users, Building2, FileHeart, Wallet, ClipboardList };

export function Brand({ light = false, compact = false }) {
  return <Link to="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Shustho home">
    <span className="brand-mark"><HeartPulse size={21} strokeWidth={2.5}/></span>
    {!compact && <span className="brand-word">shustho<span>.</span><small>HEALTHCARE, CLOSER</small></span>}
  </Link>;
}

export function Header() {
  const { t, toggle, language } = useLanguage();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const user = getUser();
  const dashboardTo = user?.role === 'doctor' ? '/doctor' : user?.role === 'admin' ? '/admin' : '/patient';
  const links = navItems.map((item) => ({ ...item, label: item.path === '/' ? t('home') : item.path === '/doctors' ? t('doctors') : item.path === '/diagnostics' ? t('diagnostics') : item.path === '/pharmacy' ? t('pharmacy') : t('plans') }));
  return <>
    <div className="top-strip"><div className="container top-strip-inner"><span><ShieldCheck size={14}/> A Bangladesh-first digital healthcare platform</span><span className="top-right"><span><Phone size={13}/> 09612-000-000</span><span className="top-dot"/> <span>বাংলা & English</span></span></div></div>
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
          {links.map((item) => <NavLink key={item.path} to={item.path} onClick={() => setOpen(false)} className={({ isActive }) => `nav-link ${isActive && (item.path === '/' ? location.pathname === '/' : true) ? 'active' : ''}`}>{item.label}</NavLink>)}
          <NavLink to="/about" onClick={() => setOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{t('about')}</NavLink>
        </nav>
        <div className="header-actions">
          <button className="language-button" onClick={toggle} aria-label="Toggle language"><Languages size={16}/><span>{language === 'en' ? 'বাংলা' : 'English'}</span></button>
          {user
            ? <Link to={dashboardTo} className="button button-primary button-small">{t('dashboard')} <ArrowUpRight size={15}/></Link>
            : <Link to="/login" className="button button-primary button-small">{t('signIn')} <ArrowUpRight size={15}/></Link>}
          <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>
  </>;
}

export function Footer() {
  const { t } = useLanguage();
  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-brand-col"><Brand light/><p>Healthcare that comes closer. Thoughtfully designed for people and families across Bangladesh.</p><div className="social-links"><a href="https://www.facebook.com/" aria-label="Facebook"><Facebook size={17}/></a><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={17}/></a><a href="mailto:hello@shustho.example" aria-label="Email"><Mail size={17}/></a></div></div>
      <div><h4>Explore</h4><Link to="/doctors">Find doctors</Link><Link to="/diagnostics">Diagnostics</Link><Link to="/pharmacy">Pharmacy</Link><Link to="/plans">Health plans</Link></div>
      <div><h4>For providers</h4><Link to="/join-as-doctor">Join as a doctor</Link><Link to="/doctor">Doctor portal</Link><Link to="/corporate">Corporate healthcare</Link><Link to="/help">Partner with us</Link><Link to="/admin">Admin demo</Link></div>
      <div><h4>Support</h4><Link to="/help">Help centre</Link><Link to="/about">About Shustho</Link><a href="mailto:hello@shustho.example">hello@shustho.example</a><a href="tel:09612000000">09612-000-000</a></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Shustho. Demo brand and product concept.</span><div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><span>Made for Bangladesh 🇧🇩</span></div></div>
    <div className="container footer-disclaimer">Demo environment: sample profiles, prices, appointments and records are illustrative. Clinical services are not live.</div>
  </footer>;
}

export function EmergencyNotice({ compact = false }) {
  return <div className={`emergency-notice ${compact ? 'compact' : ''}`}><span className="emergency-icon">!</span><span><strong>Need emergency care?</strong> Call <b>999</b> or go to the nearest emergency department. Shustho is not an emergency service.</span></div>;
}

export function SectionHeading({ eyebrow, title, description, action, center = false }) {
  return <div className={`section-heading ${center ? 'center' : ''}`}><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>{action && <div className="section-action">{action}</div>}</div>;
}

export function DoctorAvatar({ doctor, size = 'normal' }) {
  return <div className={`doctor-avatar avatar-${doctor.color || 'mint'} avatar-${size}`} aria-label={`Illustrated avatar for ${doctor.name}`}><span>{doctor.initials}</span><i><HeartPulse size={13}/></i></div>;
}

export function DoctorCard({ doctor, onBook }) {
  const navigate = useNavigate();
  return <article className="doctor-card">
    <div className="doctor-card-top"><DoctorAvatar doctor={doctor}/><span className="demo-tag">Sample profile</span></div>
    <div className="doctor-card-info"><h3>{doctor.name}</h3><p className="doctor-specialty">{doctor.specialty}</p><p className="doctor-degree">{doctor.degree}</p><div className="doctor-meta"><span><Clock3 size={14}/>{doctor.experience}</span><span><MapPin size={14}/>{doctor.city}</span></div><div className="doctor-rating"><span><Star size={14} fill="currentColor"/>{doctor.rating}</span><small>({doctor.reviews} sample reviews)</small></div></div>
    <div className="doctor-card-bottom"><div><small>Consultation fee</small><strong>৳{doctor.fee.toLocaleString('en-BD')}</strong></div><button className="button button-primary button-small" onClick={() => onBook ? onBook(doctor) : navigate(`/doctors/${doctor.id}`)}>Book <ArrowRight size={15}/></button></div>
    <div className="verification-note"><ShieldCheck size={13}/> Credentials must be verified before real listing</div>
  </article>;
}

export function SpecialtyCard({ item, onClick }) {
  const Icon = IconMap[item.icon] || Stethoscope;
  return <button className="specialty-card" onClick={onClick}><span className="specialty-icon"><Icon size={22}/></span><span className="specialty-name">{item.name}</span><span className="specialty-bn">{item.bn}</span><ArrowRight size={16} className="specialty-arrow"/></button>;
}

export function StatCard({ label, value, trend, icon: Icon, tone = 'green' }) {
  return <div className="stat-card"><span className={`stat-icon tone-${tone}`}><Icon size={20}/></span><div><small>{label}</small><strong>{value}</strong>{trend && <span className="stat-trend">{trend}</span>}</div></div>;
}

export function PageHero({ eyebrow, title, description, icon: Icon = HeartPulse, children }) {
  return <section className="page-hero"><div className="page-hero-copy"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p>{children}</div><div className="page-hero-art"><div className="page-hero-orbit"><Icon size={76} strokeWidth={1.3}/><span className="orbit-dot one"/><span className="orbit-dot two"/><span className="orbit-dot three"/></div></div></section>;
}

export function Toast({ message, onClose }) {
  if (!message) return null;
  return <div className="toast" role="status"><span className="toast-check"><Check size={16}/></span><span>{message}</span><button onClick={onClose} aria-label="Close"><X size={16}/></button></div>;
}

export function EmptyState({ icon: Icon = ClipboardList, title, body, action }) {
  return <div className="empty-state"><span><Icon size={28}/></span><h3>{title}</h3><p>{body}</p>{action}</div>;
}

export function Modal({ title, children, onClose, wide = false }) {
  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><div className={`modal ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}><div className="modal-header"><h3>{title}</h3><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19}/></button></div><div className="modal-body">{children}</div></div></div>;
}

export function DashboardLayout({ title, subtitle, role = 'Patient', children, active = 'overview' }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { hash } = useLocation();
  const current = hash ? hash.replace('#', '') : active;
  const links = role === 'Doctor'
    ? [{ id: 'overview', label: 'Overview', icon: Activity, path: '/doctor' }, { id: 'appointments', label: 'Appointments', icon: CalendarDays, path: '/doctor#appointments' }, { id: 'patients', label: 'Patient queue', icon: Users, path: '/doctor#patients' }, { id: 'prescriptions', label: 'Prescriptions', icon: FileHeart, path: '/doctor#prescriptions' }]
    : role === 'Admin'
      ? [{ id: 'overview', label: 'Overview', icon: Activity, path: '/admin' }, { id: 'doctors', label: 'Doctor review', icon: BadgeCheck, path: '/admin#doctors' }, { id: 'appointments', label: 'Appointments', icon: CalendarDays, path: '/admin#appointments' }, { id: 'support', label: 'Support inbox', icon: Headset, path: '/admin#support' }]
      : [{ id: 'overview', label: 'Overview', icon: Activity, path: '/patient' }, { id: 'appointments', label: 'Appointments', icon: CalendarDays, path: '/patient#appointments' }, { id: 'records', label: 'Health records', icon: FileHeart, path: '/patient#records' }, { id: 'family', label: 'Family profiles', icon: Users, path: '/patient#family' }, { id: 'payments', label: 'Payments', icon: Wallet, path: '/patient#payments' }];
  return <div className="dashboard-shell container">{sidebarOpen && <div className="sidebar-scrim" onClick={() => setSidebarOpen(false)} aria-hidden="true"/>}<aside className={`dashboard-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}><div className="dashboard-side-top"><span className="side-label">WORKSPACE</span><span className="role-pill">{role} demo</span></div><nav>{links.map((item) => <Link key={item.id} to={item.path} className={`dashboard-nav-link ${current === item.id ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}><item.icon size={17}/>{item.label}</Link>)}</nav><div className="sidebar-help"><span><CircleHelp size={18}/></span><strong>Need a hand?</strong><p>Our support team can help you navigate Shustho.</p><Link to="/help">Visit help centre <ArrowRight size={13}/></Link></div></aside><main className="dashboard-main"><div className="dashboard-mobile-bar"><button className="icon-button" onClick={() => setSidebarOpen(!sidebarOpen)}><Menu/></button><span>{role} workspace</span></div><div className="dashboard-heading"><div><span className="eyebrow">{role.toUpperCase()} WORKSPACE</span><h1>{title}</h1><p>{subtitle}</p></div><span className="demo-tag large">Demo data</span></div>{children}</main></div>;
}

export function ServiceIcon({ type }) {
  const icons = { video: Video, records: FileHeart, family: Users, diagnostics: FlaskConical, pharmacy: Pill, support: Headset, building: Building2, calendar: CalendarDays, care: HeartPulse };
  const Icon = icons[type] || HeartPulse;
  return <span className={`service-icon service-${type}`}><Icon size={22}/></span>;
}

export function TrustPill({ children, icon: Icon = ShieldCheck }) { return <span className="trust-pill"><Icon size={14}/>{children}</span>; }
