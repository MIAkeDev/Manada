import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import CoachSection from './CoachSection.jsx';

const assets = '/assets/';
const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}` : undefined;

function Icon({ name, size = 24 }) {
  const paths = {
    arrow: <path d="M3 12h18m-8-8 8 8-8 8" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v5m10-5v5M3 11h18" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    users: <><circle cx="9" cy="7" r="3" /><path d="M2 21v-3a7 7 0 0 1 14 0v3H2Zm14-17a3 3 0 0 1 0 6m3 4a6 6 0 0 1 3 5v2" /></>,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const panelContent = {
  club: { label: 'EL CLUB', title: 'Somos una manada.', text: 'Formación, disciplina y pasión por el básquet. Un equipo que crece junto, dentro y fuera de la cancha.', items: ['Formación', 'Competencia', 'Valores', 'Comunidad'] },
  categorias: { label: 'CATEGORÍAS', title: 'Un lugar en el equipo.', text: 'Nuestra manada cuenta con 4 categorías. Descubre el grupo de entrenamiento para ti y da el primer paso en la cancha.', items: ['Aprender los fundamentos', 'Crecer en equipo', 'Entrenar con disciplina', 'Disfrutar el básquet'] },
  entrenamiento: { label: 'ENTRENAMIENTOS', title: 'Nos vemos en la cancha.', text: 'Formación, disciplina y mucha pasión por el juego.', schedule: true },
  calendario: { label: 'CALENDARIO', title: 'El próximo encuentro.', text: 'Consulta nuestros entrenamientos y encuentros del equipo.', schedule: true },
  noticias: { label: 'NOTICIAS', title: 'La Manada sigue creciendo.', text: 'Este será el espacio para las novedades del equipo, nuestros encuentros y todo lo que vivimos en la cancha.', items: ['La vida del club', 'Nuestros entrenamientos', 'El equipo en acción'] },
  inscripciones: { label: 'INSCRIPCIONES', title: 'Únete a la Manada.', text: 'Tu próximo equipo empieza aquí. Conoce nuestras categorías y descubre el próximo entrenamiento.', join: true },
};

function InfoDialog({ panel, onClose, onNavigate }) {
  const ref = useRef(null);
  const content = panelContent[panel];
  useEffect(() => {
    if (!content) return;
    ref.current.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [panel, content]);
  if (!content) return null;
  return <dialog ref={ref} className="info-dialog" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }} aria-labelledby="dialog-title">
    <div className="dialog-content">
      <button className="close-button" aria-label="Cerrar" onClick={onClose}><Icon name="close" /></button>
      <img className="dialog-logo" src={`${assets}logo-portada.png`} alt="Manada Basketball" />
      <p className="eyebrow">{content.label}</p>
      <h2 id="dialog-title">{content.title}</h2>
      <p className="dialog-description">{content.text}</p>
      {content.items && <ul className="dialog-list">{content.items.map(item => <li key={item}>{item}</li>)}</ul>}
      {content.schedule && <div className="dialog-schedule"><p><Icon name="calendar" />Sáb, 14 de Jun.</p><p><Icon name="clock" />09:00 – 11:00 h</p></div>}
      {content.join ? <div className="dialog-actions"><button className="solid-button" onClick={() => onNavigate('categorias')}>Ver categorías<Icon name="arrow" /></button><button className="text-button" onClick={() => onNavigate('entrenamiento')}>Próximo entrenamiento<Icon name="arrow" size={18} /></button></div> : <button className="solid-button" onClick={onClose}>Volver al inicio<Icon name="arrow" /></button>}
    </div>
  </dialog>;
}

function App() {
  const [panel, setPanel] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = target => { setMenuOpen(false); setPanel(target); };
  const links = [['INICIO', null], ['EL CLUB', 'club'], ['CATEGORÍAS', 'categorias'], ['ENTRENAMIENTOS', 'entrenamiento'], ['CALENDARIO', 'calendario'], ['NOTICIAS', 'noticias']];

  return <>
    <main className="hero" id="inicio">
      <div className="hero-stage">
        <div className="hero-art" aria-hidden="true"><div className="blue-panel" /><img className="art-photo" src={`${assets}balon-aro.webp`} alt="" fetchPriority="high" /></div>
        <div className="halftone" aria-hidden="true" />
        <div className="floating-accents" aria-hidden="true">
          <span className="floating-ball"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="20" cy="20" r="15" /><path d="M5 20h30M20 5v30M9 10c13 5 13 15 0 20M31 10c-13 5-13 15 0 20" /></svg></span>
          <span className="floating-ring" />
          <span className="floating-dash" />
        </div>
        <svg className="accent-lines" viewBox="0 0 1774 887" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="silver-line"><stop stopColor="#c8d3dd" stopOpacity="0" /><stop offset=".55" stopColor="#abc5d4" /><stop offset="1" stopColor="#edf2f6" stopOpacity="0" /></linearGradient></defs><path d="M720 287 1045 168 865 246Z" fill="url(#silver-line)" /><path d="m290 887 272-100-55 100Z" fill="#dfe6ec" /></svg>

        <header className="site-header">
          <a className="brand" href="#inicio" aria-label="Manada Basketball — inicio" onClick={() => navigate(null)}><img src={`${assets}logo-portada.png`} alt="Manada Basketball" width="205" height="178" /></a>
          <span className="header-divider" aria-hidden="true" />
          <nav className={`navigation ${menuOpen ? 'is-open' : ''}`} id="navigation" aria-label="Navegación principal">{links.map(([label, target]) => <button key={label} className={`nav-link ${panel === target ? 'active' : ''}`} onClick={() => navigate(target)} aria-current={panel === target ? 'page' : undefined}>{label}</button>)}</nav>
          <button className="registration" onClick={() => navigate('inscripciones')}><Icon name="users" /><span>INSCRIPCIONES</span></button>
          <button className="menu-button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </header>

        <section className="hero-copy" aria-label="Manada Basketball">
          <h1 className="wordmark-frame"><img className="wordmark" src={`${assets}marca-manada.png`} alt="MANADA BASKETBALL" width="584" height="223" /><span className="wordmark-accent" aria-hidden="true" /></h1>
          <p>Formación, disciplina y<br /><span className="passion">pasión</span> por el básquet.</p>
          <button className="join-button" onClick={() => navigate('inscripciones')}><span>ÚNETE AL EQUIPO</span><Icon name="arrow" /></button>
        </section>
      </div>
    </main>
    <CoachSection />
    <a className="whatsapp-button" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp" aria-disabled={!whatsappUrl}><img src={`${assets}whatsapp.svg`} width="33" height="33" alt="" /></a>
    <InfoDialog key={panel || 'closed'} panel={panel} onClose={() => setPanel(null)} onNavigate={navigate} />
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
