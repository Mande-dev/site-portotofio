// ===== Navbar dynamique =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('bg-primary', 'text-primary-content', 'shadow-lg');
    navbar.classList.remove('bg-base-200');
  } else {
    navbar.classList.remove('bg-primary', 'text-primary-content', 'shadow-lg');
    navbar.classList.add('bg-base-200');
  }
});

// ===== Fade-in / slide des sections =====
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('opacity-100', 'translate-y-0');
      entry.target.classList.remove('opacity-0', 'translate-y-10');
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  section.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-700');
  observer.observe(section);
});

// ===== Animation des cartes avec délai =====
function animateCards(selector) {
  const cards = document.querySelectorAll(selector);
  cards.forEach((card, index) => {
    card.classList.add('opacity-0', 'translate-y-5', 'transition-all', 'duration-700');
    setTimeout(() => {
      card.classList.remove('opacity-0', 'translate-y-5');
      card.classList.add('opacity-100', 'translate-y-0');
    }, index * 150);
  });
}

window.addEventListener('load', () => {
  animateCards('#projects .card');
  animateCards('#skills .bg-base-100');
});

// ===== Scroll smooth + highlight pour tous les liens internes =====
const internalLinks = document.querySelectorAll('a[href^="#"]');
internalLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    targetSection.classList.add('highlight');
    setTimeout(() => targetSection.classList.remove('highlight'), 1000);
  });
});

// ===== Menu burger =====
const btn = document.getElementById('menu-btn');
if(btn){
  btn.addEventListener('click', () => {
    const menu = document.querySelector('.menu');
    menu.classList.toggle('hidden');
  });
}

// ===== Contact section animations + Formulaire =====
document.addEventListener('DOMContentLoaded', () => {
  // ===== Animation fade-in des cartes contact =====
  const contactCards = document.querySelectorAll('.contact-card');
  contactCards.forEach(card => {
    card.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-700');
  });

  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('opacity-100', 'translate-y-0');
        entry.target.classList.remove('opacity-0', 'translate-y-10');
      }
    });
  }, { threshold: 0.2 });

  contactCards.forEach(card => contactObserver.observe(card));

  // ===== Formulaire contact avec SweetAlert + Fetch =====
  const contactForm = document.getElementById("contactForm");

});
// save_message.js
// Récupère ou initialise le tableau des messages depuis localStorage
let messages = JSON.parse(localStorage.getItem("messages")) || [];

// Fonction pour "envoyer" le message
function saveMessage(formData) {
    return new Promise((resolve) => {
        const name = formData.get("name").trim();
        const email = formData.get("email").trim();
        const subject = formData.get("subject").trim();
        const message = formData.get("message").trim();
        const date = new Date().toLocaleString();

        const newEntry = { name, email, subject, message, date };

        // Ajouter le message au tableau
        messages.push(newEntry);
        localStorage.setItem("messages", JSON.stringify(messages));

        // Simuler la réponse JSON d'un serveur
        resolve({ status: "success" });
    });
}

  const dropdown = document.getElementById("mobileMenu");
  const toggleBtn = dropdown.querySelector("label");

  toggleBtn.addEventListener("click", () => {
    dropdown.classList.toggle("open");
  });