# \[N/A pa yung Name] Clinic Website

DCIT 24 Final Project (frontend: HTML, CSS, JavaScript). 

All names are camelCase.
Tapos yung sa pages folder hindi ko pa na CLEAN CODE yun front end team kayo na bahala gumawa.
## Folder structure

```
clinicWebsite/
├── README.md
├── index.html / index.css / index.js      Home page
├── pages/                                  every page = name.html + name.css + name.js
│   ├── ctScan, xRay, laboratoryTesting, urinalysis     (service pages)
│   ├── findADoctor, appointment, requests, enquiry
│   └── register, login, dashboard
├── shared/
│   ├── base.css          colours, type, navbar, buttons, cards, forms, footer
│   ├── siteData.js       menu, services, clinic details, search list (edit content here)
│   ├── layout.js         builds the top bar, navbar and footer on every page
│   ├── formHelpers       Dagdag na gamit ng forms (kasama ng formTools.js)
│   └── formTools.js      prefill from links, "leave this form?" dialog, show/hide password
└── images/               logo, favicon, doctors/ (add later)
```

Each page loads `shared/base.css` + its own `name.css`, and ends with `<script type="module" src="name.js"></script>`.

## How to run

Module scripts do not load from `file://`, so do NOT double-click the HTML files.

* Copy the folder into XAMPP's `htdocs` and open `http://localhost/projectName/index.html`, or
* Use VS Code "Live Server" on `index.html`.

## Editing

* Add a service: add one object to `services` in `shared/siteData.js` (menu, footer, search and Home cards update), then copy a service page (html, css, js) in `pages/`.
* Change the phone, email, address or hours: `clinic` in `shared/siteData.js`.
* Change colours: the variables at the top of `shared/base.css`; each service page sets its own `--pageAccent` in its own css.
* Form field `name` attributes are camelCase (for example `firstName`, `birthDate`); PHP must read `$\_POST\['firstName']`.
* `data-` attributes stay lowercase-with-dashes (HTML does not allow capitals there); JavaScript reads them as camelCase through `dataset`.
* Dashboard: fill the `appointments` list in `pages/dashboard.js` (or render rows from PHP) and the counts, search, filter and sort work.

## Notes

* Forms use `action="#"` for now. Connect them to PHP/MySQL when the backend is ready.
* The English/Tagalog toggle uses Google Translate and needs an internet connection.
* Team members: \[add names here]

