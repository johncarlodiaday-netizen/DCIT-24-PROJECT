import { mountLayout } from "./shared/layout.js";
import { services, checkups } from "./shared/siteData.js";


if (localStorage.getItem('status')=== null) {
    localStorage.setItem('status',0);
}
const DEFAULT_TIME = "8:00 AM";

const $ = (id) => document.getElementById(id);

function renderCard({ title, text, href, label, accent = "" }) {
  const accentStyle = accent ? ` style="--accent:${accent}"` : "";
  return `
    <article class="card"${accentStyle}>
      <h3>${title}</h3>
      <p>${text}</p>
      <a class="btn btnSmall" href="${href}">${label}</a>
    </article>
  `.trim();
}

function getNextBookingDate() {
  const date = new Date();
  do {
    date.setDate(date.getDate() + 1);
  } while (date.getDay() === 0); // Skip Sunday
  return date;
}

function initCards() {
  const serviceGrid = $("serviceGrid");
  const checkupGrid = $("checkupGrid");

  if (serviceGrid) {
    serviceGrid.innerHTML = services
      .map((s) =>
        renderCard({
          title: s.name,
          text: s.blurb,
          href: s.href,
          label: "Overview",
          accent: s.accent,
        })
      )
      .join("");
  }

  if (checkupGrid) {
    checkupGrid.innerHTML = checkups.map((c) => renderCard(c)).join("");
  }
}

function initQuickBook() {
  const form = $("quickBook");
  const select = $("quickService");
  const slotEl = $("quickSlot");
  const goLink = $("quickGo");

  if (!form || !select || !slotEl || !goLink) return;

  select.innerHTML = services
    .map((s) => `<option value="${s.name}">${s.name}</option>`)
    .join("");

  function updateQuickBook() {
    const day = getNextBookingDate();
    const formattedDate = day.toLocaleDateString("en-PH", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });

    slotEl.textContent = `Earliest booking date: ${formattedDate}, ${DEFAULT_TIME}`;

    const params = new URLSearchParams({
      type: form.quickType?.value ?? "",
      service: select.value,
      date: day.toLocaleDateString("en-CA"),
      time: DEFAULT_TIME,
    });

    goLink.href = `Appointment/appointment.html?${params.toString()}`;
  }

  form.addEventListener("input", updateQuickBook);
  updateQuickBook();
}

mountLayout("index");
initCards();
initQuickBook();