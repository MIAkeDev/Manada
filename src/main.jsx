import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import './styles.css';
import CoachSection from './CoachSection.jsx';
import ClubPage from './ClubPage.jsx';

const assets = '/assets/';
const whatsappNumber = '51932565916';
const whatsappUrl = `https://wa.me/${whatsappNumber}`;
const groupUrl = import.meta.env.VITE_WHATSAPP_GROUP_URL || '';

function SocialLinks() {
  return <div className="social-links" aria-label="Redes sociales">
    <a href="https://www.instagram.com/manada.basketball/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="instagram-color" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#ffcf55"/><stop offset=".45" stopColor="#f33b67"/><stop offset="1" stopColor="#7949da"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="url(#instagram-color)" strokeWidth="2.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="url(#instagram-color)" strokeWidth="2.4"/><circle cx="17.5" cy="6.6" r="1.3" fill="#bd3aab"/></svg><span>Instagram</span></a>
    <span className="social-divider" aria-hidden="true" />
    <a href="https://www.tiktok.com/@manada.basketball" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h3c.3 2.4 1.6 3.8 4 4.1v3a9 9 0 0 1-4-1.3V16a6 6 0 1 1-5-5.9v3.1a3 3 0 1 0 2 2.8Z" fill="#25f4ee" transform="translate(-.7 .6)"/><path d="M14 3h3c.3 2.4 1.6 3.8 4 4.1v3a9 9 0 0 1-4-1.3V16a6 6 0 1 1-5-5.9v3.1a3 3 0 1 0 2 2.8Z" fill="#fe2c55" transform="translate(.7 -.4)"/><path d="M14 3h3c.3 2.4 1.6 3.8 4 4.1v3a9 9 0 0 1-4-1.3V16a6 6 0 1 1-5-5.9v3.1a3 3 0 1 0 2 2.8Z" fill="#092740"/></svg><span>TikTok</span></a>
  </div>;
}

function RegistrationForm() {
  const submit = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = ['🏀 Solicitud de inscripción — Manada Basketball', '', `Deportista: ${data.get('student')}`, `Edad: ${data.get('age')} años`, `Apoderado o contacto responsable: ${data.get('guardian')}`, `Teléfono de contacto: ${data.get('phone')}`, `Experiencia: ${data.get('experience')}`, `Disponibilidad: ${data.get('availability') || 'Por coordinar'}`, `Consulta: ${data.get('notes') || 'Sin consulta adicional'}`].join('\n');
    window.open(`${whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };
  return <form className="registration-form" onSubmit={submit}>
    <label>Nombre completo del deportista<input name="student" autoComplete="name" required maxLength={100} /></label>
    <div className="form-row"><label>Edad<input name="age" type="number" min="3" max="99" required inputMode="numeric" /></label><label>Teléfono de contacto<input name="phone" type="tel" autoComplete="tel" required pattern="[+0-9() .-]{7,20}" maxLength={20} /></label></div>
    <label>Apoderado o contacto responsable<input name="guardian" required maxLength={100} placeholder="Si eres mayor de edad, puedes poner tu nombre" /></label>
    <div className="form-row"><label>Experiencia<select name="experience" required defaultValue=""><option value="" disabled>Selecciona</option><option>Principiante</option><option>Intermedio</option><option>Avanzado</option></select></label><label>Disponibilidad <span>(opcional)</span><select name="availability" defaultValue=""><option value="">Por coordinar</option><option>Mañanas</option><option>Tardes</option><option>Fines de semana</option></select></label></div>
    <label>Tu consulta <span>(opcional)</span><textarea name="notes" rows="2" maxLength={500} placeholder="Cuéntanos qué te gustaría saber" /></label>
    <p className="form-note">Al pulsar Enviar se abrirá WhatsApp con tus datos para que envíes la solicitud a la academia.</p>
    <button className="solid-button form-send" type="submit">Enviar <span aria-hidden="true">🎁</span></button>
  </form>;
}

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
  inscripciones: { label: 'INSCRIPCIONES', title: 'Tu lugar en la cancha.', text: 'Déjanos tus datos y coordinemos tu ingreso a la academia.', form: true },
  grupo: { label: 'NUESTRA COMUNIDAD', title: 'Juega en Manada.', text: 'Muy pronto podrás unirte a nuestro grupo de WhatsApp desde aquí.' },
};

function InfoDialog({ panel, onClose }) {
  const ref = useRef(null);
  const closeTimer = useRef(null);
  const [closing, setClosing] = useState(false);
  useEffect(() => () => clearTimeout(closeTimer.current), []);
  const requestClose = () => {
    if (closing) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { onClose(); return; }
    setClosing(true);
    closeTimer.current = window.setTimeout(onClose, 220);
  };
  const content = panelContent[panel];
  useEffect(() => {
    if (!content) return;
    ref.current.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [panel, content]);
  if (!content) return null;
  return <dialog ref={ref} className={`info-dialog ${closing ? 'is-closing' : ''}`} onCancel={event => { event.preventDefault(); requestClose(); }} onClick={event => { if (event.target === event.currentTarget) requestClose(); }} aria-labelledby="dialog-title">
    <div className="dialog-content">
      <button className="close-button" aria-label="Cerrar" onClick={requestClose}><Icon name="close" /></button>
      <img className="dialog-logo" src={`${assets}logo-portada.png`} alt="Manada Basketball" />
      <p className="eyebrow">{content.label}</p>
      <h2 id="dialog-title">{content.title}</h2>
      <p className="dialog-description">{content.text}</p>
      {content.items && <ul className="dialog-list">{content.items.map(item => <li key={item}>{item}</li>)}</ul>}
      {content.form ? <RegistrationForm /> : <button className="solid-button" onClick={requestClose}>Volver al inicio<Icon name="arrow" /></button>}
    </div>
  </dialog>;
}

function SiteHeader({ isClub, menuOpen, setMenuOpen, navigate }) {
  const links = [['INICIO', null], ['EL CLUB', 'club']];
  return <header className="site-header">
          <a className="brand" href="#inicio" aria-label="Manada Basketball — inicio" onClick={event => { event.preventDefault(); navigate(null); }}><img src={`${assets}logo-portada.png`} alt="Manada Basketball" width="205" height="178" /></a>
          <span className="header-divider" aria-hidden="true" />
          <nav className={`navigation ${menuOpen ? 'is-open' : ''}`} id="navigation" aria-label="Navegación principal">{links.map(([label, target]) => <button key={label} className={`nav-link ${(target === 'club' ? isClub : !isClub) ? 'active' : ''}`} onClick={() => navigate(target)} aria-current={(target === 'club' ? isClub : !isClub) ? 'page' : undefined}>{label}</button>)}</nav>
          <button className="registration" onClick={() => navigate('inscripciones')}><Icon name="users" /><span>INSCRIPCIONES</span></button>
          <button className="menu-button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </header>;
}

function App() {
  const [panel, setPanel] = useState(null);
  const [isClub, setIsClub] = useState(() => location.hash.startsWith('#club'));
  const [menuOpen, setMenuOpen] = useState(false);
  const changeView = next => {
    const update = () => { flushSync(() => { setIsClub(next); setPanel(null); setMenuOpen(false); }); window.scrollTo({ top: 0, behavior: 'instant' }); };
    if (next !== isClub && document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(update);
    else update();
  };
  useEffect(() => {
    const sync = () => { const next = location.hash.startsWith('#club'); if (next !== isClub) changeView(next); };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [isClub]);
  const navigate = target => {
    setMenuOpen(false);
    if (target === 'club' || target === null) {
      const next = target === 'club';
      if (location.hash !== (next ? '#club' : '#inicio')) history.pushState(null, '', next ? '#club' : '#inicio');
      changeView(next);
    } else setPanel(target);
  };

  return <>
    {isClub ? <>
      <div className="club-header"><SiteHeader isClub={isClub} menuOpen={menuOpen} setMenuOpen={setMenuOpen} navigate={navigate} /></div>
      <ClubPage onRegister={() => navigate('inscripciones')} />
    </> : <>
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

        <SiteHeader isClub={isClub} menuOpen={menuOpen} setMenuOpen={setMenuOpen} navigate={navigate} />

        <section className="hero-copy" aria-label="Manada Basketball">
          <h1 className="wordmark-frame"><img className="wordmark" src={`${assets}marca-manada.png`} alt="MANADA BASKETBALL" width="584" height="223" /><span className="wordmark-accent" aria-hidden="true" /></h1>
          <p>Formación, disciplina y<br /><span className="passion">pasión</span> por el básquet.</p>
          {groupUrl ? <a className="join-button" href={groupUrl} target="_blank" rel="noopener noreferrer"><span>ÚNETE AL EQUIPO</span><Icon name="arrow" /></a> : <button className="join-button" onClick={() => navigate('grupo')}><span>ÚNETE AL EQUIPO</span><Icon name="arrow" /></button>}
          <SocialLinks />
        </section>
      </div>
    </main>
    <CoachSection />
    </>}
    <a className="whatsapp-button" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp"><img src={`${assets}whatsapp.svg`} width="33" height="33" alt="" /></a>
    <InfoDialog key={panel || 'closed'} panel={panel} onClose={() => setPanel(null)} />
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
