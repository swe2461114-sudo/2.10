// provinces.json-ийн row/col дээр үндэслэн tile-grid газрын зургийг src/img/map.svg болгон үүсгэнэ.
import fs from "fs";

const provinces = JSON.parse(fs.readFileSync(new URL("../data/provinces.json", import.meta.url), "utf-8"));
const W = 114, H = 84, GAP = 6, PAD = 10;
const cols = Math.max(...provinces.map((p) => p.col)) + 1;
const rows = Math.max(...provinces.map((p) => p.row)) + 1;
const width = PAD * 2 + cols * (W + GAP) - GAP;
const height = PAD * 2 + rows * (H + GAP) - GAP;

const tiles = provinces.map((p) => {
  const x = PAD + p.col * (W + GAP);
  const y = PAD + p.row * (H + GAP);
  return `  <g class="province region-${p.region}" name="${p.id}" tabindex="0" role="button">
    <rect x="${x}" y="${y}" width="${W}" height="${H}" rx="12" />
    <text x="${x + W / 2}" y="${y + H / 2 + 5}" text-anchor="middle">${p.name.mn}</text>
  </g>`;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
${tiles.join("\n")}
</svg>
`;
fs.mkdirSync(new URL("../img/", import.meta.url), { recursive: true });
fs.writeFileSync(new URL("../img/map.svg", import.meta.url), svg);
console.log(`Generated map.svg: ${provinces.length} provinces (${width}x${height})`);
