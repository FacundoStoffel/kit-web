window.MENU = {
  local: {
    nombre: "Café Aurora",
    horario: "Lun a Sáb 08:00 – 20:00",
    direccion: "Belgrano 120",
    moneda: "ARS",
    whatsapp: "5493757123456",
    mensajeWhatsApp: "Hola, quiero reservar o hacer un pedido. Consulta:"
  },
  nota: "Opciones sin TACC y leches vegetales disponibles.",
  secciones: [
    {
      nombre: "Cafetería",
      sub: "Especialidad",
      items: [
        { nombre: "Espresso", precio: 1900 },
        { nombre: "Americano", precio: 2200 },
        { nombre: "Latte", precio: 2600, tags: ["Más pedido"] },
        { nombre: "Capuccino", precio: 2800, descripcion: "Con cacao." }
      ]
    },
    {
      nombre: "Brunch",
      sub: "Hasta 13:00",
      items: [
        { nombre: "Tostadas con palta", precio: 6900, descripcion: "Con huevo poché (opcional)." },
        { nombre: "Bagel de salmón", precio: 8900, descripcion: "Queso crema y rúcula." },
        { nombre: "Yogur con granola", precio: 5200 }
      ]
    },
    {
      nombre: "Pastelería",
      sub: "Casera",
      items: [
        { nombre: "Medialunas (x2)", precio: 2400 },
        { nombre: "Budín limón", precio: 3900 },
        { nombre: "Brownie", precio: 4200, tags: ["Recomendada"] }
      ]
    },
    {
      nombre: "Bebidas frías",
      sub: "Refrescantes",
      items: [
        { nombre: "Limonada", precio: 3200 },
        { nombre: "Iced Latte", precio: 3600 },
        { nombre: "Té frío", precio: 2900 }
      ]
    }
  ]
};
