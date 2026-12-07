import type { IconName } from "@/components/Icons";

export const company = {
  name: "Gulf Technical Inspection",
  short: "GTI",
  tagline: "Inspection & Training",
  email: "info@gulftechnicalinspection.com",
  phones: ["+966 50 962 4697"],
  offices: "Dammam | Riyadh | Jeddah | Jubail",
  country: "Kingdom of Saudi Arabia",
  summary:
    "Our highest priority is the reduction, if not elimination, of risks. By upholding rigorous standards, we aim to elevate industry benchmarks and offer the best possible service to our valued customers.",
};

/* Main header menu — same items and order as Times United (tuvinsp.com):
 * Home, Inspection, Certifications, Calibration, Testing, Trainings, About Us.
 * GTI logo and colours, linking to GTI's own pages. */
export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/services/inspection", label: "Inspection" },
  { href: "/services/certification", label: "Certifications" },
  { href: "/services/calibration", label: "Calibration" },
  { href: "/services/testing", label: "Testing" },
  { href: "/services/training", label: "Trainings" },
  { href: "/about", label: "About Us" },
];

/*
 * Verification is NOT in mainNav: it is a standalone button at the far
 * right side of the header (desktop) / at the top of the mobile menu,
 * separate from the menu links. Same /verification page and link.
 */
export const verificationNav = { href: "/verification", label: "Verification" };

export const overviewLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/verification", label: "Certificates" },
  { href: "/contact#complaints", label: "Complaints" },
];

export const aboutLinks = [
  { href: "/about/careers", label: "Careers" },
  { href: "/about/clients", label: "Our Clients" },
];

export const serviceLinks: {
  href: string;
  label: string;
  copy: string;
  icon: IconName;
  image: string;
  alt: string;
  items?: string[];
}[] = [
  {
    href: "/services/inspection",
    label: "Inspection",
    copy: "Unlocking Potential, Ensuring Excellence: Your Trusted Partner in Inspection Services.",
    items: [
      "Loler & Puwer",
      "Scaffolding Inspections",
      "Height Safety Testing & Inspection",
      "Elevator & Escalator Inspection",
      "Pressure Vessel Inspections",
      "Shipping Container Inspections",
    ],
    icon: "clipboard",
    image: "/images/inspection.jpg",
    alt: "Gloved hands checking a crane hook",
  },
  {
    href: "/services/training",
    label: "Training",
    copy: "Empowering Excellence: Comprehensive Training Solutions for Health and Safety Professionals.",
    items: [
      "Health & Safety",
      "Rigging & Scaffolding",
      "First Aid",
      "Fire Safety",
      "Lead Auditor",
      "Train the Trainer",
      "Environmental Management Control",
      "Work at Heights & Rescue",
    ],
    icon: "users",
    image: "/images/training.jpg",
    alt: "A crew reviewing an equipment drawing",
  },
  {
    href: "/services/certification",
    label: "Personal Certification",
    copy: "Elevate Your Expertise: Gain global recognition, Enhanced credibility and increased opportunities.",
    items: [
      "Lifting Equipment Operator",
      "Earthmoving Equipment Operator",
      "MEWPs Opeators",
      "FLT and Telehandler Operator",
      "Scaffolding Crew",
      "Rigger Level I, II, III",
      "Underground Construction Equipment Operator",
      "Woodworking Machine Operator",
    ],
    icon: "badge",
    image: "/images/certification.jpg",
    alt: "An assessor watching a rigger work beside a crane hook",
  },
  {
    href: "/services/iso",
    label: "ISO Certification",
    copy: "ISO Certification Services: Your Path to Quality, Compliance, and Global Recognition.",
    items: [
      "ISO 9001:2015 Quality Management System",
      "ISO 45001:2018 Health and Safety Management System",
      "ISO 14001:2015 Environmental Management System",
      "ISO 27001:2013 Information Security Management System",
      "ISO 22000:2018 Food Safety Management System",
      "ISO 50001:2018 Energy Management System",
    ],
    icon: "shield",
    image: "/images/iso.jpg",
    alt: "Three people reviewing a quality manual at a table",
  },
  {
    href: "/services/calibration",
    label: "Calibration",
    copy: "Precision Assured: Calibration Services for Reliable and Accurate Measurements.",
    items: [
      "Dimensional Calibration",
      "Pressure Calibration",
      "Force Calibration",
      "Torque Calibration",
      "Temperature Calibration",
      "Mass Calibration",
    ],
    icon: "gauge",
    image: "/images/calibration.jpg",
    alt: "Gloved hands calibrating a torque tool beside a pressure gauge",
  },
  {
    href: "/services/testing",
    label: "Testing",
    copy: "Strength in Accuracy: Materials Testing Services for Reliable Performance and Quality Assurance.",
    items: [
      "Construction Material Testing",
      "Non-Destructive Testing",
      "Façade / AAMA Testing",
      "Pull Out Load Testing",
      "PAT / Electrical Safety Testing",
      "Painting/Coating Thickness Testing",
    ],
    icon: "flask",
    image: "/images/testing.jpg",
    alt: "A surveyor checking a weld with dye penetrant",
  },
];

/** WhatsApp chat link for a displayed phone number (opens wa.me). */
export function whatsAppHref(phone: string = company.phones[0]) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}`;
}

/** Phone call link for a displayed phone number (tel:). */
export function telHref(phone: string = company.phones[0]) {
  const digits = phone.replace(/\D/g, "");
  return `tel:+${digits}`;
}
