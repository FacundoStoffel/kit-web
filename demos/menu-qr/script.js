const $ = (sel) => document.querySelector(sel);

let DATA = null;
let activeCategory = "Todas";
let queryText = "";

function formatPrice(value, currency) {
  if (typeof value !== "number") return "";
  const nf = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: currency || "ARS",
    maximumFractionDigits: 0,
  });
  return nf.format(value);
}

function normalize(s) {
  return (s || "")
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function setStatus(text) {
  $("#status").textContent = text || "";
}

function buildWhatsAppLink(phone, message) {
  const clean = (phone || "").replace(/[^\d]/g, "");
  const base = `https://wa.me/${clean}`;
  const txt = encodeURIComponent(message || "");
  return txt ? `${base}?text=${txt}` : base;
}

function renderChips(categories) {
  const chips = $("#chips");
  chips.innerHTML = "";

  const all = ["Todas", ...categories.map((c) => c.nombre)];
  for (const name of all) {
    const btn = document.createElement("button");
    btn.className = "chip" + (name === activeCategory ? " active" : "");
    btn.type = "button";
    btn.textContent = name;

    btn.addEventListener("click", () => {
      activeCategory = name;
      renderChips(categories);
      renderMenu();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    chips.appendChild(btn);
  }
}

function itemMatches(item) {
  const q = normalize(queryText);
  if (!q) return true;

  const hay = normalize(
    `${item.nombre || ""} ${item.descripcion || ""} ${(item.tags || []).join(" ")}`
  );
  return hay.includes(q);
}

function renderMenu() {
  const menu = $("#menu");
  menu.innerHTML = "";

  const currency = DATA?.local?.moneda || "ARS";
  const categories = DATA?.categorias || [];

  let totalShown = 0;

  for (const cat of categories) {
    if (activeCategory !== "Todas" && cat.nombre !== activeCategory) continue;

    const items = (cat.items || []).filter(itemMatches);
    if (items.length === 0) continue;

    const section = document.createElement("section");
    section.className = "section";

    const title = document.createElement("h2");
    title.className = "sectionTitle";
    title.textContent = cat.nombre;
    section.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "grid";

    for (const item of items) {
      totalShown++;

      const card = document.createElement("article");
      card.className = "card";

      const row = document.createElement("div");
      row.className = "row";

      const name = document.createElement("h3");
      name.className = "itemName";
      name.textContent = item.nombre || "Producto";

      const price = document.createElement("div");
      price.className = "price";
      price.textContent = formatPrice(item.precio ?? 0, currency);

      row.appendChild(name);
      row.appendChild(price);
      card.appendChild(row);

      if (item.descripcion) {
        const desc = document.createElement("p");
        desc.className = "desc";
        desc.textContent = item.descripcion;
        card.appendChild(desc);
      }

      const badges = document.createElement("div");
      badges.className = "badges";

      if (Array.isArray(item.tags)) {
        for (const t of item.tags) {
          const b = document.createElement("span");
          b.className = "badge";
          b.textContent = t;
          badges.appendChild(b);
        }
      }

      if (item.stock === "out") {
        const b = document.createElement("span");
        b.className = "badge out";
        b.textContent = "Sin stock";
        badges.appendChild(b);
      }

      if (badges.childElementCount > 0) card.appendChild(badges);

      // Click -> arma WhatsApp con el producto
      card.addEventListener("click", () => {
        const phone = DATA?.local?.whatsapp;
        const baseMsg = DATA?.local?.mensajeWhatsApp || "Hola, quiero pedir:";
        const msg = `${baseMsg}\n- ${item.nombre} (${formatPrice(item.precio ?? 0, currency)})`;
        window.open(buildWhatsAppLink(phone, msg), "_blank", "noopener,noreferrer");
      });

      grid.appendChild(card);
    }

    section.appendChild(grid);
    menu.appendChild(section);
  }

  if (totalShown === 0) {
    setStatus("No hay resultados con ese filtro/búsqueda.");
  } else {
    setStatus(totalShown === 1 ? "Mostrando 1 producto." : `Mostrando ${totalShown} productos.`);
  }
}

async function init() {
  try {
    setStatus("Cargando menú...");
    const res = await fetch("./data.json", { cache: "no-store" });
    if (!res.ok) throw new Error("No se pudo cargar data.json");

    DATA = await res.json();

    // Header
    document.title = `Menú - ${DATA?.local?.nombre || "Local"}`;
    $("#localNombre").textContent = DATA?.local?.nombre || "Menú";
    $("#localHorario").textContent = DATA?.local?.horario ? `Horario: ${DATA.local.horario}` : "";
    $("#localDireccion").textContent = DATA?.local?.direccion ? `Dirección: ${DATA.local.direccion}` : "";

    // Chips + menú
    renderChips(DATA?.categorias || []);
    renderMenu();

    // Buscar
    $("#search").addEventListener("input", (e) => {
      queryText = e.target.value || "";
      renderMenu();
    });

    // Botón WhatsApp
    const phone = DATA?.local?.whatsapp;
    const baseMsg = DATA?.local?.mensajeWhatsApp || "Hola, quiero hacer un pedido.";
    $("#waBtn").addEventListener("click", () => {
      window.open(buildWhatsAppLink(phone, baseMsg), "_blank", "noopener,noreferrer");
    });

    // Si no hay whatsapp configurado, oculta botón
    if (!phone) $("#waBtn").style.display = "none";
  } catch (err) {
    console.error(err);
    setStatus("Error cargando el menú. Verificá que data.json exista y esté bien formado.");
  }
}

init();
