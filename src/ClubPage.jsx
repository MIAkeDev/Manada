import React from 'react';
import './club.css';

const reel = 'https://www.instagram.com/reel/DblKOLSRhJp/';

export default function ClubPage({ onRegister }) {
  return <main className="club-page" id="club">
    <section className="club-cover" aria-labelledby="club-title">
      <img className="club-court" src="/assets/cancha-completa.webp" alt="" />
      <div className="club-cover-shade" />
      <div className="club-floating" aria-hidden="true"><span className="club-float-ring" /><span className="club-float-spark" /><span className="club-float-ball"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="20" cy="20" r="15"/><path d="M5 20h30M20 5v30M9 10c13 5 13 15 0 20M31 10c-13 5-13 15 0 20"/></svg></span><span className="club-float-note">Un equipo. Una familia.</span></div>
      <div className="club-cover-content">
        <p className="club-kicker">EL CLUB · MANADA BASKETBALL</p>
        <h1 id="club-title">El básquet nos une.<br /><span>La Manada nos hace crecer.</span></h1>
        <p>Primeros botes, nuevas amistades y muchas ganas de jugar. Aquí cada entrenamiento es una oportunidad para aprender y disfrutar en equipo.</p>
        <a className="club-cover-link" href="#club-horarios">Conoce nuestros horarios</a>
      </div>
      <img className="club-team" src="/assets/equipo-usuario.png" alt="El entrenador y cinco integrantes de Manada Basketball con sus balones en la cancha" width="783" height="597" fetchPriority="high" />
      <div className="club-cover-values" aria-label="Nuestros valores"><span>Respeto</span><span>Disciplina</span><span>Pasión</span></div>
    </section>

    <section className="club-about club-container" aria-labelledby="club-about-title">
      <div><p className="club-kicker">MUCHO MÁS QUE UN DEPORTE</p><h2 id="club-about-title">Un equipo para jugar.<br />Una manada para crecer.</h2></div>
      <div className="club-about-copy"><p>En Manada acompañamos a los niños en sus primeros pasos en el básquet y los ayudamos a seguir creciendo en la cancha. Aprendemos a botar, pasar y lanzar, pero también a escuchar, compartir y confiar en el equipo.</p><p>Con formación, disciplina y un ambiente cercano, queremos que cada jugador encuentre su lugar y disfrute el camino. Porque cada pequeño avance se celebra en manada.</p></div>
    </section>

    <section className="club-schedule" id="club-horarios" aria-labelledby="club-schedule-title">
      <div className="club-container">
        <div className="club-section-heading"><div><p className="club-kicker">NOS VEMOS EN LA CANCHA</p><h2 id="club-schedule-title">Un horario para cada etapa.</h2></div><p>Aprender, jugar y crecer a su ritmo.</p></div>
        <div className="club-hours">
          <article className="club-hour"><div className="club-age">5 a 8 años</div><h3>Baby Basket</h3><p>Descubrir el básquet jugando: coordinación, movimiento y los primeros fundamentos.</p><div className="club-time"><span aria-hidden="true">◷</span> 5:00 p. m. – 6:15 p. m.</div></article>
          <article className="club-hour"><div className="club-age">9 a 12 años</div><h3>Minibasket</h3><p>Seguir aprendiendo, mejorar la técnica y descubrir la fuerza de jugar en equipo.</p><div className="club-time"><span aria-hidden="true">◷</span> 6:15 p. m. – 7:30 p. m.</div></article>
        </div>
        <div className="club-location"><div><span className="club-location-label">NUESTRA CANCHA</span><p>Campo Deportivo Garrincha · Miramar</p><span>Escríbenos para coordinar los días de entrenamiento y tu inscripción.</span></div><button className="club-action" onClick={onRegister}>Quiero inscribirme</button></div>
      </div>
    </section>

    <section className="club-reel club-container" aria-labelledby="club-reel-title">
      <div className="club-reel-copy"><p className="club-kicker">ASÍ SE VIVE EN MANADA</p><h2 id="club-reel-title">La pasión se entrena.<br /><span>Y se comparte.</span></h2><p>Un vistazo a lo que nos mueve: el juego, el equipo y las ganas de seguir mejorando juntos.</p><a href={reel} target="_blank" rel="noopener noreferrer" className="club-instagram-link">Ver el reel en Instagram</a></div>
      <div className="club-reel-frame"><iframe src={`${reel}embed/`} title="Video de Manada Basketball en Instagram" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /><p>También puedes verlo en <a href={reel} target="_blank" rel="noopener noreferrer">Instagram</a>.</p></div>
    </section>
    <footer className="club-footer"><img src="/assets/logo-portada.png" width="70" height="61" alt="Manada Basketball" /><p>Formación, disciplina y pasión por el básquet.</p><a href="https://wa.me/51932565916" target="_blank" rel="noopener noreferrer">Hablemos por WhatsApp</a></footer>
  </main>;
}
