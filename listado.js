const deliciasCarta = [
  {
    nombre: "Cheesecake de Frutos Rojos",
    descripcion:
      "Exquisita porción de tarta de queso con un culis casero de frambuesas y arándanos frescos.",
    precio: "$3.800",
    categoria: "Dulce",
    icono: "🍰",
  },
  {
    nombre: "Tostón de Palta & Huevo",
    descripcion:
      "Pan integral de masa madre tostado, puré de palta sazonado y huevo de granja a punto poché.",
    precio: "$4.200",
    categoria: "Salado",
    icono: "🥑",
  },
  {
    nombre: "Croissant de Almendras",
    descripcion:
      "Factura hojaldrada artesanal rellena y cubierta con crema de almendras tostadas y azúcar impalpable.",
    precio: "$2.900",
    categoria: "Dulce",
    icono: "🥐",
  },
  {
    nombre: "Sándwich Serrano Gourmet",
    descripcion:
      "Pan baguette crocante con finas láminas de jamón serrano, queso gruyere, tomates secos y aceite de oliva.",
    precio: "$4.900",
    categoria: "Salado",
    icono: "🥖",
  },
  {
    nombre: "Tarta de Manzana Tibia",
    descripcion:
      "Pastel clásico de manzanas caramelizadas con canela, servido templado con una lluvia de nueces picadas.",
    precio: "$3.300",
    categoria: "Dulce",
    icono: "🍎",
  },
  {
    nombre: "Bagel de Salmón Ahumado",
    descripcion:
      "Pan bagel con semillas, abundante queso crema con ciboulette, salmón ahumado premium y rodajas de pepino.",
    precio: "$5.200",
    categoria: "Salado",
    icono: "🥯",
  },
  {
    nombre: "Mundial de Alfajor de Pistacho",
    descripcion:
      "Alfajor de masa tierna relleno de ganache cremosa de pistachos genuinos y baño de chocolate blanco.",
    precio: "$2.900",
    categoria: "Dulce",
    icono: "🍪",
  },
  {
    nombre: "Chipás Calentitos (Porción)",
    descripcion:
      "Cesta de 5 panecillos tradicionales de queso horneados al momento con una mezcla especial de quesos criollos.",
    precio: "$2.400",
    categoria: "Salado",
    icono: "🧀",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  renderFilteredList(deliciasCarta);

  setupFilterEvents();
});

function renderFilteredList(itemsList) {
  const container = document.getElementById("filtered-items-container");
  container.innerHTML = "";

  if (itemsList.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-secondary);">
        <p style="font-size: 18px; font-weight: 500;">No se encontraron opciones para esta categoría en este momento.</p>
      </div>
    `;
    return;
  }

  itemsList.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";

    const categoryClass = item.categoria.toLowerCase();

    card.innerHTML = `
      <div class="card__icon">${item.icono}</div>
      <h3 class="card__title">${item.nombre}</h3>
      <p class="card__description">${item.descripcion}</p>
      <div class="card__meta">
        <span class="card__price">${item.precio}</span>
        <span class="card__category card__category--${categoryClass}">${item.categoria}</span>
      </div>
    `;

    container.appendChild(card);
  });
}

function setupFilterEvents() {
  const btnAll = document.getElementById("btn-filter-all");
  const btnSweet = document.getElementById("btn-filter-sweet");
  const btnSavory = document.getElementById("btn-filter-savory");

  const buttons = [btnAll, btnSweet, btnSavory];

  const setButtonActive = (activeBtn) => {
    buttons.forEach((btn) => btn.classList.remove("btn--filter--active"));
    activeBtn.classList.add("btn--filter--active");
  };

  btnAll.addEventListener("click", () => {
    setButtonActive(btnAll);

    renderFilteredList(deliciasCarta);
  });

  btnSweet.addEventListener("click", () => {
    setButtonActive(btnSweet);

    const dulces = deliciasCarta.filter((item) => item.categoria === "Dulce");
    renderFilteredList(dulces);
  });

  btnSavory.addEventListener("click", () => {
    setButtonActive(btnSavory);

    const salados = deliciasCarta.filter((item) => item.categoria === "Salado");
    renderFilteredList(salados);
  });
}
