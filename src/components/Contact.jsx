import react from "react";
import { Link } from "react-router-dom";
import Social from "./Social.jsx";
import { clinic } from "../data/data.js";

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

export default Contact;