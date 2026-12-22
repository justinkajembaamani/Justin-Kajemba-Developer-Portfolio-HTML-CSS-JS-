// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

// Language toggle EN / FR
const btnEN = document.getElementById("btnEN");
const btnFR = document.getElementById("btnFR");
let currentLang = "en";

const messages = {
  en: {
    required: "Please fill in all fields.",
    email: "Please enter a valid email address.",
    ok: "Thank you! Your message is ready to send.",
  },
  fr: {
    required: "Veuillez remplir tous les champs.",
    email: "Veuillez saisir une adresse e-mail valide.",
    ok: "Merci ! Votre message est prêt à être envoyé.",
  },
};

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-" + lang + "]").forEach((el) => {
    el.textContent = el.getAttribute("data-" + lang);
  });
  btnEN.classList.toggle("active", lang === "en");
  btnFR.classList.toggle("active", lang === "fr");
  btnEN.setAttribute("aria-pressed", String(lang === "en"));
  btnFR.setAttribute("aria-pressed", String(lang === "fr"));
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {
    /* storage unavailable: ignore */
  }
}

btnEN.addEventListener("click", () => setLanguage("en"));
btnFR.addEventListener("click", () => setLanguage("fr"));

try {
  const saved = localStorage.getItem("lang");
  if (saved === "fr") setLanguage("fr");
} catch (e) {
  /* ignore */
}

// Contact form validation
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [form.name, form.email, form.message];
  let valid = true;

  fields.forEach((field) => {
    const empty = field.value.trim() === "";
    field.classList.toggle("invalid", empty);
    if (empty) valid = false;
  });

  statusEl.className = "status";

  if (!valid) {
    statusEl.textContent = messages[currentLang].required;
    statusEl.classList.add("error");
    return;
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim());
  form.email.classList.toggle("invalid", !emailOk);
  if (!emailOk) {
    statusEl.textContent = messages[currentLang].email;
    statusEl.classList.add("error");
    return;
  }

  statusEl.textContent = messages[currentLang].ok;
  statusEl.classList.add("ok");
  form.reset();
});
