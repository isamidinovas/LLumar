export const site = {
  name: "LLumar",
  tagline: "Детейлинг, профессиональные пленки и оборудование",
  description:
    "LLumar — студия детейлинга и поставщик профессиональных пленок и оборудования в Кыргызстане.",
  phone: "+996 (551) 035-651",
  phoneHref: "tel:+996551035651",
  email: "info@luxfil.kg",
  address: "г. Бишкек, ул. Анкара, 304",
  hours: "Пн — Пт: 09:00 — 19:00, Сб: 09:00 — 14:00, Вс: выходной",
  hoursLines: [
    "Пн — Пт: 09:00 — 19:00",
    "Сб: 09:00 — 14:00",
    "Вс: выходной",
  ],
  whatsapp: "https://wa.me/996551035651",
  telegram: "https://t.me/luxfil",
  instagram: "https://www.instagram.com/luxfil_kg?igsh=MXhncGh0cDM1OTE1eQ==",
  map: "https://www.openstreetmap.org/export/embed.html?bbox=74.565%2C42.863%2C74.585%2C42.873&layer=mapnik&marker=42.868%2C74.575",
  map2gis: "https://2gis.kg/bishkek/geo/15763234351027757",
};

export const nav = [
  { to: "/services", label: "Услуги" },
  { to: "/llumar", label: "LLumar" },
  { to: "/films", label: "Пленки" },
  { to: "/products", label: "Оборудование" },
  { to: "/projects", label: "Работы" },
  { to: "/about", label: "О компании" },
  { to: "/contacts", label: "Контакты" },
] as const;
