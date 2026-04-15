/* global cardsData */

const cardsGrid = document.getElementById("cards-grid");
const panel = document.getElementById("card-panel");
const overlay = document.getElementById("overlay");
const closePanelBtn = document.getElementById("close-panel");
const panelNumber = document.getElementById("panel-number");
const panelTitle = document.getElementById("panel-title");
const panelSens = document.getElementById("panel-sens");
const panelMessage = document.getElementById("panel-message");
const panelKeyword = document.getElementById("panel-keyword");

let lastFocusedButton = null;

function toRoman(number) {
  const romanMap = [
    { value: 50, symbol: "L" },
    { value: 40, symbol: "XL" },
    { value: 10, symbol: "X" },
    { value: 9, symbol: "IX" },
    { value: 5, symbol: "V" },
    { value: 4, symbol: "IV" },
    { value: 1, symbol: "I" }
  ];

  let result = "";
  let remaining = number;

  romanMap.forEach((entry) => {
    while (remaining >= entry.value) {
      result += entry.symbol;
      remaining -= entry.value;
    }
  });

  return result;
}

function buildCardButton(card) {
  const romanNumber = toRoman(card.numero);
  const button = document.createElement("button");
  button.type = "button";
  button.className = "card-btn";
  button.setAttribute("aria-label", `Carte ${romanNumber} ${card.titre}`);
  button.dataset.cardNumber = card.numero;
  button.innerHTML = `
    <span class="card-number">${romanNumber}</span>
    <span class="card-title">${card.titre}</span>
  `;

  button.addEventListener("click", () => {
    lastFocusedButton = button;
    openPanel(card);
  });

  return button;
}

function openPanel(card) {
  panelNumber.textContent = `Carte ${toRoman(card.numero)}`;
  panelTitle.textContent = card.titre;
  panelSens.textContent = card.sensGeneral;
  panelMessage.textContent = card.message;
  panelKeyword.textContent = card.motCle;

  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  overlay.classList.add("visible");
  overlay.setAttribute("aria-hidden", "false");
  closePanelBtn.focus();
}

function closePanel() {
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
  overlay.classList.remove("visible");
  overlay.setAttribute("aria-hidden", "true");

  if (lastFocusedButton) {
    lastFocusedButton.focus();
  }
}

function initGrid() {
  const fragment = document.createDocumentFragment();

  cardsData.forEach((card) => {
    fragment.appendChild(buildCardButton(card));
  });

  cardsGrid.appendChild(fragment);
}

closePanelBtn.addEventListener("click", closePanel);
overlay.addEventListener("click", closePanel);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && panel.classList.contains("open")) {
    closePanel();
  }
});

initGrid();
