import react from "react";
import { clinic } from "../data/data.js";

const waLink = (msg) => `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(msg)}`;

const Footer = () => {
    return (
        <>
            <footer className="foot">© {new Date().getFullYear()} Demo Clinica Dental. {clinic.slogan}.
            </footer>
            <a className="wa" href={waLink("Hola, quiero información, sobre los tratamientos dentales.")} aria-label="Escribir por WhatsApp" target="_blank" rel="noreferrer">WhatsApp</a>
        </>
    );
}

export default Footer;