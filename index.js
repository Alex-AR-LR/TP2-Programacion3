const meriendas = [
  {
    id: 1,
    nombre: "Café Latte & Croissant",
    descripcion:
      "Café espresso doble con leche emulsionada, acompañado de una medialuna de manteca artesanal horneada en el día.",
    precio: "$3.500",
    icono: "🥐",
    categoria: "Dulce",
  },
  {
    id: 2,
    nombre: "Tostón de Palta & Huevo",
    descripcion:
      "Rebanada de pan de masa madre tostado, palta fresca pisada, huevo poché y semillas de sésamo.",
    precio: "$4.200",
    icono: "🥑",
    categoria: "Salado",
  },
  {
    id: 3,
    nombre: "Cheesecake de Frutos Rojos",
    descripcion:
      "Porción de tarta de queso horneada, con base crujiente de galletas y salsa tibia artesanal de frutos del bosque.",
    precio: "$3.800",
    icono: "🍰",
    categoria: "Dulce",
  },
  {
    id: 4,
    nombre: "Mundial de Alfajor de Pistacho",
    descripcion:
      "Alfajor premium relleno de crema de pistacho puro con cobertura de chocolate blanco semi-amargo y trocitos crocantes.",
    precio: "$2.900",
    icono: "🍪",
    categoria: "Dulce",
  },
  {
    id: 5,
    nombre: "Sándwich Caprese Premium",
    descripcion:
      "Pan ciabatta calentito con tomates secos hidratados, queso mozzarella fundido, rúcula fresca y pesto de albahaca.",
    precio: "$4.500",
    icono: "🥪",
    categoria: "Salado",
  },
  {
    id: 6,
    nombre: "Yogur Bowl Saludable",
    descripcion:
      "Yogur natural cremoso, granola horneada con miel, rodajas de banana fresca, arándanos y un toque de coco rallado.",
    precio: "$3.400",
    icono: "🥣",
    categoria: "Dulce",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  renderSnacksList();
  setupCounterEvent();
});

function renderSnacksList() {
  const container = document.getElementById("snacks-container");

  container.innerHTML = "";

  meriendas.forEach((merienda) => {
    const card = document.createElement("div");
    card.className = "card";

    const categoryClass = merienda.categoria.toLowerCase();

    card.innerHTML = `
      <div class="card__icon">${merienda.icono}</div>
      <h3 class="card__title">${merienda.nombre}</h3>
      <p class="card__description">${merienda.descripcion}</p>
      <div class="card__meta">
        <span class="card__price">${merienda.precio}</span>
        <span class="card__category card__category--${categoryClass}">${merienda.categoria}</span>
      </div>
    `;

    container.appendChild(card);
  });
}

function setupCounterEvent() {
  const btnCount = document.getElementById("btn-count-snacks");
  const countResult = document.getElementById("snacks-count-result");

  btnCount.addEventListener("click", () => {
    const totalSnacks = meriendas.length;

    countResult.innerHTML = `¡Ofrecemos un total de <strong>${totalSnacks}</strong> delicias artesanales hoy!`;
    countResult.style.display = "block";

    countResult.style.animation = "fadeInUp 0.3s ease-out";

    btnCount.textContent = "✓ Variedades Consultadas";
    btnCount.style.backgroundColor = "var(--text-secondary)";
    btnCount.disabled = true;
    btnCount.style.cursor = "default";
  });
}
