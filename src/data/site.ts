// All facts come from veon/client.json (ids in comments). Nothing here is invented.

export const PHONE_HREF = "tel:+380688667007"; // F-B013
export const PHONE_TEXT = "+38 068 866 70 07"; // F-B013, as shown on the client's site
export const EMAIL = "Family.Park.Residence@gmail.com"; // F-B014
export const ADDRESS = "м. Буча, вул. Коновальця, 49"; // F-B012
export const ROUTE_HREF = "https://www.google.com/maps/dir/?api=1&destination=50.55513,30.18863"; // F-B012
export const HOURS = [
  { days: "ПН–СБ", time: "10:00–18:00" },
  { days: "НД", time: "11:00–17:00" },
]; // F-B015

export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/familypark_company" },
  { name: "Facebook", href: "https://www.facebook.com/people/Familypark-Residence/61566467202028/" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCQKz7l7NbosaAqXEnrZHqBQ" },
]; // socials[0], socials[1], socials[4] — confirmed

export const NAV = [
  { href: "#kvartyry", label: "Квартири" },
  { href: "#budynky", label: "Будинки" },
  { href: "#khid-budivnytstva", label: "Хід будівництва" },
  { href: "#roztashuvannia", label: "Розташування" },
  { href: "#pro-zabudovnyka", label: "Про забудовника" },
  { href: "#kontakty", label: "Контакти" },
];

export const SCALE = { min: 25, max: 166 };
export const pos = (m2: number): number => ((m2 - SCALE.min) / (SCALE.max - SCALE.min)) * 100;

export interface Apartment { rooms: string; from: number; to: number; usd: string; uah: string; plan: string; planAlt: string; planW: number; planH: number; }
// F-B008
export const APARTMENTS: Apartment[] = [
  { rooms: "1-кімнатні", from: 25, to: 63, usd: "37 030", uah: "1.67 млн", plan: "plan-1", planAlt: "Планування 30.84 м², 1-кімнатна квартира", planW: 859, planH: 1378 },
  { rooms: "2-кімнатні", from: 47, to: 70, usd: "61 707", uah: "2.78 млн", plan: "plan-2", planAlt: "Планування 47.6 м², 2-кімнатна квартира", planW: 895, planH: 1253 },
  { rooms: "3-кімнатні", from: 70, to: 107, usd: "87 562", uah: "3.94 млн", plan: "plan-3", planAlt: "Планування 107.17 м², 3-кімнатна квартира, 1 рівень", planW: 977, planH: 1308 },
];

export interface House { type: string; m2: number; usd: string; uah: string; exact?: boolean; img: string; alt: string; w: number; h: number; }
// F-B010, sorted by area
export const HOUSES: House[] = [
  { type: "Квадрохаус", m2: 97, usd: "135 000", uah: "6.08 млн", exact: true, img: "quadro-97", alt: "Квадрохаус 97 м², візуалізація", w: 2028, h: 1140 },
  { type: "Квадрохаус", m2: 119, usd: "140 000", uah: "6.3 млн", img: "quadro-119", alt: "Квадрохаус 119 м², візуалізація", w: 2028, h: 1140 },
  { type: "Таунхаус", m2: 120, usd: "142 000", uah: "6.39 млн", img: "townhouse-120", alt: "Таунхаус 120 м², візуалізація", w: 1920, h: 1072 },
  { type: "Дуплекс", m2: 126, usd: "155 000", uah: "6.98 млн", img: "duplex-126", alt: "Дуплекс 126 м², візуалізація", w: 2028, h: 1140 },
  { type: "Дуплекс", m2: 155, usd: "180 000", uah: "8.1 млн", img: "duplex-155", alt: "Дуплекс 155 м², візуалізація", w: 2028, h: 1140 },
  { type: "Дуплекс", m2: 166, usd: "195 000", uah: "8.78 млн", img: "duplex-166", alt: "Дуплекс 166 м², візуалізація", w: 2028, h: 1140 },
];

export interface Photo { img: string; caption: string; w: number; h: number; widths: number[]; }
// F-B011: photos and captions as published by the client
export const PROGRESS: { id: string; month: string; photos: Photo[] }[] = [
  {
    id: "veresen",
    month: "Вересень 2026",
    photos: [
      { img: "sep-1", caption: "Дуплекс 126 м²", w: 1086, h: 1448, widths: [500, 900] },
      { img: "sep-2", caption: "Дуплекс 126 м²", w: 1086, h: 1448, widths: [400, 700] },
      { img: "sep-3", caption: "Таунхаус 120 м²", w: 1086, h: 1448, widths: [400, 700] },
      { img: "sep-4", caption: "Таунхаус 120 м²", w: 1086, h: 1448, widths: [400, 700] },
    ],
  },
  {
    id: "lypen",
    month: "Липень 2026",
    photos: [
      { img: "jul-1", caption: "Дуплекс 155 м²", w: 2400, h: 1610, widths: [600, 1000, 1400] },
      { img: "jul-2", caption: "Таунхаус 120 м²", w: 2400, h: 1610, widths: [400, 700] },
      { img: "jul-3", caption: "Квадрохаус 97 м²", w: 2400, h: 1610, widths: [400, 700] },
      { img: "jul-4", caption: "Квартирний будинок №1", w: 2400, h: 1610, widths: [400, 700] },
    ],
  },
];

// Infrastructure lines as on the client's site (audit/screens/home-desktop-s04.png)
export const INFRA = [
  "ТРЦ, магазини та сервіси поруч.",
  "Школи, садки й розвиваючі центри.",
  "Медичні центри та стоматології.",
  "Спорт, розваги, ресторани, кіно.",
  "Громадський транспорт і виїзд у напрямку Києва.",
  "Природа поруч із домом.",
];

export const FUTURE = "Розділ у розробці";
