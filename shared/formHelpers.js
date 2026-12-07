// Dagdag na gamit ng forms (kasama ng formTools.js): mobile number filter, character counter,
// custom error messages, tsaka yung earliest booking date.

// Mobile number fields: numbers lang, max 11 digits (09XXXXXXXXX).
// Walang maxlength attribute on purpose: a pasted "0912 345 6789" would get cut before the spaces are removed.
export function initMobileInputs(root = document) {
  root.querySelectorAll('input[type="tel"]').forEach((input) => {
    input.inputMode = "numeric";
    input.addEventListener("input", () => {
      const digits = input.value.replace(/\D/g, "").slice(0, 11);
      if (digits !== input.value) input.value = digits;
    });
  });
}

// Textareas with maxlength: shows "12/300" under the box.
export function initCharCounters(root = document) {
  root.querySelectorAll("textarea[maxlength]").forEach((area) => {
    const max = area.maxLength;
    const counter = Object.assign(document.createElement("small"), { className: "fieldHint" });
    const update = () => {
      counter.textContent = `${area.value.length}/${max}`;
    };
    area.addEventListener("input", update);
    area.after(counter);
    update();
  });
}

// Marks a field invalid with our own message (empty string = valid again).
// The red message under the field is the existing .fieldError; its original text comes back when the field is valid.
export function setCustomError(input, message) {
  input.setCustomValidity(message);

  const errorEl = input.closest(".field")?.querySelector(".fieldError");
  if (!errorEl) return;

  if (errorEl.dataset.defaultMessage === undefined) {
    errorEl.dataset.defaultMessage = errorEl.textContent;
  }
  errorEl.textContent = message || errorEl.dataset.defaultMessage;
}

// Same rule as the Home page: the earliest booking date is tomorrow, skipping Sunday.
export function getEarliestBookingDate() {
  const date = new Date();
  do {
    date.setDate(date.getDate() + 1);
  } while (date.getDay() === 0);
  return date;
}

// Date -> "YYYY-MM-DD" in local time, para sa <input type="date">.
export function toDateInputValue(date) {
  return date.toLocaleDateString("en-CA");
}

