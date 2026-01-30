// Editá este archivo por cliente. No toques el HTML/CSS base.
window.MENU = {
  local: {
    nombre: "Hamburguesería El Buen Sabor",
    horario: "Lunes a Domingo 19:00 – 01:00",
    direccion: "Av. San Martín 123",
    moneda: "ARS",
    whatsapp: "5493757123456",
    mensajeWhatsApp: "Hola, quiero hacer un pedido. Te consulto por:"
  },
  nota: "Precios sujetos a cambios. Consultar por opciones sin TACC.",
  secciones: [
    {
      nombre: "Hamburguesas",
      sub: "Con papas / opcional doble",
      items: [
        { nombre: "Clásica", precio: 4500, descripcion: "Carne, lechuga, tomate y queso." },
        { nombre: "Completa", precio: 6200, descripcion: "Doble carne, cheddar, bacon y huevo.", tags:["Recomendada"] }
      ]
    },
    {
      nombre: "Milanesas",
      sub: "Al plato o en sándwich",
      items: [
        { nombre: "Mila napolitana", precio: 7300, descripcion: "Jamón, queso y tomate." },
        { nombre: "Mila a caballo", precio: 7600, descripcion: "Dos huevos arriba." }
      ]
    },
    {
      nombre: "Bebidas",
      sub: "Frías",
      items: [
        { nombre: "Gaseosa 500ml", precio: 1800 },
        { nombre: "Agua 500ml", precio: 1200, stock:"out" }
      ]
    },
    {
      nombre: "Postres",
      sub: "Caseros",
      items: [
        { nombre: "Flan mixto", precio: 2800, descripcion: "Dulce de leche y crema." },
        { nombre: "Helado 2 bochas", precio: 2600 }
      ]
    }
  ]
};
