window.MENU = {
  local: {
    nombre: "Restó del Centro",
    horario: "Lun a Dom 11:30 – 15:00 / 19:30 – 00:00",
    direccion: "Centro, esquina principal",
    moneda: "ARS",
    whatsapp: "5493757123456",
    mensajeWhatsApp: "Hola, te consulto por:"
  },
  nota: "Consultar menú ejecutivo del día.",
  secciones: [
    {
      nombre: "Entradas",
      sub: "Para arrancar",
      items: [
        { nombre: "Provoleta", precio: 6500, tags: ["Recomendada"] },
        { nombre: "Empanadas (x2)", precio: 2900 },
        { nombre: "Ensalada mixta", precio: 4200 }
      ]
    },
    {
      nombre: "Platos principales",
      sub: "Clásicos",
      items: [
        { nombre: "Milanesa con papas", precio: 9800 },
        { nombre: "Bife con ensalada", precio: 12500 },
        { nombre: "Pasta del día", precio: 8900, descripcion: "Consultar variedades." }
      ]
    },
    {
      nombre: "Sandwiches",
      sub: "Rápidos",
      items: [
        { nombre: "Lomito completo", precio: 10900, tags: ["Más pedido"] },
        { nombre: "Hamburguesa completa", precio: 9200 }
      ]
    },
    {
      nombre: "Postres",
      sub: "Caseros",
      items: [
        { nombre: "Flan mixto", precio: 3600 },
        { nombre: "Budín de pan", precio: 3400 }
      ]
    }
  ]
};
