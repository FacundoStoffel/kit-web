window.MENU = {
  local: {
    nombre: "Helados Primavera",
    horario: "Todos los días 12:00 – 00:30",
    direccion: "Av. Libertad 88",
    moneda: "ARS",
    whatsapp: "5493757123456",
    mensajeWhatsApp: "Hola, quiero pedir:"
  },
  nota: "Sabores sujetos a disponibilidad diaria.",
  secciones: [
    {
      nombre: "Helados",
      sub: "Por peso",
      items: [
        { nombre: "1/4 kg", precio: 6800 },
        { nombre: "1/2 kg", precio: 11800, tags: ["Más pedido"] },
        { nombre: "1 kg", precio: 21500 }
      ]
    },
    {
      nombre: "Sabores destacados",
      sub: "Recomendados",
      items: [
        { nombre: "Dulce de leche granizado", precio: 0, descripcion: "Incluido en el peso.", tags: ["Top"] },
        { nombre: "Chocolate amargo", precio: 0, tags: ["Top"] },
        { nombre: "Frutilla a la crema", precio: 0 }
      ]
    },
    {
      nombre: "Postres",
      sub: "Para llevar",
      items: [
        { nombre: "Almendrado", precio: 6900 },
        { nombre: "Bombón suizo", precio: 3200 },
        { nombre: "Torta helada", precio: 15800, tags: ["Recomendada"] }
      ]
    },
    {
      nombre: "Bebidas",
      sub: "Frías",
      items: [
        { nombre: "Agua", precio: 1600 },
        { nombre: "Gaseosa 500ml", precio: 2200 }
      ]
    }
  ]
};
