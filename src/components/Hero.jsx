import react from "react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { clinic, images } from "../data/data.js";

const Hero = () => {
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

export default Hero;