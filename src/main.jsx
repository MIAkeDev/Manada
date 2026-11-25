import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const assets = '/assets/';

function Icon({ name, size = 24, ...props }) {
  const paths = {
    arrow: <><path d="M4 12h16M13 5l7 7-7 7" /></>,
    chevron: <path d="m9 5 7 7-7 7" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v5m10-5v5M3 11h18" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    users: <><circle cx="9" cy="7" r="3" /><path d="M2 21v-3a7 7 0 0 1 14 0v3H2Zm14-17a3 3 0 0 1 0 6m3 4a6 6 0 0 1 3 5v2" /></>,
    bars: <><path d="M3 20v-6h4v6Zm7 0V9h4v11Zm7 0V3h4v17Z" fill="currentColor" stroke="none" /></>,
    trophy: <><path d="M7 3h10v7a5 5 0 0 1-10 0V3Zm5 12v5m-5 1h10M7 5H3v3a5 5 0 0 0 5 5M17 5h4v3a5 5 0 0 1-5 5" /></>,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

const panelContent = {
  club: { label: 'EL CLUB', title: 'Somos una manada.', text: 'Formación, disciplina y pasión por el básquet. Un equipo que crece junto, dentro y fuera de la cancha.', items: ['Formación', 'Competencia', 'Valores', 'Comunidad'] },
  categorias: { label: 'CATEGORÍAS', title: 'Un lugar en el equipo.', text: 'Nuestra manada cuenta con 4 categorías. Descubre el grupo de entrenamiento para ti y da el primer paso en la cancha.', items: ['Aprender los fundamentos', 'Crecer en equipo', 'Entrenar con disciplina', 'Disfrutar el básquet'] },
  entrenamiento: { label: 'PRÓXIMO ENTRENAMIENTO', title: 'Nos vemos en la cancha.', text: 'Formación, disciplina y mucha pasión por el juego.', schedule: true },
  calendario: { label: 'CALENDARIO', title: 'El próximo encuentro.', text: 'Consulta el entrenamiento que aparece en nuestra portada.', schedule: true },
  noticias: { label: 'NOTICIAS', title: 'La Manada sigue creciendo.', text: 'Este será el espacio para las novedades del equipo, nuestros encuentros y todo lo que vivimos en la cancha.', items: ['La vida del club', 'Nuestros entrenamientos', 'El equipo en acción'] },
  inscripciones: { label: 'INSCRIPCIONES', title: 'Únete a la Manada.', text: 'Tu próximo equipo empieza aquí. Conoce nuestras categorías y descubre el próximo entrenamiento.', join: true },
};

function InfoDialog({ panel, onClose, onNavigate }) {
  const ref = useRef(null);
  const content = panelContent[panel];
  useEffect(() => {
    if (!content) return;
    const dialog = ref.current;
    dialog.showModal();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = oldOverflow; };
  }, [panel, content]);
  if (!content) return null;
  return <dialog ref={ref} className="info-dialog" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }} aria-labelledby="dialog-title">
    <div className="dialog-content">
      <button className="close-button" aria-label="Cerrar" onClick={onClose}><Icon name="close" /></button>
      <img className="dialog-logo" src={`${assets}logo.png`} alt="Manada Basketball" />
      <p className="eyebrow">{content.label}</p>
      <h2 id="dialog-title">{content.title}</h2>
      <p className="dialog-description">{content.text}</p>
      {content.items && <ul className="dialog-list">{content.items.map(item => <li key={item}><span />{item}</li>)}</ul>}
      {content.schedule && <div className="dialog-schedule"><p><Icon name="calendar" /> Sáb, 14 de Jun.</p><p><Icon name="clock" /> 09:00 – 11:00 h</p></div>}
      {content.join ? <div className="dialog-actions"><button className="solid-button" onClick={() => onNavigate('categorias')}>Ver categorías <Icon name="arrow" /></button><button className="text-button" onClick={() => onNavigate('entrenamiento')}>Próximo entrenamiento <Icon name="arrow" size={18} /></button></div> : <button className="solid-button" onClick={onClose}>Volver a la cancha <Icon name="arrow" /></button>}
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
      <div className="court-background" aria-hidden="true" />
      <div className="atmosphere" aria-hidden="true" />
      <div className="hero-stage">
      <div className="halftone halftone-top" aria-hidden="true" />
      <div className="halftone halftone-bottom" aria-hidden="true" />
      <svg className="speed-lines" viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="cyan-streak"><stop stopColor="#00e5f5" stopOpacity="0"/><stop offset=".75" stopColor="#00e5f5"/><stop offset="1" stopColor="#9afaff"/></linearGradient><linearGradient id="white-streak"><stop stopColor="#74c8ff" stopOpacity="0"/><stop offset="1" stopColor="#d8f9ff"/></linearGradient></defs>
        <path d="M450 240 758 120 563 182Z" fill="url(#cyan-streak)" />
        <path d="m501 305 340-166-207 123Z" fill="url(#white-streak)" opacity=".6" />
        <path d="M950 171 1240 81 1148 117Z" fill="url(#white-streak)" opacity=".6" />
        <path d="m428 681 391-211-153 132Z" fill="url(#cyan-streak)" />
        <path d="m1425 533 247-188v59Z" fill="url(#cyan-streak)" />
        <path d="m1497 310 175-118v27Z" fill="url(#cyan-streak)" />
        <path d="M175 846 433 752 221 831Z" fill="url(#white-streak)" />
        <path d="M291 941 1077 731 465 941Z" fill="url(#white-streak)" opacity=".35" />
        <path d="m1307 941 365-173v6l-315 167Z" fill="url(#white-streak)" />
        <path d="m1403 941 269-107v35l-218 72Z" fill="url(#cyan-streak)" />
      </svg>

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Manada Basketball — inicio" onClick={() => navigate(null)}><img src={`${assets}logo.png`} alt="Manada Basketball" /></a>
        <span className="header-divider" aria-hidden="true" />
        <nav className={`navigation ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal" id="navigation">
          {links.map(([label, target]) => <button key={label} className={`nav-link ${panel === target ? 'active' : ''}`} onClick={() => navigate(target)} aria-current={panel === target ? 'page' : undefined}>{label}</button>)}
        </nav>
        <button className="registration" onClick={() => navigate('inscripciones')}><Icon name="users" /><span>INSCRIPCIONES</span></button>
        <button className="menu-button" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      </header>

      <div className="team-scene"><img className="team-photo" src={`${assets}equipo-recortado.webp`} alt="El entrenador y los cinco jóvenes jugadores de Manada Basketball en su cancha" fetchPriority="high" /></div>
      <div className="team-floor" aria-hidden="true" />

      <section className="hero-copy" aria-label="Juega en Manada">
        <h1><span className="headline-white">JUEGA EN</span><span className="headline-cyan">MANADA<span className="headline-period">.</span></span></h1>
        <div className="title-rule" aria-hidden="true"><span /></div>
        <p>Formación, disciplina y<br />pasión por el básquet.</p>
        <button className="join-button" onClick={() => navigate('inscripciones')}><span>ÚNETE AL EQUIPO</span><Icon name="arrow" size={33} /></button>
      </section>

      <div className="floating-position training-position">
        <button className="glass-card training-card" onClick={() => navigate('entrenamiento')} aria-label="Ver próximo entrenamiento: sábado 14 de junio de 9 a 11">
          <div className="card-inner"><div className="training-heading"><Icon name="calendar" /><h2>PRÓXIMO<br />ENTRENAMIENTO</h2></div><div className="glass-divider" /><div className="training-bottom"><div className="training-details"><p><Icon name="calendar" />Sáb, 14 de Jun.</p><p><Icon name="clock" />09:00 – 11:00 h</p></div><span className="circle-arrow"><Icon name="chevron" /></span></div></div>
        </button>
      </div>

      <div className="floating-position stats-position">
        <section className="glass-card stats-card" aria-label="Nuestra manada en números"><div className="card-inner"><div className="stats-heading"><Icon name="bars" /><h2>NUESTRA MANADA<br />EN NÚMEROS</h2></div><div className="glass-divider" /><dl className="stats-grid"><div><dt>+50</dt><dd>Jugadores</dd></div><div><dt>4</dt><dd>Categorías</dd></div><div><dt>+10</dt><dd>Torneos</dd></div></dl></div></section>
      </div>

      <div className="floating-position values-position"><button className="glass-card values-card" onClick={() => navigate('club')} aria-label="Conoce el club: formación, competencia, valores y comunidad"><div className="card-inner"><div className="laurel"><span>❬</span><Icon name="trophy" /><span>❭</span></div><p>FORMACIÓN<br />COMPETENCIA<br />VALORES<br />COMUNIDAD</p></div></button></div>
      <div className="foreground-ball" aria-hidden="true"><span className="ball-line ball-line-one" /><span className="ball-line ball-line-two" /><span className="ball-line ball-line-three" /><span className="ball-line ball-line-four" /></div>
      <div className="bottom-light" aria-hidden="true" />
      </div>
    </main>
    <InfoDialog key={panel || 'closed'} panel={panel} onClose={() => setPanel(null)} onNavigate={navigate} />
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
