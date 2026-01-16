let MENU_DATA = null;

function formatPrice(v, currency = "ARS") {
  try {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(v);
  } catch {
    return `$${v}`;
  }
}

function matchesQuery(item, q) {
  if (!q) return true;
  const hay = `${item.name} ${item.desc || ""}`.toLowerCase();
  return hay.includes(q);
}

function renderAll() {
  const root = document.getElementById("menuAll");
  const q = (document.getElementById("search")?.value || "").trim().toLowerCase();
  root.innerHTML = "";

  const currency = MENU_DATA?.currency || "ARS";
  const categories = MENU_DATA?.categories || [];

  let any = false;

  categories.forEach((cat) => {
    const items = (cat.items || []).filter((it) => matchesQuery(it, q));
    if (!items.length) return;

    any = true;

    const section = document.createElement("div");
    section.className = "category";
    section.innerHTML = `<h2>${cat.name}</h2>`;

    items.forEach((it) => {
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `
        <div>
          <div class="name">${it.name}</div>
          ${it.desc ? `<div class="desc">${it.desc}</div>` : ""}
        </div>
        <div class="price">${formatPrice(it.price, currency)}</div>
      `;
      section.appendChild(row);
    });

    root.appendChild(section);
  });

  if (!any) {
    root.innerHTML = `<div class="card" style="padding:16px;"><strong>Sin resultados</strong><div class="muted">Probá con otro término.</div></div>`;
  }
}

async function init() {
  console.log("MENU-QR APP OK");

  // Importante: esta ruta funciona con Live Server si abrís /menu-qr/index.html
  const res = await fetch("data/menu.json", { cache: "no-store" });
  if (!res.ok) throw new Error(`No se pudo cargar el JSON: ${res.status}`);

  MENU_DATA = await res.json();
  renderAll();

  document.getElementById("search")?.addEventListener("input", renderAll);
}

init().catch((e) => {
  console.error(e);
  alert("No se pudo cargar el menú. Revisá la ruta data/menu.json y que uses Live Server.");
});
