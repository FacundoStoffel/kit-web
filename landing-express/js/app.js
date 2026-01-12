// landing-express/js/app.js
document.getElementById("contactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const cfg = window.SITE_CONFIG || {};
  const number = (cfg.whatsappNumber || "").replace(/\D/g, "");
  const form = e.currentTarget;
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const message = form.message.value.trim();

  const text = encodeURIComponent(
    `Hola! Soy ${name}. Mi WhatsApp es ${phone}. Necesito: ${message}`
  );

  const url = number
    ? `https://wa.me/${number}?text=${text}`
    : `https://wa.me/?text=${text}`;

  window.open(url, "_blank");
});
