import react from "react";
import { clinic } from "../data/data.js";
import { TbDental } from "react-icons/tb";

const Header = () => {
    return (
        <header className="top">
            <a className="brand" href="#inicio">
                {/* <img src={`${import.meta.env.BASE_URL}logo.png`} alt={clinic.name} /> */}
                <TbDental  aria-hidden="true" size={30} />
            </a>
            
            <nav> 
                <a href="#servicios">Servicios</a>
                <a href="#agenda">Agendar</a>
                <a href="#contacto">Contacto</a>
            </nav>
            <a className="btn small" href={`tel:${clinic.phone.replace(/\s/g, "")}`}>Llamar</a>
        </header>
    );
}

export default Header;