import { mountLayout } from "../shared/layout.js";

const finder = document.getElementById("finder");
const searchInput = document.getElementById("fQ");
const categorySelect = document.getElementById("fCat");
const serviceSelect = document.getElementById("fService");
const cards = [...document.querySelectorAll(".profile")];
const countEl = document.getElementById("fCount");
const emptyEl = document.getElementById("fEmpty");

function applyInitialParams() {
  const params = new URLSearchParams(location.search);
  if (searchInput) searchInput.value = params.get("q") || "";
  if (serviceSelect) serviceSelect.value = params.get("service") || "";
}

function matchesFilter(card, query, category, service) {
  const text = card.dataset.text ?? "";
  const cardCategory = card.dataset.category ?? "";
  const servicesList = (card.dataset.services ?? "").split("|");

  const matchesText = !query || text.includes(query);
  const matchesCategory = !category || cardCategory === category;
  const matchesService = !service || servicesList.includes(service);

  return matchesText && matchesCategory && matchesService;
}

function runFilter() {
  const query = searchInput?.value.trim().toLowerCase() ?? "";
  const category = categorySelect?.value ?? "";
  const service = serviceSelect?.value ?? "";

  let shown = 0;

  cards.forEach((card) => {
    const isMatch = matchesFilter(card, query, category, service);
    card.hidden = !isMatch;
    if (isMatch) shown += 1;
  });

  if (countEl) {
    countEl.textContent = `Showing ${shown} of ${cards.length} doctors and professionals`;
  }
  if (emptyEl) {
    emptyEl.hidden = shown > 0;
  }
}

mountLayout("findADoctor");
applyInitialParams();

[searchInput, categorySelect, serviceSelect]
  .filter(Boolean)
  .forEach((el) => el.addEventListener("input", runFilter));

if (finder) {
  finder.addEventListener("submit", (e) => {
    e.preventDefault();
    runFilter();
  });
  finder.addEventListener("reset", () => setTimeout(runFilter));
}

runFilter();