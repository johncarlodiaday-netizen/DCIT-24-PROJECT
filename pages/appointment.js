// Make an Appointment: default date, "booking for someone else" fields, prefill mula sa links.
import { mountLayout } from "../shared/layout.js";
import { initForm } from "../shared/formTools.js";
import {
  initMobileInputs,
  initCharCounters,
  setCustomError,
  getEarliestBookingDate,
  toDateInputValue,
} from "../shared/formHelpers.js";

mountLayout("appointment");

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
