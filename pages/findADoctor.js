// Find a Doctor: search box, category tsaka service filter para sa mga profile cards.
// Ang info ng bawat doctor ay nasa findADoctor.html (data-category, data-services, data-text).
import { mountLayout } from "../shared/layout.js";

mountLayout("findADoctor");

const finder = document.getElementById("finder");
const keywordInput = document.getElementById("fQ");
const categorySelect = document.getElementById("fCat");
const serviceSelect = document.getElementById("fService");
const countEl = document.getElementById("fCount");
const emptyNotice = document.getElementById("fEmpty");
const profiles = [...document.querySelectorAll(".profile")];

// "Dr. Sample One, MD" and "dr sample one md" should match each other.
const normalize = (text) =>
  text.toLowerCase().replace(/[.,]/g, " ").replace(/\s+/g, " ").trim();

const searchable = new Map(
  profiles.map((p) => [p, normalize(p.dataset.text || p.textContent)])
);

function hasOption(select, value) {
  return [...select.options].some((o) => o.value === value);
}

function applyFilters() {
  const words = normalize(keywordInput.value).split(" ").filter(Boolean);
  const category = categorySelect.value;
  const service = serviceSelect.value;

  let shown = 0;
  profiles.forEach((profile) => {
    const text = searchable.get(profile);
    const matches =
      words.every((word) => text.includes(word)) &&
      (!category || profile.dataset.category === category) &&
      (!service || (profile.dataset.services || "").split("|").includes(service));

    profile.hidden = !matches;
    if (matches) shown += 1;
  });

  emptyNotice.hidden = shown > 0;
  countEl.textContent =
    shown > 0
      ? `Showing ${shown} of ${profiles.length} doctors and professionals.`
      : "";
}

// Links from other pages: findADoctor.html?q=Dr.%20Sample%20One%2C%20MD (search bar, Our Team) tsaka ?service=CT%20Scan
function initFromLink() {
  const params = new URLSearchParams(location.search);
  keywordInput.value = params.get("q") || "";

  const service = params.get("service");
  if (service && hasOption(serviceSelect, service)) serviceSelect.value = service;

  const category = params.get("category");
  if (category && hasOption(categorySelect, category)) categorySelect.value = category;
}

if (finder && keywordInput && categorySelect && serviceSelect && countEl && emptyNotice) {
  initFromLink();

  finder.addEventListener("submit", (e) => {
    e.preventDefault();
    applyFilters();
  });
  finder.addEventListener("input", applyFilters);
  finder.addEventListener("change", applyFilters);
  // The reset button clears the fields after this event, so wait one tick.
  finder.addEventListener("reset", () => setTimeout(applyFilters, 0));

  applyFilters();
}
