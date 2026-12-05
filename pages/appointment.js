import { mountLayout } from "../shared/layout.js";
import { initForm } from "../shared/formTools.js";

function getNextOpenDate() {
  const date = new Date();
  // Earliest date = next day, skip yung linggo since day off nila yun.
  do {
    date.setDate(date.getDate() + 1);
  } while (date.getDay() === 0);
  return date;
}

function initOnBehalfToggle() {
  const onBehalf = document.getElementById("onBehalf");
  const behalfFields = document.getElementById("behalfFields");
  if (!onBehalf || !behalfFields) return;

  onBehalf.addEventListener("change", () => {
    const isChecked = onBehalf.checked;
    behalfFields.hidden = !isChecked;
    behalfFields.disabled = !isChecked;
  });
}

function initAppointmentDate() {
  const apptDate = document.getElementById("apptDate");
  if (!apptDate) return;

  const minDate = getNextOpenDate().toLocaleDateString("en-CA");
  apptDate.min = minDate;
  apptDate.value = minDate;

  apptDate.addEventListener("input", () => {
    const isSunday = new Date(`${apptDate.value}T00:00`).getDay() === 0;
    apptDate.setCustomValidity(isSunday ? "The clinic is closed on Sundays." : "");
  });
}

mountLayout("appointment");
initOnBehalfToggle();
initAppointmentDate();
initForm();
