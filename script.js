// Menu mobile
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Mode clair / sombre
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const darkMode = document.body.classList.contains("dark");
  themeToggle.textContent = darkMode ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", darkMode ? "Activer le mode clair" : "Activer le mode sombre");
});

// Bouton retour en haut
const backToTop = document.getElementById("back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 350);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Animation des compétences quand la section devient visible
const skillsSection = document.getElementById("competences");
const skillObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".skill-fill").forEach((bar) => {
        bar.style.width = `${bar.dataset.level}%`;
      });
      observer.disconnect();
    }
  });
}, { threshold: 0.25 });
skillObserver.observe(skillsSection);

// Validation du formulaire côté client
const form = document.getElementById("contact-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  document.getElementById("name-error").textContent = name ? "" : "Veuillez saisir votre nom.";
  document.getElementById("email-error").textContent = emailPattern.test(email) ? "" : "Veuillez saisir une adresse email valide.";
  document.getElementById("message-error").textContent = message.length >= 10 ? "" : "Le message doit contenir au moins 10 caractères.";

  const isValid = name && emailPattern.test(email) && message.length >= 10;
  const feedback = document.getElementById("form-feedback");

  if (isValid) {
    feedback.textContent = "Formulaire validé ! (Démo : aucun email n'a été envoyé.)";
    form.reset();
  } else {
    feedback.textContent = "";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
