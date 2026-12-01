import { getTxt } from "../services/txtService.js";
import { escapeHtml } from "../fn/format.js";

// txt.json-оос сонгосон хэлээрх тайлбар текстийг гаргана
export async function renderOverviewText(lang) {
  const txt = await getTxt(lang);
  return `
    <div class="card overview-text">
      <h2>${escapeHtml(txt.aboutTitle)}</h2>
      ${txt.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
    </div>`;
}
