/**
 * Partner With Us: one source for every rendering.
 *
 * `/partner-with-us/` (page and form), `/partner-with-us.md` (its markdown
 * twin) and the homepage band all read from here, so a partner type added or
 * reworded once changes everywhere.
 *
 * Keep the copy to what is actually offered. Commission rates, response times
 * and partner counts are deliberately absent because nobody has set them. Do
 * not add a field asking for a licence, permit or ID number either: the form
 * ends up as a WhatsApp or email message, which is no place for documents.
 */
import { siteConfig } from "./site";

export interface PartnerField {
  /** Unique within its type; the form prefixes it to build the element id. */
  name: string;
  /** Also the line label in the drafted message, so keep it short. */
  label: string;
  placeholder: string;
  required: boolean;
}

export interface PartnerType {
  /** URL fragment as well: /partner-with-us/#guides opens on this type. */
  id: string;
  title: string;
  /** Who is writing, as it reads in the first line of the message. */
  role: string;
  /** One line, for the homepage band and llms-style listings. */
  summary: string;
  description: string;
  fields: PartnerField[];
}

const types: PartnerType[] = [
  {
    id: "travel-agencies",
    title: "B2B Travel Partners",
    role: "Travel agency / tour operator",
    summary: "Agencies and tour operators who need a ground partner in the Northeast.",
    description:
      "For travel agencies and tour operators in Mumbai, or anywhere outside the Northeast, who want to offer Northeast India to their own clients. We work with you on the tour packages and look after the ground operations.",
    fields: [
      { name: "company", label: "Company", placeholder: "Your agency's name", required: true },
      { name: "city", label: "City", placeholder: "Mumbai", required: true },
      {
        name: "interest",
        label: "Services needed",
        placeholder: "Meghalaya group packages, ground handling",
        required: false,
      },
    ],
  },
  {
    id: "guides",
    title: "Local Guides",
    role: "Local guide",
    summary: "Guides who know their own corner of the region and want to host our travellers.",
    description:
      "For guides across the Northeast who know their own place best: its trails, its villages, its stories. Tell us where you guide and which languages you speak.",
    fields: [
      { name: "area", label: "Area", placeholder: "Tawang and Dirang", required: true },
      { name: "languages", label: "Languages", placeholder: "Hindi, English, Monpa", required: false },
      { name: "experience", label: "Experience", placeholder: "6 years, mostly treks", required: false },
    ],
  },
  {
    id: "drivers",
    title: "Drivers & Vehicle Partners",
    role: "Driver / vehicle owner",
    summary: "Local drivers and vehicle owners who want to work on our journeys.",
    description:
      "For local drivers and vehicle owners who want to work with us, whether you drive one car yourself or run several. Tell us what you drive and where you are based.",
    fields: [
      { name: "vehicle", label: "Vehicle", placeholder: "Innova Crysta, 7 seats", required: true },
      { name: "base", label: "Home base", placeholder: "Guwahati", required: true },
      { name: "routes", label: "Routes", placeholder: "Shillong, Cherrapunji, Kaziranga", required: false },
    ],
  },
];

export const partnerProgramme = {
  path: "/partner-with-us/",
  title: "Partner With Us",
  eyebrow: "Join Our Network",
  intro:
    "Every journey we run depends on people who know this region and people who send travellers to it. If you are one of them, we would like to hear from you.",
  seo: {
    title: "Partner With Us: Travel Agencies, Guides & Drivers | Tranquil Trail Travels",
    description:
      "Work with Tranquil Trail Travels in Northeast India. B2B partnerships for travel agencies and tour operators, and collaborations for local guides, drivers and vehicle owners.",
  },
  types,
};

/** First line of every partner message. It is what separates these from
 *  traveller enquiries, which arrive on the same WhatsApp number. */
export const partnerSubject = (type: PartnerType) => `Partner enquiry: ${type.role}`;

/** Prefilled chat for a type. Needs no JavaScript, unlike the form. */
export const partnerWhatsappUrl = (type: PartnerType) =>
  `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `${partnerSubject(type)}\n\nHello! I would like to work with ${siteConfig.name}.`
  )}`;
