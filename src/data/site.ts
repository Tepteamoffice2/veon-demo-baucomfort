// Facts from veon/client.json (S-F ids in comments). One place for every contact and link.
const mapUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const email = "baucomfortbk@gmail.com";
export const mailto = (subject?: string) => `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const phone = {
  href: "tel:+380675556655",
  full: "+38\u00a0(067)\u00a0555\u00a066\u00a055",
  short: "067\u00a0555\u00a066\u00a055",
};

export const socials = {
  instagram: "https://www.instagram.com/baucomfort/",
  facebook: "https://www.facebook.com/baucomfort.if",
  libertyInstagram: "https://www.instagram.com/liberty.gardens.if/",
};

export const nav = [
  { id: "liberty", label: "Liberty Gardens" },
  { id: "crystal", label: "Crystal Hills" },
  { id: "progress", label: "Хід будівництва" },
  { id: "documents", label: "Документи" },
  { id: "contacts", label: "Контакти" },
];

export const futureNote = "Розділ у розробці";

/** S-F021 */
export const flats = [
  { area: 68.5, label: "68,5\u00a0м²", rooms: "3\u00a0кімнати" },
  { area: 74.6, label: "74,6\u00a0м²", rooms: "2\u00a0кімнати" },
  { area: 84.4, label: "84,4\u00a0м²", rooms: "3\u00a0кімнати" },
];

/** S-F022: tiers show the kind of work (frame, windows, facade), not a percentage. */
export const sections = [
  { n: 1, tiers: 3, work: "Завершуються фасадні роботи" },
  { n: 2, tiers: 2, work: "На нижніх поверхах встановлено вікна" },
  { n: 3, tiers: 1, work: "Зводять каркас" },
];

/** S-F024 */
export const suites = [
  { name: "Stone suite", min: 27, max: 30, area: "27–30\u00a0м²", price: "5\u00a0500\u00a0$" },
  { name: "Glow suite", min: 40, max: 52, area: "40–52\u00a0м²", price: "4\u00a0800\u00a0$" },
  { name: "Crystal suite", min: 55, max: 70, area: "55–70\u00a0м²", price: "4\u00a0600\u00a0$" },
  { name: "Sky terrace suite", min: 71, max: 86, area: "71–86\u00a0м²", extra: "з\u00a0терасами", price: "4\u00a0400\u00a0$" },
  { name: "Crystal residence", min: 88, max: 88, area: "88\u00a0м²", price: "4\u00a0400\u00a0$" },
  { name: "Grand residence", min: 127, max: 127, area: "127\u00a0м²", price: "4\u00a0400\u00a0$" },
];

/** S-F001, S-F003, S-F015 */
export const documents = [
  { value: "41191871", note: "Код ЄДРПОУ ТОВ «БАУКОМФОРТ»", copy: "код ЄДРПОУ" },
  { value: "26.04.2017", note: "Дата початку дії будівельної ліцензії" },
  { value: "ІУ012250327912", note: "Дозвіл на будівництво Crystal Hills, зареєстровано 09.04.2025, статус «Діючий»", copy: "номер дозволу" },
];

export const objects = [
  { name: "Liberty Gardens", status: "будується" },
  { name: "Crystal Hills", status: "будується" },
  { name: "Park Residence", status: "продано" },
];

export const places = [
  { name: "Офіс", lines: ["вул. Мазепи, 160А", "1-й\u00a0поверх, Івано-Франківськ"], map: mapUrl("вулиця Гетьмана Мазепи, 160А, Івано-Франківськ") },
  { name: "Liberty Gardens", lines: ["вул. Селянська, 14", "Івано-Франківськ"], map: mapUrl("вулиця Селянська, 14, Івано-Франківськ") },
  { name: "Crystal Hills", lines: ["урочище Вишні", "Поляниця, Буковель"], map: mapUrl("Crystal Hills, Поляниця, Івано-Франківська область") },
];

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BAU Comfort",
  legalName: "ТОВ «БАУКОМФОРТ»",
  identifier: { "@type": "PropertyValue", name: "ЄДРПОУ", value: "41191871" },
  foundingDate: "2017-03-03",
  telephone: "+380675556655",
  email,
  address: { "@type": "PostalAddress", streetAddress: "вул. Мазепи, 160А, 1-й поверх", addressLocality: "Івано-Франківськ", addressCountry: "UA" },
  sameAs: [socials.instagram, socials.facebook],
};
