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
    id: "tapalla",
    name: "Tapalla’s Electronic Repair",
    url: "https://repair-system-1-lupi.onrender.com/",
    domain: "repair-system-1-lupi.onrender.com",
    meta: "Repair shop management system, 2026",
    short:
      "Booking, live repair tracking, quotes, and an admin dashboard for a repair shop.",
    bullets: [
      "4-step online booking wizard with a live time-slot picker, re-checked on the server before saving.",
      "Real-time repair tracking with a status timeline, shop updates, and photo uploads.",
      "Quotation approval system and admin tools for services, spare parts, and CSV reports.",
    ],
    chips: ["React (Vite)", "Flask", "MySQL", "JWT"],
    shots: [
      { src: tapalla1, alt: "Tapalla’s home page" },
      { src: tapalla2, alt: "Tapalla’s 4-step booking wizard" },
      { src: tapalla3, alt: "Tapalla’s why-choose-us page" },
    ],
  },
  {
    id: "joma",
    name: "JoMa’s Arroz Frito POS",
    url: "https://pos-system000.onrender.com/",
    domain: "pos-system000.onrender.com",
    meta: "Point of sale system, 2026",
    short:
      "A point of sale with a kitchen board, inventory, and shift reports.",
    bullets: [
      "Order customization, cash payment with change, and print or emailed receipts.",
      "Kitchen board, ingredient-level inventory with automatic stock deduction, and shift management.",
      "Live sales ticker and Today, 7-day, and 30-day reports.",
    ],
    chips: ["React", "Flask", "SQLAlchemy", "MySQL"],
    shots: [
      { src: joma1, alt: "JoMa’s POS ordering screen" },
      { src: joma2, alt: "JoMa’s POS order receipt" },
    ],
  },
  {
    id: "swiss",
    name: "Swiss Dental Clinic",
    url: "https://swissdentalclinic.vercel.app/",
    domain: "swiss-clinic.onrender.com",
    meta: "Dental clinic booking system, 2026",
    short:
      "A clinic website with services, dentist profiles, and online booking.",
    bullets: [
      "RESTful Flask endpoints for services, appointments, and user interactions.",
      "Responsive React pages for services, dentist profiles, and online booking, connected to the API.",
    ],
    chips: ["React.js", "Flask", "REST API"],
    shots: [
      { src: swiss1, alt: "Swiss Dental Clinic home page" },
      { src: swiss2, alt: "Swiss Dental Clinic appointment form" },
      { src: swiss3, alt: "Swiss Dental Clinic services page" },
    ],
  },
  {
    id: "fabio",
    name: "Fabio’s Website",
    url: "https://fabioscakeandpastries-myxr.onrender.com/",
    domain: "fabioscakeandpastries-myxr.onrender.com",
    meta: "Responsive restaurant website, 2026",
    short:
      "A responsive restaurant website built with reusable React components.",
    bullets: [
      "Reusable React components and page navigation with the useState hook.",
      "Mobile and desktop layout using Flexbox and media queries.",
    ],
    chips: ["React.js", "CSS", "Render"],
    shots: [
      { src: fabio1, alt: "Fabio’s home page" },
      { src: fabio2, alt: "Fabio’s products page" },
      { src: fabio3, alt: "Fabio’s story page" },
    ],
  },
];
