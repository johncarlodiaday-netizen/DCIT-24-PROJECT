// Make an Appointment: default date, "booking for someone else" fields, prefill mula sa links.
import { mountLayout } from "../shared/layout.js";
import { initForm,checkLoginBeforeBooking } from "../shared/formTools.js";
import {
  initMobileInputs,
  initCharCounters,
  setCustomError,
  getEarliestBookingDate,
  toDateInputValue,
} from "../shared/formHelpers.js";

mountLayout("appointment");
checkLoginBeforeBooking();

// Preferred date: earliest is tomorrow (no Sunday), selected by default. Sundays are not allowed.
function initDate() {
  const input = document.getElementById("apptDate");
  if (!input) return () => {};

  const earliest = toDateInputValue(getEarliestBookingDate());
  input.min = earliest;
  if (!input.value) input.value = earliest;

  const check = () => {
    const isSunday = input.value !== "" && new Date(`${input.value}T00:00`).getDay() === 0;
    setCustomError(input, isSunday ? "The clinic is closed on Sundays. Please choose another day." : "");
  };

  input.addEventListener("input", check);
  return check;
}

// The "booking for someone else" box shows tsaka enables yung fields ng nag-book.
// A disabled fieldset is skipped by validation and is not submitted.
function initOnBehalf() {
  const box = document.getElementById("onBehalf");
  const fields = document.getElementById("behalfFields");
  if (!box || !fields) return;

  const sync = () => {
    fields.hidden = !box.checked;
    fields.disabled = !box.checked;
  };

  box.addEventListener("change", sync);
  sync();
}

const checkDate = initDate();
initForm(); // prefill from links (type, service, doctor, date, time), leave dialog, password toggle
checkDate(); // a date that came from a link also has to pass the Sunday rule
initOnBehalf();
initMobileInputs();
initCharCounters();

// ===== NEW: availability + booking (talks to PHP) =====
const form = document.querySelector("form.form");
const serviceSelect = document.getElementById("service");
const doctorSelect = document.getElementById("doctor");
const dateInput = document.getElementById("apptDate");
const timeSelect = document.getElementById("apptTime");
const availabilityBox = document.getElementById("availability");
const messageBox = document.getElementById("bookMessage");
const summaryBox = document.getElementById("bookingSummary");
const summaryList = document.getElementById("summaryList");

let doctors = [];   // the list PHP sends back
// "Find a Doctor" links use ?doctor=Dr. Sample One, MD, so remember that name for later
let wantedDoctor = new URLSearchParams(location.search).get("doctor");

// Ask PHP who is free for the chosen service + date
async function loadAvailability() {
  if (!serviceSelect.value || !dateInput.value) {
    doctors = [];
    refreshDropdowns();
    return;
  }
  //Responsible for getters
  const url = `appointmentPHP/getAvailability.php?service=${encodeURIComponent(serviceSelect.value)}&date=${dateInput.value}`;
  try {
    const response = await fetch(url);        // call the PHP file
    const data = await response.json();       // read its JSON
    doctors = data.doctors || [];
  } catch (error) {
    doctors = [];
    availabilityBox.textContent = "Could not reach the server. Please try again.?";
    return;
  }
  refreshDropdowns();
}

// Rebuild the doctor + time dropdowns and the availability list
function refreshDropdowns() {
  const keep = doctorSelect.value;            // remember the current choice

  // Doctor dropdown
  doctorSelect.replaceChildren(new Option("Select", ""), new Option("Any available doctor", "any"));
  doctors.forEach((d) => doctorSelect.append(new Option(d.fullName, d.doctorId)));

  // Preselect when coming from the Find a Doctor page, else restore the previous choice
  const wanted = doctors.find((d) => d.fullName === wantedDoctor);
  if (wanted) { doctorSelect.value = String(wanted.doctorId); wantedDoctor = null; }
  else if ([...doctorSelect.options].some((o) => o.value === keep)) doctorSelect.value = keep;

  refreshTimes();

  // Availability list under the form fields
  if (!serviceSelect.value || !dateInput.value) {
    availabilityBox.textContent = "Choose a service and a date to see which doctors are available.";
  } else if (doctors.length === 0) {
    availabilityBox.textContent = "No doctors are available for this service on that date. Please try another date.";
  } else {
    availabilityBox.replaceChildren(...doctors.map((d) => {
      const line = document.createElement("p");
      const times = d.freeSlots.length ? d.freeSlots.map((s) => s.label).join(", ") : "fully booked";
      line.textContent = `${d.fullName} (${d.roleTitle}): ${times}`;
      return line;
    }));
  }
}

// Time dropdown = free times of the chosen doctor (or of all doctors if "any")
function refreshTimes() {
  const keep = timeSelect.value;
  const chosen = doctors.filter((d) => doctorSelect.value === "any" || doctorSelect.value === "" || String(d.doctorId) === doctorSelect.value);
  const times = new Map();                    // time -> label (a Map avoids duplicates)
  chosen.forEach((d) => d.freeSlots.forEach((s) => times.set(s.time, s.label)));

  timeSelect.replaceChildren(new Option(times.size ? "Select" : "No free time", ""));
  [...times.entries()].sort().forEach(([time, label]) => timeSelect.append(new Option(label, time)));
  if (times.has(keep)) timeSelect.value = keep;
}

serviceSelect.addEventListener("change", loadAvailability);   // service changed -> reload
dateInput.addEventListener("change", loadAvailability);       // date changed -> reload
doctorSelect.addEventListener("change", refreshTimes);        // doctor changed -> new times

// APPOINTMENT SUBMIT BTN nandito yung logic using local storage na kung hindi logged in hindi mag proceed sa pag pa book
form.addEventListener("submit", async (e) => {
  e.preventDefault();          
  if(localStorage.getItem('status') !== '1'){
    messageBox.innerHTML = 'Please <a href="../loginRegistration/login.html"><strong>log in first</strong></a> before booking an appointment.';
    messageBox.hidden = false;
    messageBox.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }                // stop the page from reloading
  messageBox.hidden = true;

  try {
    const payload = Object.fromEntries(new FormData(form));   // all fields that have a name=""
    const response = await fetch("AppointmentPHP/bookAppointment.php", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();

    if (data.status === "Success") {
      summaryList.replaceChildren();
      Object.entries(data.appointment).forEach(([label, value]) => {
        const item = document.createElement("li");
        item.textContent = `${label}: ${value}`;
        summaryList.append(item);
      });
      form.hidden = true;
      summaryBox.hidden = false;
    } else {
      messageBox.textContent = data.message;
      messageBox.hidden = false;
      loadAvailability();                      // the slot may have been taken, so refresh
    }
  } catch (error) {
    messageBox.textContent = "Could not reach the server. Is XAMPP running?";
    messageBox.hidden = false;
  }
});

// "Book another appointment": go straight back to a fresh form (no leave dialog)
document.getElementById("bookAnother")?.addEventListener("click", () => {
  location.href = "appointment.html";   // relative, so it works with any alias or folder
});

loadAvailability();   // run once when the page opens
