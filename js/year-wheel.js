import { months, allActivitiesId, notionUrl } from "./config.js";

const svg = document.querySelector("svg");
const current = new Date().getMonth();
const selected = new URLSearchParams(location.search).get("month");
const point = (radius, degrees) => [
  180 + radius * Math.cos(degrees * Math.PI / 180),
  180 + radius * Math.sin(degrees * Math.PI / 180),
];

const markup = months.map(({ name, pageId, color }, i) => {
  const start = i * 30 - 105;
  const end = start + 30;
  const [x1, y1] = point(166, start);
  const [x2, y2] = point(166, end);
  const [x3, y3] = point(86, end);
  const [x4, y4] = point(86, start);
  const [tx, ty] = point(127, start + 15);
  const path = `M ${x1} ${y1} A 166 166 0 0 1 ${x2} ${y2} L ${x3} ${y3} A 86 86 0 0 0 ${x4} ${y4} Z`;
  const width = selected === String(i + 1) ? 6 : i === current ? 4 : 2;
  return `<a class="month" href="${notionUrl(pageId)}" target="_top" aria-label="Öppna ${name} i Notion"><title>${name}</title><path d="${path}" fill="${color}" stroke="white" stroke-width="${width}"/><text x="${tx}" y="${ty + 5}" font-size="12" font-weight="650" fill="white" text-anchor="middle">${name.slice(0, 3).toUpperCase()}</text></a>`;
}).join("");

svg.innerHTML = markup + `<a href="${notionUrl(allActivitiesId)}" target="_top" aria-label="Visa alla aktiviteter"><circle cx="180" cy="180" r="83" fill="currentColor" opacity=".06"/><text class="center" x="180" y="170" text-anchor="middle">Alla</text><text class="hint" x="180" y="194" text-anchor="middle">Visa hela året</text></a>`;
