// shared/js/main.js
(function () {
  const cfg = window.SITE_CONFIG || {};
  const wa = document.querySelectorAll("[data-wa]");
  const msg = encodeURIComponent(cfg.whatsappMessage || "Hola! Quiero info.");
  const number = (cfg.whatsappNumber || "").replace(/\D/g, "");
  const waUrl = number
    ? `https://wa.me/${number}?text=${msg}`
    : `https://wa.me/?text=${msg}`;

  wa.forEach((el) => el.setAttribute("href", waUrl));

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const brand = document.querySelectorAll("[data-brand]");
  brand.forEach((el) => (el.textContent = cfg.brand || "Marca"));
})();
