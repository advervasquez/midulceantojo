/* =====================================================
   CONFIGURACIÓN: edita aquí los datos del negocio
   ===================================================== */
const CONFIG = {
  // WhatsApp con código de país, solo dígitos (México: 52 + 10 dígitos)
  whatsapp: "520000000000",
  mensajeWhatsapp: "Hola, quisiera hacer un pedido en Dulce Antojo Mey.",

  // Dirección y horario (se muestran en la sección Ubicación)
  direccion: "Pastelería Mey, Yucatán, México",
  horario: "Lunes a sábado, 9:00 a 19:00<br>Domingo, 9:00 a 14:00",

  // Coordenadas tomadas del enlace de Google Maps
  lat: 20.9147422,
  lng: -89.607185,
  mapsUrl: "https://maps.app.goo.gl/uUnFCoTNA4AcCcZu7",

  // Redes sociales: déjalas en "" y el botón no se muestra
  redes: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },
};

/* ===================================================== */

// WhatsApp
const waUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensajeWhatsapp)}`;
document.querySelectorAll("[data-wa]").forEach((a) => (a.href = waUrl));

// Dirección, horario y mapa
document.getElementById("direccion").textContent = CONFIG.direccion;
document.getElementById("horario").innerHTML = CONFIG.horario;
document.getElementById("mapsLink").href = CONFIG.mapsUrl;
document.getElementById("mapa").src =
  `https://www.google.com/maps?q=${CONFIG.lat},${CONFIG.lng}&z=17&output=embed`;

// Redes sociales
document.querySelectorAll("[data-social]").forEach((a) => {
  const url = CONFIG.redes[a.dataset.social];
  if (url) a.href = url;
  else a.parentElement.classList.add("vacio");
});
if (!document.querySelector(".social li:not(.vacio)")) {
  document.querySelector(".social").hidden = true;
}

// Año del pie de página
document.getElementById("year").textContent = new Date().getFullYear();

// Header con fondo al hacer scroll
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Menú móvil
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const toggleMenu = (abrir) => {
  nav.classList.toggle("open", abrir);
  burger.setAttribute("aria-expanded", String(abrir));
};
burger.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

// Animaciones al hacer scroll (con escalonado dentro de cada grupo)
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => {
    const hermanos = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.setProperty("--delay", `${hermanos.indexOf(el) * 0.1}s`);
    obs.observe(el);
  });
} else {
  items.forEach((el) => el.classList.add("visible"));
}
