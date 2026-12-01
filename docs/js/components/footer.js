import { t } from "../i18n/i18n.js";
import { GITHUB_URL } from "../config.js";

const pages = [
  { href: "#/overview", key: "overview" },
  { href: "#/search", key: "search" },
  { href: "#/calculation", key: "calculation" },
  { href: "#/books", key: "books" },
  { href: "#/contact", key: "contact" },
];

// Footer-ийг root элемент дотор зурна
export function mountFooter(root) {
  root.innerHTML = `
    <div class="container footer-grid">
      <div>
        <h3>🐑 ${t("nav.brandSpan")} ${t("nav.brand")}</h3>
        <p class="muted">${t("footer.aboutText")}</p>
      </div>
      <div>
        <h3>${t("footer.links")}</h3>
        <ul class="footer-list">
          ${pages.map((p) => `<li><a href="${p.href}">${t("nav." + p.key)}</a></li>`).join("")}
        </ul>
      </div>
      <div>
        <h3>${t("footer.project")}</h3>
        <ul class="footer-list">
          <li>🔗 <a href="${GITHUB_URL}" target="_blank" rel="noopener">${t("footer.source")}</a></li>
          <li>⚙️ ${t("footer.tech")}</li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>${t("footer.copy")}</span>
      <a href="#" id="backToTop">${t("footer.top")}</a>
    </div>`;

  document.getElementById("backToTop")?.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
