import tapalla1 from "../assets/projects/tapalla-1.jpg";
import tapalla2 from "../assets/projects/tapalla-2.jpg";
import tapalla3 from "../assets/projects/tapalla-3.jpg";
import joma1 from "../assets/projects/joma-1.jpg";
import joma2 from "../assets/projects/joma-2.jpg";
import swiss1 from "../assets/projects/swiss-1.jpg";
import swiss2 from "../assets/projects/swiss-2.jpg";
import swiss3 from "../assets/projects/swiss-3.jpg";
import fabio1 from "../assets/projects/fabio-1.jpg";
import fabio2 from "../assets/projects/fabio-2.jpg";
import fabio3 from "../assets/projects/fabio-3.jpg";

export const projects = [
  {
    id: "swiss",
    name: "Swiss Dental Clinic",
    url: "https://www.swissdental-clinic.com/",
    domain: "swissdental-clinic.com",
    meta: "Clinic management & appointment system · 2026",
    short: "A website and appointment management system built for a dental clinic in Parañaque.",
    bullets: [
      "Patient-facing pages for clinic information, services, articles, and appointment booking.",
      "Admin tools for managing appointments, patient records, balances, and clinic activity.",
      "Flask API with SQLAlchemy, email notifications, and a MySQL database."
    ],
    chips: ["React", "Vite", "Flask", "SQLAlchemy", "MySQL"],
    shots: [
      { src: swiss1, alt: "Swiss Dental Clinic home page" },
      { src: swiss2, alt: "Swiss Dental Clinic appointment form" },
      { src: swiss3, alt: "Swiss Dental Clinic services page" }
    ]
  },
  {
    id: "tapalla",
    name: "Tapalla’s Electronic Repair",
    url: "https://repair-system-1-lupi.onrender.com/",
    domain: "repair-system-1-lupi.onrender.com",
    meta: "Repair shop management system · 2026",
    short: "A repair shop system for customer bookings, repair updates, quotations, and shop operations.",
    bullets: [
      "Four-step booking flow with time-slot availability checked again by the server.",
      "Repair tracking with a status timeline, shop updates, and photo uploads.",
      "Quotation approval and admin tools for services, spare parts, and CSV reports."
    ],
    chips: ["React", "Flask", "MySQL", "JWT"],
    shots: [
      { src: tapalla1, alt: "Tapalla Electronic Repair home page" },
      { src: tapalla2, alt: "Tapalla booking wizard" },
      { src: tapalla3, alt: "Tapalla why-choose-us page" }
    ]
  },
  {
    id: "joma",
    name: "JoMa’s Arroz Frito POS",
    url: "https://pos-system000.onrender.com/",
    domain: "pos-system000.onrender.com",
    meta: "Point of sale system · 2026",
    short: "A point of sale for restaurant orders, kitchen workflow, inventory, and shift reporting.",
    bullets: [
      "Order customization, cash payment with change, and printed or emailed receipts.",
      "Kitchen board, ingredient-level inventory with automatic stock deduction, and shift management.",
      "Sales ticker and daily, 7-day, and 30-day reports."
    ],
    chips: ["React", "Flask", "SQLAlchemy", "MySQL"],
    shots: [
      { src: joma1, alt: "JoMa POS ordering screen" },
      { src: joma2, alt: "JoMa POS receipt screen" }
    ]
  },
  {
    id: "fabio",
    name: "Fabio’s Cake and Pastries",
    url: "https://fabioscakeandpastries-myxr.onrender.com/",
    domain: "fabioscakeandpastries-myxr.onrender.com",
    meta: "Business website · 2026",
    short: "A responsive website presenting a local cake and pastry business.",
    bullets: [
      "Reusable React components and page navigation.",
      "Responsive layouts for desktop and mobile using CSS and Flexbox."
    ],
    chips: ["React", "JavaScript", "CSS"],
    shots: [
      { src: fabio1, alt: "Fabio’s home page" },
      { src: fabio2, alt: "Fabio’s products page" },
      { src: fabio3, alt: "Fabio’s story page" }
    ]
  },
  {
    id: "outreach-studio",
    name: "Outreach Studio",
    url: "https://email-generation-xi.vercel.app/",
    domain: "email-generation-xi.vercel.app",
    sourceUrl: "https://github.com/den100101/email-generation",
    linkLabel: "Open live application",
    sourceLabel: "View source on GitHub",
    previewAction: "Open Outreach Studio",
    meta: "Personal outreach tool · 2026",
    short: "A personal outreach workspace for turning business lead details into tailored, ready-to-send email drafts.",
    bullets: [
      "Generates subject lines and email copy based on the selected business type.",
      "Formats portfolio and LinkedIn links for copying into Gmail.",
      "Stores up to 50 recent businesses in browser history, with controls to reopen or remove saved entries."
    ],
    chips: ["React", "Vite", "JavaScript", "CSS", "localStorage"],
    shots: []
  }
];
