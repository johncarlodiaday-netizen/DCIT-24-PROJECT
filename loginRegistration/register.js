import { mountLayout } from "../shared/layout.js";
import { initForm } from "../shared/formTools.js";

function initBirthDateLimit() {
const birthDate = document.getElementById("birthDate");
if (!birthDate) return;
birthDate.max = new Date().toLocaleDateString("en-CA");
}

function initTermsDialog() {
  // Terms and Data Privacy Agreement:
  // the user clicks "I agree".
const dialog = document.getElementById("termsDialog");
const terms = document.getElementById("terms");
const agreeBtn = document.getElementById("termsAgree");
const declineBtn = document.getElementById("termsDecline");

if (!dialog || !terms) return;

document
    .querySelectorAll("[data-open-terms]")
    .forEach((btn) => btn.addEventListener("click", () => dialog.showModal()));

terms.addEventListener("click", (e) => {
    if (terms.checked) {
    e.preventDefault();
    dialog.showModal();
    }
});

agreeBtn?.addEventListener("click", () => {
    terms.checked = true;
    dialog.close();
});

declineBtn?.addEventListener("click", () => {
    terms.checked = false;
    dialog.close();
});

dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
});
}

mountLayout("register");
initBirthDateLimit();
initTermsDialog();
initForm();
const form = document.getElementById('registrationForm');

form.addEventListener('submit', (e)=>{
e.preventDefault();

const data = Object.fromEntries(new FormData(form));
console.log(data);
    
})