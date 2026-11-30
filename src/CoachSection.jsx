import React, { useEffect, useRef } from 'react';
import './coach.css';

const photos = [
  { key: 'tna', file: 'tna.webp', alt: 'Julio Cesar Manrique con chaqueta azul en el campeonato TNA Serie A' },
  { key: 'certificate', file: 'certificado.webp', alt: 'Julio Cesar Manrique recibiendo un certificado junto a otros dos participantes' },
  { key: 'moquegua', file: 'moquegua.webp', alt: 'Selección de Moquegua con uniformes azules' },
  { key: 'tactics', file: 'tactica.webp', alt: 'El entrenador dando instrucciones tácticas a jugadores con uniformes amarillos' },
  { key: 'manada', file: 'manada.webp', alt: 'El entrenador con los niños de MANADA en la cancha' },
];

const experience = [
  { year: '2026', items: [
    'Entrenador en la Liga Nacional de Básquet (LNB).',
    'Entrenador en el Torneo Nacional de Ascenso (TNA).',
    'Entrenador en los Juegos Deportivos Escolares Nacionales (JDEN), representando a Innova Schools Moquegua.',
    { text: 'Entrenador de la selección de Moquegua en torneos nacionales organizados por la Federación Peruana de Básquetbol:', teams: ['U19 varones.', 'U17 damas.', 'U15 varones.', 'U14 varones.'] },
  ] },
  { year: '2025', items: [
    'Entrenador en el Torneo Nacional de Ascenso (TNA).',
    { text: 'Entrenador de la selección de Moquegua en torneos nacionales organizados por la Federación Peruana de Básquetbol:', teams: ['U15 damas.', 'U15 varones.'] },
  ] },
  { year: '2024', items: [
    'Entrenador de la selección de Moquegua U14 damas en torneos nacionales organizados por la Federación Peruana de Básquetbol.',
    'Entrenador de la Academia IPD, programa La Academia.',
  ] },
];

function useCoachIntro(sectionRef) {
  useEffect(() => {
    const section = sectionRef.current;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        section.classList.add('coach-visible');
        observer.disconnect();
      }
    }, { threshold: .08 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const entry = performance.getEntriesByType('navigation')[0];
    let alreadyShown = false;
    try { alreadyShown = sessionStorage.getItem('manada-coach-intro') === 'seen'; } catch { /* Storage can be unavailable. */ }
    if (location.pathname !== '/' || location.hash || window.scrollY > 4 || alreadyShown || reduced.matches || entry?.type === 'back_forward' || entry?.type === 'reload') return;

    let cancelled = false;
    let timer;
    const markSeen = () => { try { sessionStorage.setItem('manada-coach-intro', 'seen'); } catch { /* No storage is required. */ } };
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'focusin'];
    const removeListeners = () => {
      events.forEach(event => window.removeEventListener(event, cancel, true));
      window.removeEventListener('scroll', onScroll);
      reduced.removeEventListener('change', cancel);
    };
    function cancel() { cancelled = true; clearTimeout(timer); markSeen(); removeListeners(); }
    function onScroll() { if (window.scrollY > 4) cancel(); }
    events.forEach(event => window.addEventListener(event, cancel, { capture: true, passive: true }));
    window.addEventListener('scroll', onScroll, { passive: true });
    reduced.addEventListener('change', cancel);
    const begin = () => {
      if (cancelled || location.hash || window.scrollY > 4) return;
      timer = window.setTimeout(() => {
        removeListeners();
        if (cancelled || reduced.matches || location.hash || window.scrollY > 4) return;
        markSeen();
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 1500);
    };
    if (document.readyState === 'complete') begin();
    else window.addEventListener('load', begin, { once: true });
    return () => { clearTimeout(timer); removeListeners(); window.removeEventListener('load', begin); };
  }, [sectionRef]);
}

function ExperienceCard({ year, items, index }) {
  return <article className="experience-entry" style={{ '--entry-delay': `${180 + index * 100}ms` }} aria-labelledby={`coach-year-${year}`}>
    <span className="timeline-node" aria-hidden="true" />
    <h3 className="experience-year" id={`coach-year-${year}`}><span>{year}</span></h3>
    <div className="experience-card"><ul>{items.map((item, i) => <li key={i}>{typeof item === 'string' ? item : <>{item.text}<ul className="experience-teams">{item.teams.map(team => <li key={team}>{team}</li>)}</ul></>}</li>)}</ul></div>
  </article>;
}

export default function CoachSection() {
  const ref = useRef(null);
  useCoachIntro(ref);
  return <section className="coach-section" id="coach-section" ref={ref} aria-labelledby="coach-experience-title">
    <div className="coach-grain" aria-hidden="true" />
    <svg className="coach-streaks" viewBox="0 0 1440 1100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="coach-aqua"><stop stopColor="#00c9d4" stopOpacity="0" /><stop offset=".7" stopColor="#00c9d4" stopOpacity=".32" /><stop offset="1" stopColor="#a8f1f3" stopOpacity=".06" /></linearGradient></defs><path d="m0 760 510-170-425 194Z" fill="url(#coach-aqua)"/><path d="m690 1100 750-219v18l-670 201Z" fill="#dce7ef"/><path d="m1090 122 350-111-245 113Z" fill="url(#coach-aqua)"/></svg>
    <div className="coach-layout">
      <div className="coach-photo-column">
        <div className="coach-visual">
          <div className="coach-blue-panel" aria-hidden="true"><span className="coach-panel-outline" /><span className="coach-panel-word">M</span></div>
          <img className="coach-portrait" src="/assets/coach/julio-cesar.webp" alt="Coach Julio Cesar Manrique con camisa blanca, balón de básquet y pizarra táctica" width="240" height="640" />
          {photos.map((photo, i) => <figure className={`coach-orbit coach-orbit-${photo.key}`} key={photo.key} style={{ '--orbit-delay': `${i * -1.3}s`, '--reveal-delay': `${100 + i * 60}ms`, '--orbit-duration': `${4.8 + i * .45}s` }}><div className="coach-orbit-drift"><img src={`/assets/coach/${photo.file}`} alt={photo.alt} loading="lazy" /></div></figure>)}
          <div className="coach-nameplate"><span className="coach-role"><span>COACH PRINCIPAL</span></span><h2>JULIO CESAR<br />MANRIQUE</h2></div>
          <p className="coach-caption"><span aria-hidden="true" />Entrenador de Basketball</p>
        </div>
      </div>
      <div className="coach-experience">
        <header className="coach-section-heading"><p>EL EQUIPO DETRÁS DEL EQUIPO</p><h2 id="coach-experience-title">EXPERIENCIA <span>DEPORTIVA</span></h2><span className="coach-heading-rule" aria-hidden="true" /></header>
        <div className="coach-timeline">{experience.map((entry, i) => <ExperienceCard {...entry} index={i} key={entry.year} />)}</div>
      </div>
    </div>
  </section>;
}
