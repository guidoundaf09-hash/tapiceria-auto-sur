/* ===== CONFIG: cambia aquí tus datos reales ===== */
const CONFIG = {
  whatsapp: "593000000000",            // Número con código de país, sin + ni espacios
  telefono: "+593 00 000 0000",        // Cómo se muestra en la página
  ciudad: "Ciudad / Sector (por definir)",
  horario: "Lun a Sáb · 8:00 a 18:00",
  social: { instagram: "#", facebook: "#" }
};

/* ===== Datos de la guía de materiales ===== */
const MATERIALES = {
  Cuero: {
    intro: "Cuero genuino: el acabado clásico de gama alta.",
    tacto: "Suave, cálido y firme. Mejora con el uso.",
    durabilidad: "Larga si se cuida; con el sol directo se reseca.",
    mantenimiento: "Limpieza suave y crema hidratante cada pocos meses.",
    ideal: "Quien busca confort y valor a largo plazo."
  },
  "Sintético de alta gama": {
    intro: "Simulaciones de cuero modernas: buen aspecto con menos mantenimiento.",
    tacto: "Liso y uniforme; menos transpirable que el cuero.",
    durabilidad: "Media a alta, según la calidad del material.",
    mantenimiento: "Se limpia con paño húmedo, resiste manchas.",
    ideal: "Uso diario, familias y vehículos de trabajo."
  },
  Combinado: {
    intro: "Cuero en zonas de contacto y otro material en el resto.",
    tacto: "Cuero donde se toca más, sintético o tela en laterales.",
    durabilidad: "Buena: el desgaste se reparte mejor.",
    mantenimiento: "Moderado; cada material pide su cuidado.",
    ideal: "Quien quiere buen acabado cuidando el presupuesto."
  },
  "Telas / acabados": {
    intro: "Telas técnicas y acabados especiales como ante o microfibra.",
    tacto: "Textura marcada y menos fría en clima frío o cálido.",
    durabilidad: "Media; absorbe más suciedad que el cuero.",
    mantenimiento: "Aspirado frecuente y limpieza con productos específicos.",
    ideal: "Estilo deportivo o clásico y confort térmico."
  }
};

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const waLink = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;

/* ===== Datos de contacto y redes ===== */
$$("[data-cfg]").forEach(el => el.textContent = CONFIG[el.dataset.cfg]);
$$("[data-social]").forEach(el => el.href = CONFIG.social[el.dataset.social]);
$$("[data-wa]").forEach(el => { el.href = waLink("Hola Auto Sur, quiero cotizar un trabajo de tapicería."); el.target = "_blank"; el.rel = "noopener"; });

/* ===== Imágenes: si existe el archivo se muestra; si no, queda el placeholder ===== */
$$("[data-img]").forEach(el => {
  const img = new Image();
  img.onload = () => { el.style.backgroundImage = `url(${el.dataset.img})`; el.dataset.ok = el.dataset.img; };
  img.src = el.dataset.img;
});

/* ===== Menú móvil ===== */
const burger = $("#burger"), links = $("#links");
burger.onclick = () => { const o = links.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
links.addEventListener("click", e => { if (e.target.tagName === "A") { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

/* ===== Progreso de lectura ===== */
const bar = $("#progress");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
}, { passive: true });

/* ===== Sección activa en el menú ===== */
const secs = $$("main section[id]");
const navObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$(".links a:not(.btn)").forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
secs.forEach(s => navObs.observe(s));

/* ===== Aparición suave al hacer scroll ===== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
$$(".reveal").forEach(el => io.observe(el));

/* ===== Pestañas de materiales ===== */
const tabs = $("#tabs"), mat = $("#mat");
function showMat(name) {
  const m = MATERIALES[name];
  $$("button", tabs).forEach(b => { const on = b.textContent === name; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
  mat.innerHTML = `<p class="intro">${m.intro}</p>` +
    [["Tacto", m.tacto], ["Durabilidad estimada", m.durabilidad], ["Mantenimiento", m.mantenimiento], ["Ideal para", m.ideal]]
      .map(([k, v]) => `<div class="item"><small>${k}</small>${v}</div>`).join("");
}
Object.keys(MATERIALES).forEach(n => {
  const b = document.createElement("button");
  b.textContent = n; b.setAttribute("role", "tab"); b.onclick = () => showMat(n);
  tabs.appendChild(b);
});
showMat("Cuero");

/* ===== Filtros de galería ===== */
$("#filters").addEventListener("click", e => {
  const f = e.target.dataset.f; if (!f) return;
  $$("#filters button").forEach(b => b.classList.toggle("on", b === e.target));
  $$("#grid .g").forEach(g => g.classList.toggle("hide", f !== "todo" && g.dataset.cat !== f));
});

/* ===== Modal de vista previa ===== */
const modal = document.createElement("div");
modal.className = "modal"; modal.hidden = true;
modal.innerHTML = '<button aria-label="Cerrar">&times;</button><div class="view"><p></p></div>';
document.body.appendChild(modal);
$$("#grid .g").forEach(g => g.onclick = () => {
  const v = $(".view", modal);
  v.style.setProperty("--ph", g.dataset.ok ? `url(${g.dataset.ok})` : getComputedStyle(g).getPropertyValue("--ph"));
  $("p", v).textContent = $("figcaption", g).textContent;
  modal.hidden = false;
});
modal.onclick = e => { if (e.target === modal || e.target.tagName === "BUTTON") modal.hidden = true; };
addEventListener("keydown", e => { if (e.key === "Escape") modal.hidden = true; });

/* ===== Antes / Después ===== */
$("#baRange").oninput = e => {
  $("#baBefore").style.clipPath = `inset(0 ${100 - e.target.value}% 0 0)`;
  $("#baLine").style.left = e.target.value + "%";
};

/* ===== Cotizador: mensaje en vivo para WhatsApp ===== */
function buildQuote() {
  const v = $("#qv").value, s = $("#qs").value, m = $("#qm").value, n = $("#qn").value.trim();
  const msg = `Hola Auto Sur, quiero cotizar.\nVehículo: ${v}\nServicio: ${s}\nMaterial: ${m}` + (n ? `\nDetalle: ${n}` : "");
  $("#qp").textContent = msg;
  $("#qa").href = waLink(msg);
}
$$("#qf select, #qf textarea").forEach(el => el.addEventListener("input", buildQuote));
buildQuote();
