// Patient registration: terms dialog (kailangan muna basahin), password match, birth date limit.
import { mountLayout } from "../shared/layout.js";
import { loginUiUpdate } from "../shared/layout.js";
import { initForm } from "../shared/formTools.js";
import { initMobileInputs, setCustomError, toDateInputValue } from "../shared/formHelpers.js";
import registrationLoginFetcher from "./registrationLoginFetcher.js";

mountLayout("register");
loginUiUpdate();

initForm();
const form = document.getElementById('registrationForm');
const registrationWarning = document.getElementById('registrationWarning');

// PAG CLINICK YUNG SUBMIT SA REGISTRATION ETO NAG HAHANDLE DON
form.addEventListener('submit', async(e)=>{
e.preventDefault();

try{
const data = Object.fromEntries(new FormData(form));
const response = await registrationLoginFetcher.registrationAuthentication(data);

if(response.boolean){
console.log(data);
console.log(response);
window.location.replace('login.html');
}
else{
registrationWarning.textContent = response.message;
}
}catch(error){
console.log(error.message);
}
})
//______________________________________________________________

initForm();
initMobileInputs();

// ---- Date of birth: not in the future ----
const birthDate = document.getElementById("birthDate");
if (birthDate) {
  birthDate.min = "1900-01-01";
  birthDate.max = toDateInputValue(new Date());
}

// ---- ZIP code: 4 digits only ----
const zip = document.getElementById("zip");
zip?.addEventListener("input", () => {
  zip.value = zip.value.replace(/\D/g, "").slice(0, 4);
});

// ---- Confirm password must match ----
const password = document.getElementById("regPassword");
const confirmPassword = document.getElementById("confirmPassword");

function checkPasswordMatch() {
  const mismatch = confirmPassword.value !== "" && confirmPassword.value !== password.value;
  setCustomError(confirmPassword, mismatch ? "Passwords do not match." : "");
}

if (password && confirmPassword) {
  password.addEventListener("input", checkPasswordMatch);
  confirmPassword.addEventListener("input", checkPasswordMatch);
}

// ---- Terms dialog: the checkbox can only be ticked after the agreement is read to the end ----
const terms = document.getElementById("terms");
const dialog = document.getElementById("termsDialog");

if (terms && dialog) {
  const body = dialog.querySelector(".dialogBody");
  const agreeButton = document.getElementById("termsAgree");
  const declineButton = document.getElementById("termsDecline");
  const hint = Object.assign(document.createElement("p"), {
    textContent: "Please scroll to the end of the agreement to enable “I agree”.",
    className: "fieldHint",
  });
  body.prepend(hint);

  let hasAgreed = false;

  const reachedEnd = () => body.scrollTop + body.clientHeight >= body.scrollHeight - 4;

  const updateAgreeButton = () => {
    const ready = hasAgreed || reachedEnd();
    agreeButton.disabled = !ready;
    agreeButton.title = ready ? "" : "Scroll to the end of the agreement first";
    hint.hidden = ready;
  };

  const openDialog = () => {
    dialog.showModal();
    updateAgreeButton();
  };

  const markChanged = () => terms.dispatchEvent(new Event("input", { bubbles: true }));

  body.addEventListener("scroll", updateAgreeButton);

  // Ticking the box opens the agreement first. Unticking is always allowed.
  terms.addEventListener("click", (e) => {
    if (terms.checked && !hasAgreed) {
      e.preventDefault();
      openDialog();
    }
  });

  document.querySelectorAll("[data-open-terms]").forEach((button) => {
    button.addEventListener("click", openDialog);
  });

  agreeButton.addEventListener("click", () => {
    hasAgreed = true;
    terms.checked = true;
    dialog.close();
    markChanged();
    terms.focus();
  });

  declineButton.addEventListener("click", () => {
    hasAgreed = false;
    terms.checked = false;
    dialog.close();
    markChanged();
  });
}
