import { useEffect, useRef, useState } from "react";
import { clinic, images, services, social } from "./data";
import Booking from "./Booking.jsx";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

const waLink = (msg) => `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(msg)}`;

/* Revela el contenido (con efecto de máscara en imágenes) al entrar en pantalla */
function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

function Header() {
  return (
    <header className="top">
      <a className="brand" href="#inicio">
        <img src="/logo.png" alt={clinic.name} />
      </a>
      <nav>
        <a href="#servicios">Servicios</a>
        {/* <a href="#resultados">Resultados</a> */}
        <a href="#contacto">Contacto</a>
      </nav>
      <a className="btn small" href={`tel:${clinic.phone.replace(/\s/g, "")}`}>Llamar</a>
    </header>
  );
}

function Hero() {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", (e.clientX - r.left) / r.width - 0.5);
    ref.current.style.setProperty("--my", (e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <section className="hero" id="inicio" ref={ref} onMouseMove={onMove}>
      <div className="hero-text">
        <p className="place">{clinic.city}</p>
        <h1>{clinic.slogan}</h1>
        <p className="lead">Cuidamos tu sonrisa con atención cercana y tratamientos modernos, sin complicarte la consulta.</p>
        <div className="cta">
          <a className="btn" href="#agenda">Agendar por WhatsApp</a>
          <a className="btn ghost" href="#servicios">Ver servicios</a>
        </div>
      </div>
      <div className="collage">
        <div className="arch"><img src={images.hero} alt="Paciente sonriendo en la clínica" /></div>
        <div className="bubble b1 float" style={{ "--d": 46 }}><img src={images.floatA} alt="" /></div>
        <div className="bubble b2 float" style={{ "--d": -64 }}><img src={images.floatB} alt="" /></div>
        <div className="tag float" style={{ "--d": 24 }}>¡Cuidar tus dientes Sí importa!</div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section" id="servicios">
      <h2>Lo que hacemos por tu sonrisa</h2>
      <div className="servicios-grid">
        {services.map((s) => (
          <div className="servicio" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// function BeforeAfter() {
//   const [pos, setPos] = useState(50);
//   return (
//     <section className="section ba" id="resultados">
//       <h2>Mira la diferencia</h2>
//       <p className="sub">Desliza para comparar. Aquí irán fotos reales de tratamientos de la clínica.</p>
//       <Reveal className="ba-wrap">
//         <div className="compare" style={{ "--pos": `${pos}%` }}>
//           <img className="after" src={images.ba} alt="Después del tratamiento" />
//           <img className="before" src={images.ba} alt="Antes del tratamiento" />
//           <span className="lbl l1">Antes</span>
//           <span className="lbl l2">Después</span>
//           <div className="handle" aria-hidden="true"><i /></div>
//           <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Comparar antes y después" />
//         </div>
//       </Reveal>
//     </section>
//   );
// }

function Contact() {
  return (
    <section className="section contact" id="contacto">
      <div>
        <h2>Agenda tu cita</h2>
        <p className="sub">Escríbenos o llámanos y te confirmamos tu horario.</p>
        <a className="btn" href="#agenda">Escribir por WhatsApp</a>
      </div>
      <ul className="facts">
        {/* <li><b>Teléfono</b><a href={`tel:${clinic.phone.replace(/\s/g, "")}`}>{clinic.phone}</a></li> */}
        <li><b>Dirección</b><span>
          <iframe
            className="map"
            title="Ubicación de CM Dental Care"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              "Hospital San Francisco, Juticalpa, Olancho, Honduras"
            )}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          /><br></br>
          {clinic.city}</span></li>
        <li><b>Horario</b><span>{clinic.hours}</span></li>
        <li><b>Síguenos</b><Social /></li>
      </ul>
    </section>
  );
}

function Social() {
  const redes = [
    { nombre: "Facebook", url: social.facebook, Icon: FaFacebookF },
    { nombre: "Instagram", url: social.instagram, Icon: FaInstagram }
  ];
  return (
    <ul className="social">
      {redes.map(({ nombre, url, Icon }) => (
        <li key={nombre}>
          <a href={url} target="_blank" rel="noreferrer" aria-label={nombre}>
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Booking />
        <Contact />
      </main>
      <footer className="foot">© {new Date().getFullYear()} {clinic.name}. {clinic.slogan}.
        <Social />
      </footer>
      <a className="wa" href={waLink("Hola, quiero información.")} aria-label="Escribir por WhatsApp" target="_blank" rel="noreferrer">WhatsApp</a>
    </>
  );
}
