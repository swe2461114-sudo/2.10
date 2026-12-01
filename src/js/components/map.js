import { loadMapSvg, getProvinces, getBreedsByProvince } from "../services/mapService.js";
import { openModal, renderModalBreedList } from "./infoModal.js";
import { t } from "../i18n/i18n.js";

export const REGION_COLORS = { west: "#8fb4d9", khangai: "#6f9d6b", north: "#4f8f8f", central: "#e0b45a", gobi: "#d9a27a", east: "#a98cc4" };

export function renderMap() {
  return `
    <div class="map-wrap">
      <p class="muted center">${t("overview.mapHint")}</p>
      <div id="svg-container" class="svg-container"></div>
      <ul class="legend">
        ${Object.entries(REGION_COLORS).map(([k, c]) => `<li><span class="swatch" style="background:${c}"></span>${t("regions." + k)}</li>`).join("")}
      </ul>
    </div>`;
}

// Газрын зургийг ачаалж, аймаг дээр click event холбоно
export async function bindMapEvents(breeds, lang) {
  const container = document.getElementById("svg-container");
  if (!container) return;

  const [svg, provinces] = await Promise.all([loadMapSvg(), getProvinces()]);
  container.innerHTML = svg;

  // Tile бүрийн өнгө, хэлээрх шошго
  container.querySelectorAll("g[name]").forEach((g) => {
    const province = provinces.find((p) => p.id === g.getAttribute("name"));
    if (!province) return;
    g.querySelector("rect").setAttribute("fill", REGION_COLORS[province.region]);
    g.querySelector("text").textContent = province.name[lang];

    const open = () => {
      const list = getBreedsByProvince(provinces, breeds, province.id);
      openModal({
        title: `${province.name[lang]} ${t("modal.province")} · ${t("regions." + province.region)}`,
        content: renderModalBreedList(list, lang),
      });
    };
    g.addEventListener("click", open);
    g.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open()));
  });
}
