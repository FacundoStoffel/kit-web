window.MENU = {
  local: {
    nombre: "Bar Nébula",
    horario: "Mié a Dom 20:00 – 03:00",
    direccion: "Ruta 12 Km 5",
    moneda: "ARS",
    whatsapp: "5493757123456",
    mensajeWhatsApp: "Hola, quiero consultar por:"
  },
  nota: "Happy hour 20:00–22:00 (sujeto a disponibilidad).",
  secciones: [
    {
      nombre: "Tragos",
      sub: "Clásicos",
      items: [
        { nombre: "Gin Tonic", precio: 6200, tags: ["Más pedido"] },
        { nombre: "Fernet con cola", precio: 5200 },
        { nombre: "Mojito", precio: 6400 },
        { nombre: "Negroni", precio: 7000, descripcion: "Amargo y aromático." }
      ]
    },
    {
      nombre: "Cervezas",
      sub: "Pinta",
      items: [
        { nombre: "Golden", precio: 4800 },
        { nombre: "IPA", precio: 5200, tags: ["Recomendada"] },
        { nombre: "Stout", precio: 5400 }
      ]
    },
    {
      nombre: "Comidas",
      sub: "Para compartir",
      items: [
        { nombre: "Papas con cheddar y bacon", precio: 7800 },
        { nombre: "Nachos completos", precio: 8600, descripcion: "Guacamole, cheddar y salsa." },
        { nombre: "Picada Nébula", precio: 14500, tags: ["Promo"] }
      ]
    },
    {
      nombre: "Combos",
      sub: "Ideal grupos",
      items: [
        { nombre: "Combo 2 pintas + papas", precio: 13500, tags: ["Promo"] },
        { nombre: "Combo gin + nachos", precio: 18500, tags: ["Promo"] }
      ]
    }
  ]
};
