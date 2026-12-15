import { useState } from "react";
import { clinic, services, schedule } from "../data/data";

const DOW = ["L", "M", "M", "J", "V", "S", "D"];
const waLink = (msg) => `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(msg)}`;

export default function Booking() {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const [mes, setMes] = useState(0);
  const [dia, setDia] = useState(null);
  const [hora, setHora] = useState("");
  const [servicio, setServicio] = useState(services[0].title);
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState("");

  const base = new Date(hoy.getFullYear(), hoy.getMonth() + mes, 1);
  const vacios = (base.getDay() + 6) % 7;
  const total = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
  const celdas = [
    ...Array(vacios).fill(null),
    ...Array.from({ length: total }, (_, i) => new Date(base.getFullYear(), base.getMonth(), i + 1)),
  ];
  const disponible = (f) => f >= hoy && schedule.workDays.includes(f.getDay());

  const elegirDia = (f) => { setDia(f); setHora(""); setError(""); };

  const enviar = () => {
    if (!dia) return setError("Elige un día.");
    if (!hora) return setError("Elige una hora.");
    if (!nombre.trim()) return setError("Escribe tu nombre.");
    const fecha = dia.toLocaleDateString("es-HN", { weekday: "long", day: "numeric", month: "long" });
    const msg = `Hola, soy ${nombre.trim()}. ¿Tienen disponible una cita de ${servicio} el ${fecha} a las ${hora}?`;
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <section className="section" id="agenda">
      <h2>Consulta tu cita</h2>
      <p className="sub">Elige el día y la hora que te convienen. Te respondemos por WhatsApp para confirmar si hay espacio.</p>

      <div className="agenda">
        <div>
          <div className="agenda-head">
            <button type="button" onClick={() => setMes(mes - 1)} disabled={mes === 0} aria-label="Mes anterior">‹</button>
            <span>{base.toLocaleDateString("es-HN", { month: "long", year: "numeric" })}</span>
            <button type="button" onClick={() => setMes(mes + 1)} disabled={mes >= 2} aria-label="Mes siguiente">›</button>
          </div>
          <div className="agenda-cal">
            {DOW.map((d, i) => <span className="agenda-dow" key={i}>{d}</span>)}
            {celdas.map((f, i) =>
              f ? (
                <button
                  type="button"
                  key={i}
                  className={`agenda-dia ${dia && dia.getTime() === f.getTime() ? "sel" : ""}`}
                  disabled={!disponible(f)}
                  onClick={() => elegirDia(f)}
                >
                  {f.getDate()}
                </button>
              ) : <span key={i} />
            )}
          </div>
        </div>

        <div>
          <label htmlFor="ag-servicio">Servicio</label>
          <select id="ag-servicio" value={servicio} onChange={(e) => setServicio(e.target.value)}>
            {services.map((s) => <option key={s.title}>{s.title}</option>)}
          </select>

          <label>Hora</label>
          {dia ? (
            <div className="agenda-horas">
              {schedule.slots.map((h) => (
                <button type="button" key={h} className={`agenda-hora ${hora === h ? "sel" : ""}`} onClick={() => { setHora(h); setError(""); }}>
                  {h}
                </button>
              ))}
            </div>
          ) : (
            <p className="agenda-nota">Elige primero un día.</p>
          )}

          <label htmlFor="ag-nombre">Tu nombre</label>
          <input id="ag-nombre" type="text" value={nombre} onChange={(e) => { setNombre(e.target.value); setError(""); }} placeholder="Nombre y apellido" />

          <p className="agenda-error" role="alert">{error}</p>
          <button type="button" className="btn" onClick={enviar}>Consultar disponibilidad por WhatsApp</button>
        </div>
      </div>
    </section>
  );
}