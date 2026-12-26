// Configure o número no formato internacional: 55 + DDD + número, somente dígitos.
const WHATSAPP_NUMBER = "55DDDNÚMERO";
const WHATSAPP_MESSAGE = "Olá, Nythia! Gostaria de saber mais sobre as consultas nutricionais.";

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  if (/^55\d{10,11}$/.test(WHATSAPP_NUMBER)) {
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("O WhatsApp ainda não foi configurado. Atualize WHATSAPP_NUMBER em assets/js/main.js.");
    });
  }
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
