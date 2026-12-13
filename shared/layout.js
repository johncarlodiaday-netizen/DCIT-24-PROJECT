//ito ang gumagawa ng top bar, navbar,
// tsaka yung footer sa bawat page.

import { clinic, nav, services, patientLinks, searchIndex } from "./siteData.js";

// Site root = the folder that holds index.html para mag work yung mga links every pages. Pabago nalang if may mali
const root = new URL("../", import.meta.url).href;
const link = (path) => root + path;

const ICON_PATHS = {
  phone:
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
};

const icon = (d) =>
  `<svg class="icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

function renderMenuItem(item, current) {
  const active = item.match.includes(current) ? ' aria-current="page"' : "";
  const sub = item.children
    ? `<ul class="dropdown">${item.children
        .map((c) => `<li><a href="${link(c.href)}">${c.label}</a></li>`)
        .join("")}</ul>`
    : "";

  return `
    <li class="menuItem${item.children ? " menuItemHasSub" : ""}">
      <a class="menuLink" href="${link(item.href)}"${active}>${item.label}</a>
      ${sub}
    </li>
  `.trim();
}

function renderHeader(current) {
  return `
    <div class="topbar">
      <div class="container topbarInner">
        <div class="topbarGroup">
          <span class="topbarHours">
            <span class="statusDot" id="hoursDot"></span>
            <span id="hoursText"></span>
          </span>
          <ul class="topbarLinks topbarContact">
            <li><a href="tel:0000000000">${icon(ICON_PATHS.phone)}<span class="label">Emergency: ${clinic.phone}</span></a></li>
            <li><a href="mailto:${clinic.email}">${icon(ICON_PATHS.mail)}<span class="label">${clinic.email}</span></a></li>
            <li><a href="#contact">${icon(ICON_PATHS.pin)}<span class="label">Find us</span></a></li>
          </ul>
        </div>
        <ul class="topbarLinks">
          <li class="lang" role="group" aria-label="Language">
            <button type="button" data-lang="en">English</button>
            <span aria-hidden="true">|</span>
            <button type="button" data-lang="tl">Tagalog</button>
          </li>
          <li><a href="${link("loginRegistration/login.html")}">Log in</a></li>
          <li><a href="${link("loginRegistration/register.html")}">Register</a></li>
        </ul>
      </div>
    </div>
    <header class="navbar">
      <div class="container navbarInner">
        <a href="${link("index.html")}" class="logo">
          <span>${clinic.name}<small>${clinic.tagline}</small></span>
        </a>
        <form class="search" role="search" action="${link("pages/findADoctor.html")}" method="get">
          <label for="siteSearch" class="srOnly">Search</label>
          <input type="search" id="siteSearch" name="q" placeholder="Search services, doctors or pages" autocomplete="off">
          <button type="submit" aria-label="Search">${icon(ICON_PATHS.search)}</button>
          <ul class="searchResults" id="searchResults" hidden></ul>
        </form>
        <div class="navbarActions">
          <a class="btn btnGhost" href="${link("pages/findADoctor.html")}">Find a Doctor</a>
          <a class="btn btnPrimary" href="${link("Appointment/appointment.html")}">Make an Appointment</a>
        </div>
        <button type="button" class="hamburger" aria-label="Toggle menu" aria-expanded="false">&#9776;</button>
        <nav class="mainnav" aria-label="Main">
          <ul class="menu">${nav.map((n) => renderMenuItem(n, current)).join("")}</ul>
        </nav>
      </div>
    </header>
  `.trim();
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="container footerGrid">
        <div>
          <h3>${clinic.name}</h3>
          <p>${clinic.tagline}. Caring for you, one visit at a time.</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>${services.map((s) => `<li><a href="${link(s.href)}">${s.name}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h4>Patients</h4>
          <ul>${patientLinks.map((l) => `<li><a href="${link(l.href)}">${l.label}</a></li>`).join("")}</ul>
        </div>
        <div id="contact">
          <h4>Contact</h4>
          <ul>
            <li>Emergency: ${clinic.phone}</li>
            <li>${clinic.email}</li>
            <li>${clinic.address}</li>
            <li>Open ${clinic.hours}</li>
          </ul>
        </div>
      </div>
      <div class="container footerBottom">&copy; 2026 ${clinic.name} | DCIT 24 Final Project</div>
    </footer>
  `.trim();
}



function initHours() {
  const dot = document.getElementById("hoursDot");
  const text = document.getElementById("hoursText");
  if (!dot || !text) return;

  const tick = () => {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Manila" }));
    const isOpen =
      now.getDay() !== 0 &&
      now.getHours() >= clinic.openHour &&
      now.getHours() < clinic.closeHour;

    dot.classList.toggle("isOpen", isOpen);
    text.textContent = `${isOpen ? "Open now" : "Closed now"} | ${clinic.hours}`;
  };

  tick();
  setInterval(tick, 60000);
}

function initNav() {
  const bar = document.querySelector(".navbar");
  const button = bar?.querySelector(".hamburger");
  if (!bar || !button) return;

  const close = () => {
    bar.classList.remove("isOpen");
    button.setAttribute("aria-expanded", "false");
  };

  button.addEventListener("click", () => {
    const isOpen = bar.classList.toggle("isOpen");
    button.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!bar.contains(e.target)) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  window.addEventListener(
    "scroll",
    () => bar.classList.toggle("isStuck", window.scrollY > 8),
    { passive: true }
  );

  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--navHeight", `${bar.offsetHeight}px`);
  }).observe(bar);
}

function initSearch() {
  const form = document.querySelector(".search");
  const input = document.getElementById("siteSearch");
  const list = document.getElementById("searchResults");
  if (!form || !input || !list) return;

  const find = (q) => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    return searchIndex
      .filter((i) => `${i.title} ${i.keywords} ${i.group}`.toLowerCase().includes(query))
      .slice(0, 6);
  };

  input.addEventListener("input", () => {
    const hits = find(input.value);
    list.innerHTML = hits
      .map((i) => `<li><a href="${link(i.href)}">${i.title}<small>${i.group}</small></a></li>`)
      .join("");
    list.hidden = !hits.length;
  });

  document.addEventListener("click", (e) => {
    if (!form.contains(e.target)) list.hidden = true;
  });

  form.addEventListener("submit", (e) => {
    const top = find(input.value)[0];
    if (top && ["Service", "Page"].includes(top.group)) {
      e.preventDefault();
      location.href = link(top.href);
    }
  });
}

function initLanguage() {
  const lang = (document.cookie.match(/googtrans=\/en\/(\w+)/) || [])[1] || "en";
  
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    btn.addEventListener("click", () => {
      document.cookie = `googtrans=${btn.dataset.lang === "tl" ? "/en/tl" : "/en/en"}; path=/`;
      location.reload();
    });
  });

  if (lang !== "tl") return;

  const box = Object.assign(document.createElement("div"), { id: "gtElement", hidden: true });
  document.body.append(box);

  window.googleTranslateElementInit = () =>
    new google.translate.TranslateElement(
      { pageLanguage: "en", includedLanguages: "en,tl", autoDisplay: false },
      "gtElement"
    );

  document.head.append(
    Object.assign(document.createElement("script"), {
      src: "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit",
    })
  );
}

export function mountLayout(current) {
  const headerEl = document.getElementById("siteHeader");
  const footerEl = document.getElementById("siteFooter");
  if (headerEl) headerEl.innerHTML = renderHeader(current);
  if (footerEl) footerEl.innerHTML = renderFooter();

  initHours();
  initNav();
  initSearch();
  initLanguage();
}

export function initScrollSpy() {
  const links = [...document.querySelectorAll(".subnav a[href^='#']")];
  if (!links.length) return;

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.toggleAttribute("aria-current", a.hash === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  links.forEach((a) => {
    const target = document.querySelector(a.hash);
    if (target) spy.observe(target);
  });
}

export function loginUiUpdate(){
const patientInfo = document.getElementById('patientInfo');
const formContainer = document.getElementById('formContainer');
const pageHeader = document.getElementById('pageHeader');

if(localStorage.getItem('status') === '1'){
  if (pageHeader) pageHeader.style.display = 'none';
  if (formContainer) formContainer.style.display = 'none';
  patientInfo?.classList.add('active');
  } else {
    // Logged OUT: bring header & form back, hide patientInfo
  if (pageHeader) pageHeader.style.display = ''; // resets to default CSS
  if (formContainer) formContainer.style.display = ''; // resets to default CSS
  patientInfo?.classList.remove('active');
}
}


