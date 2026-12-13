//  dito niyo papalitan yung laman ng menu, listahan ng services, contact details ng clinic,
// at listahan para sa search.

// One place for site content.
//  Add a service here tapos mag appear dito yung mga menu, footer, search, and Home cards.
export const clinic = {
  name: "[CLINIC NAME]",
  tagline: "Clinic & Patient Care",
  phone: "(000) 000-0000",
  email: "info@clinicname.example",
  address: "[Clinic address], Philippines",
  hours: "Mon-Sat, 8:00 AM - 6:00 PM",
  openHour: 8,
  closeHour: 18,
};
// tapos yung mga nilagay ko sa table iisa pa rin dun sa html kasi wala pa naman tayo information dun sa mga profile ng tao, and the
// don din pala sa mga NAMING , Clinic Address etc.... Salamat
export const services = [
  {
    key: "ctScan",
    name: "CT Scan",
    href: "pages/ctScan.html",
    blurb: "Detailed scans of organs, bones and tissue.",
    keywords: "scan imaging tomography",
    accent: "#4f46a5",
  },
  {
    key: "xRay",
    name: "X-ray",
    href: "pages/xRay.html",
    blurb: "Quick imaging of the chest and bones.",
    keywords: "xray radiograph imaging",
    accent: "#2f6f9f",
  },
  {
    key: "laboratoryTesting",
    name: "Laboratory Testing",
    href: "pages/laboratoryTesting.html",
    blurb: "Blood tests and diagnostics.",
    keywords: "lab blood test laboratories",
    accent: "#0b6e74",
  },
  {
    key: "urinalysis",
    name: "Urinalysis",
    href: "pages/urinalysis.html",
    blurb: "Urine tests for routine screening.",
    keywords: "urine test",
    accent: "#a8680f",
  },
];

export const checkups = [
  {
    title: "Online Check-up",
    text: "Consult with a doctor online, from wherever you are.",
    label: "Book online",
    href: "Appointment/appointment.html?type=Online",
  },
  {
    title: "Face-to-Face Check-up",
    text: "Visit the clinic and see your doctor in person.",
    label: "Book a visit",
    href: "Appointment/appointment.html?type=Face-to-face",
  },
  {
    title: "Medical Certificate",
    text: "Request your certificate without lining up.",
    label: "Request now",
    href: "pages/requests.html",
  },
];

export const nav = [
  { label: "Home", href: "index.html", match: ["index"] },
  {
    label: "Services",
    href: "index.html#services",
    match: services.map((s) => s.key),
    children: services.map((s) => ({ label: s.name, href: s.href })),
  },
  { label: "Find a Doctor", href: "pages/findADoctor.html", match: ["findADoctor"] },
  { label: "Appointments", href: "Appointment/appointment.html", match: ["appointment"] },
  { label: "Requests", href: "pages/requests.html", match: ["requests"] },
  { label: "Dashboard", href: "pages/dashboard.html", match: ["dashboard"] },
];

export const patientLinks = [
  { label: "Find a Doctor", href: "pages/findADoctor.html" },
  { label: "Make an Appointment", href: "Appointment/appointment.html" },
  { label: "Medical Certificate", href: "pages/requests.html" },
  { label: "Make an Enquiry", href: "pages/enquiry.html" },
];

const pages = [
  { title: "Find a Doctor", href: "pages/findADoctor.html", keywords: "specialist professional" },
  { title: "Make an Appointment", href: "Appointment/appointment.html", keywords: "book online face-to-face check-up" },
  { title: "Request a Medical Certificate", href: "pages/requests.html", keywords: "med cert" },
  { title: "Make an Enquiry", href: "pages/enquiry.html", keywords: "question contact" },
  { title: "Register", href: "pages/register.html", keywords: "patient account sign up" },
  { title: "Log in", href: "pages/login.html", keywords: "sign in" },
  { title: "Dashboard", href: "pages/dashboard.html", keywords: "appointments patients" },
].map((p) => ({ ...p, group: "Page" }));

const doctors = [
  ["Dr. Sample One, MD", "Radiologist", "CT Scan X-ray"],
  ["Dr. Sample Two, MD", "Radiologist", "CT Scan X-ray"],
  ["Dr. Sample Three, MD", "Pathologist", "Laboratory Testing Urinalysis"],
  ["Dr. Sample Four, MD", "General Physician", "Laboratory Testing Urinalysis"],
  ["Dr. Sample Five, MD", "Urologist", "Urinalysis"],
  ["Sample Six, RMT", "Medical Technologist", "Laboratory Testing Urinalysis"],
  ["Sample Seven, RRT", "Radiologic Technologist", "X-ray CT Scan"],
  ["Sample Eight, RN", "Registered Nurse", "Laboratory Testing"],
];

export const searchIndex = [
  ...services.map((s) => ({
    title: s.name,
    href: s.href,
    group: "Service",
    keywords: s.keywords,
  })),
  ...pages,
  ...doctors.map(([title, group, keywords]) => ({
    title,
    group,
    keywords,
    href: `pages/findADoctor.html?q=${encodeURIComponent(title)}`,
  })),
];