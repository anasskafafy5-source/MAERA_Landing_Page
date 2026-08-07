export const contactIntroduction = {
  label: "Contact",
  title: "Begin a conversation.",
  description:
    "For fragrance enquiries, collaborations, or simply to share a thought, we would be pleased to hear from you.",
};

export const contactDetails = [
  {
    label: "Email",
    lines: ["hello@maera.com"],
    href: "mailto:hello@maera.com",
  },
  {
    label: "Phone",
    lines: ["+33 1 84 80 20 26"],
    href: "tel:+33184802026",
  },
  { label: "Maison", lines: ["Paris, France"] },
  { label: "Hours", lines: ["Monday — Friday", "10:00 — 18:00"] },
  {
    label: "Instagram",
    lines: ["@maera.paris"],
    href: "https://www.instagram.com/",
    external: true,
  },
];

export const contactFormLimits = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  subject: { min: 2, max: 150 },
  message: { min: 20, max: 5000 },
};

export const contactEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
