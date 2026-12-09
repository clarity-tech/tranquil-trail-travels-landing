/**
 * The cancellation policy — one source for both renderings.
 *
 * `/cancellation-policy/` (the .astro page) and `/cancellation-policy.md` (its
 * markdown twin) both read from here, so the two cannot disagree about a
 * percentage. That matters more for this page than any other: it is a set of
 * terms a traveller may rely on, and an assistant answering from the .md view
 * must quote the same numbers a person reads on the page.
 *
 * Wording is the owner's. These strings come from the policy document
 * ("Tranquil Trail Travels — Cancellation Policy.pdf") and are deliberately
 * not rewritten into the site's storytelling voice — change a figure or a
 * sentence only when the policy itself changes. The one adaptation is
 * `support`: the PDF says to reach out "via our official website", which is
 * circular on the website itself, so the page offers the real channels instead.
 *
 * The PDF carries no effective date, so none is shown. Do not add a
 * "last updated" line unless the owner supplies the date.
 *
 * The windows are whole days and tile without a gap (35 is in "30–35"; "more
 * than 35" starts at 36), so every possible cancellation lands in exactly one row.
 */
export const cancellationPolicy = {
  title: "Cancellation Policy",
  intro: [
    "We understand that plans may change.",
    "Our cancellation policy is designed to be fair while accounting for commitments made to our local partners.",
  ],
  columns: {
    window: "Time Before Trip Start Date",
    retained: "Amount Retained",
    refund: "Refund Eligibility",
  },
  tiers: [
    { window: "More than 35 days before", retained: "0%", refund: "100% refund (Full refund)" },
    { window: "30–35 days before", retained: "25%", refund: "75% refund of paid amount" },
    { window: "25–29 days before", retained: "50%", refund: "50% refund of paid amount" },
    { window: "20–24 days before", retained: "75%", refund: "25% refund of paid amount" },
    { window: "0–19 days before", retained: "100%", refund: "0% (No refund)" },
  ],
  partnerNote:
    "This cancellation policy reflects the terms of most of our homestay and hotel partners. In case of cancellation, we will liaise with vendors to secure the best possible refund or credit voucher. While we cannot guarantee refunds, we promise to make every effort to assist you.",
  changeNote:
    "Please note that this cancellation policy is subject to change and may vary during peak travel periods, including the Christmas and Dussehra holidays and major local festivals such as the Hornbill Festival.",
  support: {
    heading: "Guest Support & Enquiries",
    body: "For cancellation requests, trip modifications, or further clarification on your booking terms, please reach out to us — WhatsApp is the fastest way.",
    whatsappMessage: "Hello! I have a question about cancelling or changing a booking.",
  },
  seo: {
    title: "Cancellation Policy — Tranquil Trail Travels",
    description:
      "Our cancellation and refund schedule: full refund more than 35 days before your trip start date, tapering to no refund within 19 days. Terms, partner policies and peak-period notes.",
  },
} as const;
