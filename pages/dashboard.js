import { mountLayout } from "../shared/layout.js";

// The backend fills this list.
// Row shape: 
// { patient, service, type, doctor, date: "2026-12-07", status: "Confirmed" | "Pending" | "Cancelled" }
const appointments = [];

const form = document.querySelector(".toolbar");
const body = document.querySelector(".table tbody");
const [todayEl, pendingEl, patientsEl] = document.querySelectorAll(".cardNumber");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

function getFilteredAndSortedAppointments() {
  if (!form) return [...appointments];

  const { q, status, sort } = form.elements;
  const query = q?.value.trim().toLowerCase() ?? "";
  const statusFilter = status?.value ?? "";
  const sortOrder = sort?.value ?? "dateAsc";

  return appointments
    .filter((item) => {
      const matchesQuery = item.patient.toLowerCase().includes(query);
      const matchesStatus = !statusFilter || item.status === statusFilter;
      return matchesQuery && matchesStatus;
    })
    .sort((a, b) => {
      if (sortOrder === "nameAsc") {
        return a.patient.localeCompare(b.patient);
      }
      const direction = sortOrder === "dateDesc" ? -1 : 1;
      return a.date.localeCompare(b.date) * direction;
    });
}

function renderRows(rows) {
  if (!body) return;

  if (!rows.length) {
    const emptyMessage = appointments.length
      ? "No matching appointments"
      : "Not filled out yet";
    body.innerHTML = `<tr><td colspan="7" class="tableEmpty">${emptyMessage}</td></tr>`;
    return;
  }

  body.innerHTML = rows
    .map(
      (a) => `
        <tr>
          <td>${escapeHtml(a.patient)}</td>
          <td>${escapeHtml(a.service)}</td>
          <td>${escapeHtml(a.type)}</td>
          <td>${escapeHtml(a.doctor)}</td>
          <td>${escapeHtml(a.date)}</td>
          <td><span class="badge badge${escapeHtml(a.status)}">${escapeHtml(a.status)}</span></td>
          <td><a class="btn btnSmall" href="#">View</a></td>
        </tr>
      `.trim()
    )
    .join("");
}

function renderStats() {
  const todayIso = new Date().toLocaleDateString("en-CA");

  if (todayEl) {
    todayEl.textContent = appointments.filter((a) => a.date === todayIso).length;
  }
  if (pendingEl) {
    pendingEl.textContent = appointments.filter((a) => a.status === "Pending").length;
  }
  if (patientsEl) {
    patientsEl.textContent = new Set(appointments.map((a) => a.patient)).size;
  }
}

function render() {
  renderRows(getFilteredAndSortedAppointments());
  renderStats();
}

mountLayout("dashboard");

if (form) {
  form.addEventListener("input", render);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    render();
  });
}

render();