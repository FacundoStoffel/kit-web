window.MENU = {
  local: {
    nombre: "Pizzería Don Pepe",
    horario: "Mar a Dom 19:30 – 01:30",
    direccion: "San Martín 540",
    moneda: "ARS",
    whatsapp: "5493757123456",
    mensajeWhatsApp: "Hola, quiero hacer un pedido. Te consulto por:"
  },
  nota: "Mozzarella y toppings sujetos a disponibilidad.",
  secciones: [
    {
      nombre: "Pizzas",
      sub: "Masa a la piedra",
      items: [
        { nombre: "Muzzarella", precio: 8500, descripcion: "Salsa, muzza y aceitunas." },
        { nombre: "Napolitana", precio: 9800, descripcion: "Tomate, ajo y orégano." },
        { nombre: "Fugazzeta", precio: 10500, descripcion: "Cebolla y muzza.", tags: ["Recomendada"] },
        { nombre: "Calabresa", precio: 11200, descripcion: "Calabresa y muzza." }
      ]
    },
    {
      nombre: "Empanadas",
      sub: "Docena / media docena",
      items: [
        { nombre: "Carne cortada a cuchillo", precio: 1300, descripcion: "Jugosa, con especias." },
        { nombre: "Jamón y queso", precio: 1250 },
        { nombre: "Pollo", precio: 1250 },
        { nombre: "Caprese", precio: 1350, tags: ["Nueva"] }
      ]
    },
    {
      nombre: "Parrilla",
      sub: "Porción",
      items: [
        { nombre: "Chorizo", precio: 3200 },
        { nombre: "Morcilla", precio: 3000 },
        { nombre: "Vacío", precio: 8900, descripcion: "A punto." },
        { nombre: "Asado", precio: 9200 }
      ]
    },
    {
      nombre: "Bebidas",
      sub: "Frías",
      items: [
        { nombre: "Gaseosa 500ml", precio: 2200 },
        { nombre: "Cerveza lata", precio: 2800 },
        { nombre: "Agua", precio: 1600 }
      ]
    }
  ]
};
