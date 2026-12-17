// Dashboard: counts, search, filter at sort ng appointments table.
//   1. Fill the `appointments` list below (client-side lang, para sa demo).
//   2. Render the <tr> rows from PHP. If the table already has real rows, this file leaves them
//      as they are and only does the counts, search, filter and sort on them.
//      Row cells in order: Patient, Service, Type, Doctor, Date, Status, Actions.
//      The Date cell can be plain text ("Dec 7, 2026") or the <tr> can have data-date="2026-12-07".
import { mountLayout } from "../shared/layout.js";
import dashboardFetcher from "./dashboardFetcherAndPhp/dashboardFetcher.js";

mountLayout("dashboard");

// SAMPLE DATA: palitan or burahin kapag may totoong data na. date = "YYYY-MM-DD".
const daysFromToday = (n) => {
  const day = new Date();
  day.setDate(day.getDate() + n);
  return day.toLocaleDateString("en-CA");
};


const tableBody = document.querySelector(".table tbody");
const toolbar = document.querySelector(".toolbar");
const searchInput = document.getElementById("q");
const statusSelect = document.getElementById("status");
const sortSelect = document.getElementById("sort");

if (tableBody && toolbar && searchInput && statusSelect && sortSelect) {
  startDashboard();
}

function toIsoDate(text) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const time = Date.parse(text);
  return Number.isNaN(time) ? "" : new Date(time).toLocaleDateString("en-CA");
}

function formatDate(iso) {
  const date = new Date(`${iso}T00:00`);
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" });
}

function makeCell(content) {
  const cell = document.createElement("td");
  if (content instanceof Node) cell.append(content);
  else cell.textContent = content;
  return cell;
}

function makeStatusBadge(status) {
  const badge = document.createElement("span");
  badge.className = `badge badge${status}`;
  badge.textContent = status;
  return badge;
}

// Buttons for the Actions column.
//   Pending   -> Confirm + Cancel      (UPDATE)
//   Confirmed -> Cancel                (UPDATE)
//   Cancelled -> Delete                (DELETE)
function makeActions(item) {
  const box = document.createElement("div");
  box.className = "rowActions";
  const status = item.status || "Pending";
  const id = item.appointmentId;

  if (status === "Pending") {
    box.append(makeActionButton("Confirm", "btnSmall", () => dashboardFetcher.updateAppointmentStatus(id, "Confirmed")));
  }
  if (status !== "Cancelled") {
    box.append(makeActionButton("Cancel", "btnSmall btnDanger", () => dashboardFetcher.updateAppointmentStatus(id, "Cancelled"), "Cancel this appointment?"));
  } else {
    box.append(makeActionButton("Delete", "btnSmall btnDanger", () => dashboardFetcher.deleteAppointment(id), "Delete this appointment permanently? This cannot be undone."));
  }
  return box;
}

// One button: asks for confirmation (if confirmText is given), runs the action, then reloads the table.
function makeActionButton(label, className, action, confirmText) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `btn ${className}`;
  button.textContent = label;

  button.addEventListener("click", async () => {
    if (confirmText && !window.confirm(confirmText)) return;
    button.disabled = true;                // stops double clicks
    try {
      await action();                      // calls PHP (update or delete)
      location.reload();                   // simplest way to refresh rows, badges and counts
    } catch (error) {
      window.alert(error.message);
      button.disabled = false;
    }
  });
  return button;
}

// Rows from the `appointments` list above.
function buildRowFromData(item) {
  const patient = `${item.firstName || ""} ${item.lastName || ""}`.trim();
  const type = item.consultType || item.patientType || "";
  const doctor = item.doctorName || `Doctor #${item.doctorId || ""}`;
  const date = item.apptDate || "";
  const status = item.status || "Pending";

  const row = document.createElement("tr");
  row.dataset.date = date;
  row.append(
    makeCell(patient),                 // 1. Patient
    makeCell(item.service || ""),      // 2. Service
    makeCell(type),                    // 3. Type
    makeCell(doctor),                  // 4. Doctor
    makeCell(formatDate(date)),        // 5. Date
    makeCell(makeStatusBadge(status)), // 6. Status
    makeCell(makeActions(item))        // 7. Actions
  );

  return {
    ...item,
    el: row,
    patient,
    service: item.service || "",
    type,
    doctor,
    date,
    status,
  };
}


// Rows that PHP (or the HTML) already put in the table.
function readRowFromPage(row) {
  const cells = [...row.cells].map((c) => c.textContent.trim());
  return {
    el: row,
    patient: cells[0] || "",
    service: cells[1] || "",
    type: cells[2] || "",
    doctor: cells[3] || "",
    date: row.dataset.date || toIsoDate(cells[4] || ""),
    status: cells[5] || "",
  };
}

async function startDashboard() {
  const appointments= (await dashboardFetcher.userDashboard())||[]; // dito mo store man
  const emptyMessage = tableBody.querySelector(".tableEmpty")?.textContent.trim() || "Not filled out yet";
  const pageRows = [...tableBody.querySelectorAll("tr")].filter((r) => !r.querySelector(".tableEmpty"));
  const rows = pageRows.length ? pageRows.map(readRowFromPage) : appointments.map(buildRowFromData);

  // ---- Counts (always everything, kahit may search or filter) ----
  const today = new Date().toLocaleDateString("en-CA");
  const setCount = (label, value) => {
    document.querySelectorAll(".grid .card").forEach((card) => {
      if (card.querySelector("p")?.textContent.trim() === label) {
        const number = card.querySelector(".cardNumber");
        if (number) number.textContent = String(value);
      }
    });
  };

  setCount("Today", rows.filter((r) => r.date === today).length);
  setCount("Pending", rows.filter((r) => r.status === "Pending").length);
  setCount("Patients", new Set(rows.map((r) => r.patient.toLowerCase())).size);

  // ---- Search, filter, sort ----
  const sorters = {
    dateAsc: (a, b) => a.date.localeCompare(b.date) || a.patient.localeCompare(b.patient),
    dateDesc: (a, b) => b.date.localeCompare(a.date) || a.patient.localeCompare(b.patient),
    nameAsc: (a, b) => a.patient.localeCompare(b.patient) || a.date.localeCompare(b.date),
  };

  function render() {
    const query = searchInput.value.trim().toLowerCase();
    const status = statusSelect.value;
    const sorter = sorters[sortSelect.value] || sorters.dateAsc;

    const visible = rows
      .filter((r) => (!status || r.status === status) && r.patient.toLowerCase().includes(query))
      .sort(sorter);

    if (visible.length) {
      tableBody.replaceChildren(...visible.map((r) => r.el));
      return;
    }

    const empty = document.createElement("tr");
    const cell = makeCell(rows.length ? "No appointments match your search." : emptyMessage);
    cell.colSpan = 7;
    cell.className = "tableEmpty";
    empty.append(cell);
    tableBody.replaceChildren(empty);
  }

  // Keep the URL in sync (same names as the GET form: q, status, sort) para ma-share o ma-refresh.
  function updateUrl() {
    const params = new URLSearchParams();
    if (searchInput.value.trim()) params.set("q", searchInput.value.trim());
    if (statusSelect.value) params.set("status", statusSelect.value);
    if (sortSelect.value !== "dateAsc") params.set("sort", sortSelect.value);
    const query = params.toString();
    history.replaceState(null, "", query ? `?${query}` : location.pathname);
  }

  // Start from the link: dashboard.html?q=maria&status=Pending&sort=nameAsc
  const params = new URLSearchParams(location.search);
  searchInput.value = params.get("q") || "";
  const hasOption = (select, value) => [...select.options].some((o) => (o.value || o.text) === value);
  if (hasOption(statusSelect, params.get("status"))) statusSelect.value = params.get("status");
  if (hasOption(sortSelect, params.get("sort"))) sortSelect.value = params.get("sort");

  toolbar.addEventListener("submit", (e) => {
    e.preventDefault();
    render();
    updateUrl();
  });
  toolbar.addEventListener("input", () => {
    render();
    updateUrl();
  });

  render();
}
