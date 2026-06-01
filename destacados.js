const cafesDestacados = [
  {
    id: "cafe-1",
    nombre: "Espresso Italiano",
    origen: "Santos, Brasil",
    descripcion:
      "Café corto e intenso de aroma penetrante, extraído bajo la temperatura y presión perfectas para una crema avellana perfecta.",
    precio: "$2.200",
    icono: "☕",
    intensidad: "Fuerte",
  },
  {
    id: "cafe-2",
    nombre: "Cappuccino Supremo",
    origen: "Medellín, Colombia",
    descripcion:
      "Café espresso combinado en partes iguales con leche caliente y una generosa y aterciopelada capa de espuma de leche, decorada con cacao.",
    precio: "$3.100",
    icono: "🥛",
    intensidad: "Media",
  },
  {
    id: "cafe-3",
    nombre: "Flat White Doble",
    origen: "Sidamo, Etiopía",
    descripcion:
      "Doble shot de ristretto con una fina capa de leche micro-emulsionada, ofreciendo un sabor sedoso pero con la intensidad justa.",
    precio: "$3.300",
    icono: "🍁",
    intensidad: "Fuerte",
  },
  {
    id: "cafe-4",
    nombre: "Iced Coffee Caramelo",
    origen: "Blend Especial",
    descripcion:
      "Nuestra refrescante especialidad fría: café cold brew mezclado con leche fría, hielo, salsa artesanal de caramelo y un toque de crema.",
    precio: "$3.600",
    icono: "🧋",
    intensidad: "Suave",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  renderFeaturedCards();
});

function renderFeaturedCards() {
  const container = document.getElementById("featured-cards-container");
  container.innerHTML = "";

  cafesDestacados.forEach((cafe) => {
    const card = document.createElement("div");
    card.className = "card card--selectable";
    card.id = cafe.id;

    card.innerHTML = `
      <div class="card__icon">${cafe.icono}</div>
      <h3 class="card__title">${cafe.nombre}</h3>
      <p style="font-size: 12px; color: var(--accent); font-weight: 600; margin-bottom: 8px;">Origen: ${cafe.origen}</p>
      <p class="card__description">${cafe.description || cafe.descripcion}</p>
      <div class="card__meta">
        <span class="card__price">${cafe.precio}</span>
        <span class="card__category" style="background-color: var(--accent-light); color: var(--accent)">${cafe.intensidad}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      card.classList.toggle("card--selected");

      updateSelectedCounter();
    });

    container.appendChild(card);
  });
}

function updateSelectedCounter() {
  const allCards = document.querySelectorAll(".card--selectable");
  const counterElement = document.getElementById("selected-count");

  let selectedCount = 0;

  allCards.forEach((card) => {
    if (card.classList.contains("card--selected")) {
      selectedCount++;
    }
  });

  counterElement.textContent = selectedCount;

  if (selectedCount > 0) {
    counterElement.style.color = "var(--accent)";
    counterElement.style.transform = "scale(1.2)";
    counterElement.style.transition = "transform 0.2s ease";
  } else {
    counterElement.style.color = "var(--text-secondary)";
    counterElement.style.transform = "scale(1)";
  }
}
