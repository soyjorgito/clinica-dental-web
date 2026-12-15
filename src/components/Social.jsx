import react from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { social } from "../data/data.js";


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

export default Social;