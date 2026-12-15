import react from "react";
import {services} from "../data/data.js";

const Services = () => {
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

export default Services;