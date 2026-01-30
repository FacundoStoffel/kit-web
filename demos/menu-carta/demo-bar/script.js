(() => {
  const MENU = window.MENU;

  const $ = (s) => document.querySelector(s);
  const cols = $("#cols");

  const norm = (s) => (s||"")
    .toString().toLowerCase()
    .normalize("NFD").replace(/\p{Diacritic}/gu,"");

  function money(n){
    const cur = MENU?.local?.moneda || "ARS";
    try{
      return new Intl.NumberFormat("es-AR", { style:"currency", currency:cur, maximumFractionDigits:0 }).format(n||0);
    }catch{
      return `$ ${n||0}`;
    }
  }

  function buildWA(msg){
    const phone = (MENU?.local?.whatsapp || "").replace(/[^\d]/g,"");
    if(!phone) return null;
    const text = encodeURIComponent(msg || "");
    return text ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/${phone}`;
  }

  function setStatus(shown){
    $("#status").textContent = shown
      ? (shown === 1 ? "Mostrando 1 resultado." : `Mostrando ${shown} resultados.`)
      : "Sin resultados con esa búsqueda.";
  }

  function render(query=""){
    cols.innerHTML = "";
    const q = norm(query);

    let shown = 0;

    for(const sec of (MENU.secciones || [])){
      const items = (sec.items||[]).filter(it=>{
        if(!q) return true;
        const hay = norm(`${it.nombre||""} ${it.descripcion||""} ${(it.tags||[]).join(" ")}`);
        return hay.includes(q);
      });

      if(items.length === 0) continue;

      const box = document.createElement("section");
      box.className = "section";

      const h = document.createElement("div");
      h.className = "sectionTitle";
      h.innerHTML = `<span>${sec.nombre}</span><span class="sectionSub">${sec.sub || ""}</span>`;
      box.appendChild(h);

      for(const it of items){
        shown++;
        const item = document.createElement("div");
        item.className = "item";

        const row = document.createElement("div");
        row.className = "row";

        const name = document.createElement("div");
        name.className = "name";
        name.textContent = it.nombre || "Producto";

        const dots = document.createElement("div");
        dots.className = "dots";

        const price = document.createElement("div");
        price.className = "price";
        price.textContent = money(it.precio);

        row.appendChild(name);
        row.appendChild(dots);
        row.appendChild(price);
        item.appendChild(row);

        if(it.descripcion){
          const d = document.createElement("div");
          d.className = "desc";
          d.textContent = it.descripcion;
          item.appendChild(d);
        }

        const tags = document.createElement("div");
        tags.className = "tags";

        if(Array.isArray(it.tags)){
          for(const t of it.tags){
            const tag = document.createElement("span");
            tag.className = "tag";
            tag.textContent = t;
            tags.appendChild(tag);
          }
        }

        if(it.stock === "out"){
          const tag = document.createElement("span");
          tag.className = "tag out";
          tag.textContent = "Sin stock";
          tags.appendChild(tag);
        }

        if(tags.childElementCount > 0) item.appendChild(tags);

        item.style.cursor = MENU.local.whatsapp ? "pointer" : "default";
        item.addEventListener("click", ()=>{
          if(!MENU.local.whatsapp) return;
          const base = MENU.local.mensajeWhatsApp || "Hola, quiero pedir:";
          const msg = `${base}\n- ${it.nombre} (${money(it.precio)})`;
          const link = buildWA(msg);
          if(link) window.open(link, "_blank", "noopener,noreferrer");
        });

        box.appendChild(item);
      }

      cols.appendChild(box);
    }

    setStatus(shown);
  }

  function setTheme(themeName){
    const allowed = new Set(["minimal","rustico","nocturno","heladeria"]);
    const t = allowed.has(themeName) ? themeName : "minimal";
    const link = $("#themeLink");
    link.setAttribute("href", `./themes/${t}.css`);
    $("#themeSelect").value = t;

    const url = new URL(window.location.href);
    url.searchParams.set("tema", t);
    window.history.replaceState({}, "", url.toString());
  }

  function initTheme(){
    const url = new URL(window.location.href);
    const t = url.searchParams.get("tema") || "minimal";
    setTheme(t);
  }

  // Init header
  document.title = `Carta - ${MENU.local.nombre || "Local"}`;
  $("#title").textContent = MENU.local.nombre || "Carta";
  $("#hours").textContent = MENU.local.horario ? `Horario: ${MENU.local.horario}` : "";
  $("#addr").textContent = MENU.local.direccion ? `Dirección: ${MENU.local.direccion}` : "";
  $("#note").textContent = MENU.nota || "";
  $("#currency").textContent = MENU.local.moneda ? `Moneda: ${MENU.local.moneda}` : "";

  // WA button
  const waBtn = $("#waBtn");
  if(!MENU.local.whatsapp){
    waBtn.style.display = "none";
  } else {
    waBtn.addEventListener("click", ()=>{
      const base = MENU.local.mensajeWhatsApp || "Hola, quiero hacer un pedido.";
      const link = buildWA(base);
      if(link) window.open(link, "_blank", "noopener,noreferrer");
    });
  }

  // Search & reset
  $("#q").addEventListener("input", (e)=> render(e.target.value || ""));
  $("#reset").addEventListener("click", ()=>{
    $("#q").value = "";
    render("");
  });

  // Theme selector
  $("#themeSelect").addEventListener("change", (e)=> setTheme(e.target.value));

  initTheme();
  render("");
})();
