# [Project Name] Clinic Website

DCIT 24 Final Project — frontend built with **HTML, CSS and JavaScript**.

A clinic website where patients can browse services, find a doctor, request an appointment or document, send an enquiry, and register or log in. The backend is split into the `php/` folder (PHP files) and the `database/` folder (MySQL file).

> **Naming rule:** all names (files, classes, ids, form fields, functions) are **camelCase**.
>
> **Project status:** the `pages/` folder has not been fully cleaned yet. The front-end team will clean and finish it.

---

## Features

- Home page with service cards and clinic details
- Service pages: CT Scan, X-Ray, Laboratory Testing, Urinalysis
- Find a Doctor, Appointment, Requests and Enquiry pages
- Register and Login pages with form helpers (show/hide password, "leave this form?" dialog)
- Dashboard with appointment counts, search, filter and sort
- Top bar, navbar and footer built once in JavaScript and shared by every page
- English/Tagalog toggle (Google Translate)

## Requirements

| Item | Needed for |
|------|------------|
| A modern browser (Chrome, Edge or Firefox) | Viewing the website |
| **XAMPP** (Apache, PHP, MySQL) | Running the full website with the backend |
| **VS Code** with the **Live Server** extension (optional) | Running the frontend only |
| Internet connection | English/Tagalog toggle (Google Translate) |
| Git (optional) | Cloning the repository |

## Installation

### Step 1 — Get the project

**Option A: Clone with Git**

```bash
git clone https://github.com/johncarlodiaday-netizen/DCIT-24-PROJECT.git
```

**Option B: Download as ZIP**

1. Open the repository on GitHub.
2. Click **Code** → **Download ZIP**.
3. Extract the ZIP file.

### Step 2 — Choose how to run it

Use **XAMPP** to run the full website with the backend, or **Live Server** to run the frontend only (see [How to Run](#how-to-run)).

- **XAMPP** (Apache, PHP and MySQL): download and install from <https://www.apachefriends.org>.
- **VS Code + Live Server** (frontend only): download VS Code from <https://code.visualstudio.com>, then install the **Live Server** extension (by Ritwick Dey) from the Extensions tab.

## How to Run

> **Important:** the pages use JavaScript modules, which do **not** load from `file://`.
> Do **not** double-click the HTML files. Always open the site through a local server.

### Option 1 — XAMPP

1. Copy the whole project folder into XAMPP's `htdocs` folder (for example `C:\xampp\htdocs\DCIT-24-PROJECT`).
2. Open the **XAMPP Control Panel** and click **Start** next to **Apache**.
3. Open your browser and go to:

   ```
   http://localhost/DCIT-24-PROJECT/index.html
   ```

   Replace `DCIT-24-PROJECT` with the name of your project folder.

### Option 2 — VS Code Live Server

1. Open the project folder in VS Code (**File** → **Open Folder**).
2. Right-click `index.html` and choose **Open with Live Server**.
3. The site opens in your browser, usually at `http://127.0.0.1:5500/index.html`.

Live Server cannot run PHP or MySQL, so use XAMPP when testing the backend.

### Check that it works

- The Home page shows the top bar, navbar and footer.
- The navbar links open the other pages.
- There are no red errors in the browser console (press `F12`).

## Folder Structure

```
clinicWebsite/
├── README.md
├── index.html / index.css / index.js      Home page
├── Appointment/                            appointment files
├── loginRegistration/                      login and registration files
├── pages/                                  every page = name.html + name.css + name.js
│   ├── ctScan, xRay, laboratoryTesting, urinalysis     (service pages)
│   ├── findADoctor, appointment, requests, enquiry
│   └── register, login, dashboard
├── php/                                    PHP backend
│   ├── Database.php                        database connection
│   ├── authentication.php                  login and logout
│   ├── Account.php                         user accounts
│   ├── Contact.php                         contact and enquiry messages
│   ├── PatientInfo.php                     patient information
│   └── Response.php                        responses sent back to the pages
├── database/                               MySQL
│   └── clinicdb.sql                        database file (import with phpMyAdmin)
├── shared/
│   ├── base.css          colours, type, navbar, buttons, cards, forms, footer
│   ├── siteData.js       menu, services, clinic details, search list (edit content here)
│   ├── layout.js         builds the top bar, navbar and footer on every page
│   ├── formHelpers.js    extra form utilities (used together with formTools.js)
│   └── formTools.js      prefill from links, "leave this form?" dialog, show/hide password
└── images/               logo, favicon, doctors/ (add later)
```

Each page loads `shared/base.css` plus its own `name.css`, and ends with:

```html
<script type="module" src="name.js"></script>
```

## Pages

| Group | Pages |
|-------|-------|
| Home | `index` |
| Services | `ctScan`, `xRay`, `laboratoryTesting`, `urinalysis` |
| Patient tools | `findADoctor`, `appointment`, `requests`, `enquiry` |
| Account | `register`, `login`, `dashboard` |

## Editing Guide

- **Add a service:** add one object to `services` in `shared/siteData.js` (the menu, footer, search and Home cards update automatically), then copy an existing service page (`html`, `css`, `js`) inside `pages/`.
- **Change phone, email, address or hours:** edit `clinic` in `shared/siteData.js`.
- **Change colours:** edit the variables at the top of `shared/base.css`. Each service page sets its own `--pageAccent` in its own CSS file.
- **Form fields:** `name` attributes are camelCase (for example `firstName`, `birthDate`). PHP must read them as `$_POST['firstName']`.
- **`data-` attributes:** these stay lowercase-with-dashes (HTML does not allow capitals there). JavaScript reads them as camelCase through `dataset`.
- **Dashboard:** fill the `appointments` list in `pages/dashboard.js` (or render the rows from PHP) and the counts, search, filter and sort will work.

## Backend Setup

The backend is split into two folders: `php/` holds the PHP files and `database/` holds the MySQL file `clinicdb.sql`.

> **Important:** the website will not run properly until the database is imported. Follow the steps below in order.

### 1. Put the project in `htdocs`

Keep the whole project folder, including `php/` and `database/`, inside XAMPP's `htdocs` folder.

### 2. Import the database

1. Open the **XAMPP Control Panel** and start both **Apache** and **MySQL**.
2. Click **Admin** next to MySQL. This opens phpMyAdmin (<http://localhost/phpmyadmin>).
3. Click **New** and create a database. Name it `clinicdb` (use the same name that is set in `php/Database.php`).
4. Select the new database, click **Import**, choose `database/clinicdb.sql` from the project, and run the import.

### 3. Set up the Apache alias (`httpd.conf`)

1. In the XAMPP Control Panel, click **Config** next to Apache and open `httpd.conf` (it opens in Notepad).
2. Scroll to the very end of the file, after the last `</IfModule>`, and paste this:

   ```apache
   Alias /dcit24 "E:/xampp/htdocs/PROJECT"
   <Directory "E:/xampp/htdocs/PROJECT">
       Require all granted
   </Directory>
   ```

3. Change `E:/xampp/htdocs/PROJECT` to the actual location of the project on your computer. The path is different on every computer, so it must be changed to avoid errors.
4. Use forward slashes (`/`), not backslashes (`\`), in the path.
5. Save the file and restart Apache in the XAMPP Control Panel.
6. Open the website at `http://localhost/dcit24/index.html`.

### 4. Check the database connection

Open `php/Database.php` and check that the host, username, password and database name match your XAMPP setup.

### 5. Empty the tables

1. In phpMyAdmin, open the `appointment` table and the `account` table.
2. Go to the **Operations** tab.
3. At the bottom, under **Delete data or table**, select **Empty the table (TRUNCATE)** and confirm.

This clears the existing rows so your new information is saved properly. It deletes all data in those tables, so only do it on a test or fresh database.

### 6. Connect the forms

Forms use `action="#"` until they are connected to the PHP files. Change each form's `action` from `#` to its PHP file in `php/`.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Navbar or footer is missing, or buttons do nothing | The page was opened with `file://`. Use XAMPP or Live Server instead. |
| Apache will not start in XAMPP | Port 80 is in use by another program. Close it, or change Apache's port in XAMPP's settings. |
| English/Tagalog toggle does not work | Check your internet connection. |
| Page shows 404 | Check that the folder name in the URL matches the folder inside `htdocs`. |

## Notes

- Forms use `action="#"` for now. Connect them to PHP/MySQL when the backend is ready.
- The English/Tagalog toggle uses Google Translate and needs an internet connection.
- Doctor photos in `images/doctors/` will be added later.

## Team Members

| Name | Role |
|------|------|
| [Name] | [Role] |
| [Name] | [Role] |
| [Name] | [Role] |
| [Name] | [Role] |
| John Carlo B. Diaday | [Role] |

**Course:** DCIT 24 — BSIT 2-4
