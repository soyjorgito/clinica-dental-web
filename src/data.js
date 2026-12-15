// Edita aquí los datos de la clínica. Las imágenes son provisionales.
export const clinic = {
  name: "CM Dental Care",
  slogan: "Tu clínica dental favorita",
  city: "Juticalpa, Barrio el Campo, Una Cuadra al norte de Hospital San Francisco.",
  phone: "+50492446606", // reemplazar por el número real
  whatsapp: "+50492446606", // código de país + número, sin signos
  hours: "Lunes a viernes, 7:00 a. m. a 5:00 p. m.",
};

const img = (seed, w = 800, h = 900) => `https://images.unsplash.com/photo-1643660527071-52e37cf7c7ea?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D--`;

export const images = {
  hero: img("cmdental-hero", 900, 1100),
  floatA: img("cmdental-smile", 400, 400),
  floatB: img("cmdental-care", 400, 400),
  ba: img("cmdental-ba", 1000, 640),
};

// Reemplazar por la lista real de servicios.
export const services = [
  { title: "Limpieza dental", text: "Retiramos sarro y manchas para que tus encías respiren y tu sonrisa se vea limpia.", img: img("svc-limpieza") },
  { title: "Blanqueamiento", text: "Aclaramos el tono de tus dientes en pocas sesiones, con resultados que se notan.", img: img("svc-blanqueo") },
  { title: "Ortodoncia", text: "Brackets y alineadores para corregir la posición de tus dientes a cualquier edad.", img: img("svc-orto") },
  { title: "Endodoncia", text: "Tratamos el dolor desde la raíz y conservamos tu diente natural.", img: img("svc-endo") },
  { title: "Implantes", text: "Reponemos piezas perdidas con implantes firmes y de aspecto natural.", img: img("svc-implante") },
  { title: "Odontopediatría", text: "Atención amable para niños, para que visitar al dentista sea tranquilo.", img: img("svc-kids") },
];

// Ajusta a los días y horas reales de la clínica.
export const schedule = {
  workDays: [1, 2, 3, 4, 5, 6, 0],  
  slots: ["7:00 a. m.", "8:00 a. m.", "9:00 a. m.", "10:00 a. m.", "11:00 a. m.", "2:00 p. m.", "3:00 p. m.", "4:00 p. m."],
};

// Redes sociales
export const social = {
  facebook: "https://www.facebook.com/CMDentalCareHN",
  instagram: "https://www.instagram.com/cmdentalcarehn",
};