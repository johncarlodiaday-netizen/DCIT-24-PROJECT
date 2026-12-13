//ito yung mga gamit ng forms, gaya ng pre-fill mula sa links, "Leave this form?" dialog, at show/hide password.
export function initPrefill() {
  const params = new URLSearchParams(location.search);

  const selectMappings = [
    ["doctor", "doctor"],
    ["service", "service"],
    ["doctor", "enqDoctor"],
    ["service", "enqAbout"],
    ["time", "apptTime"],
  ];

  selectMappings.forEach(([key, id]) => {
    const el = document.getElementById(id);
    const value = params.get(key);
    if (el && value && [...el.options].some((o) => o.value === value)) {
      el.value = value;
    }
  });

  const dateInput = document.getElementById("apptDate");
  const day = params.get("date");
  if (dateInput && /^\d{4}-\d{2}-\d{2}$/.test(day || "") && day >= dateInput.min) {
    dateInput.value = day;
  }

  const type = params.get("type");
  if (type) {
    const radio = [...document.querySelectorAll('input[name="consultType"]')].find(
      (r) => r.value === type
    );
    if (radio) radio.checked = true;
  }
}

export function initLeaveGuard() {
  const form = document.querySelector("[data-leave-guard]");
  if (!form) return;

  let dirty = false;
  let leaving = false;
  let targetUrl = "";

  form.addEventListener("input", () => {
    dirty = true;
  });

  form.addEventListener("submit", () => {
    leaving = true;
  });

  window.addEventListener("beforeunload", (e) => {
    if (dirty && !leaving) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  const dialog = Object.assign(document.createElement("dialog"), {
    className: "dialog dialogTop",
  });
  dialog.setAttribute("aria-labelledby", "leaveTitle");
  dialog.innerHTML = `
    <div class="dialogHeader">
      <h2 id="leaveTitle">Leave this form?</h2>
    </div>
    <div class="dialogBody">
      <p>Are you sure you want to cancel? The information you entered has not been saved.</p>
    </div>
    <div class="dialogFooter">
      <button type="button" class="btn btnPrimary" id="leaveStay">Continue filling out</button>
      <button type="button" class="btn btnDanger" id="leaveGo">Yes, cancel</button>
    </div>
  `.trim();

  document.body.append(dialog);

  document.addEventListener("click", (e) => {
    if (leaving) return;
    const anchor = e.target.closest("a[href]");
    if (!anchor || dialog.contains(anchor)) return;

    const href = anchor.getAttribute("href");
    if (!href || href.startsWith("#") || /^(mailto|tel):/.test(href)) return;
    if (!dirty && !anchor.closest(".formActions")) return;

    e.preventDefault();
    targetUrl = anchor.href;
    dialog.showModal();
  });

  dialog.querySelector("#leaveStay")?.addEventListener("click", () => dialog.close());
  dialog.querySelector("#leaveGo")?.addEventListener("click", () => {
    leaving = true;
    location.href = targetUrl;
  });
}

export function initPasswordToggle() {
  document.querySelectorAll('input[type="password"]').forEach((input) => {
    const button = Object.assign(document.createElement("button"), {
      type: "button",
      className: "linkBtn passwordToggle",
      textContent: "Show password",
    });

    button.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      button.textContent = show ? "Hide password" : "Show password";
    });

    input.after(button);
  });
}

export function initForm() {
  initPrefill();
  initLeaveGuard();
  initPasswordToggle();
}