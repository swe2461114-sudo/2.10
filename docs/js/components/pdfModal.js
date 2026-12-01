import { t } from "../i18n/i18n.js";

let bound = false;

export function renderPdfModal() {
  return `
    <div class="modal" id="pdfModal">
      <div class="modal-bg" id="pdfModalBg"></div>
      <div class="modal-card pdf-card">
        <header class="modal-head">
          <p class="modal-title" id="pdfModalTitle"></p>
          <a class="btn btn-light" id="pdfNewTab" target="_blank" rel="noopener">↗ ${t("books.newTab")}</a>
          <a class="btn btn-light" id="pdfDownload" download>⬇ ${t("books.download")}</a>
          <button class="btn btn-light" id="pdfClose" type="button" aria-label="${t("books.close")}">✕</button>
        </header>
        <div class="pdf-body">
          <iframe id="pdfFrame" title="PDF" src="about:blank"></iframe>
          <p class="muted center pdf-fallback">${t("books.pdfFallback")}</p>
        </div>
      </div>
    </div>`;
}

const el = () => document.getElementById("pdfModal");

function openPdf(file, title) {
  document.getElementById("pdfModalTitle").textContent = title;
  document.getElementById("pdfFrame").src = file;
  document.getElementById("pdfNewTab").href = file;
  document.getElementById("pdfDownload").href = file;
  el().classList.add("is-active");
  document.body.style.overflow = "hidden";
}

function closePdf() {
  el()?.classList.remove("is-active");
  const frame = document.getElementById("pdfFrame");
  if (frame) frame.src = "about:blank";
  document.body.style.overflow = "";
}

export function bindPdfModalEvents() {
  if (bound) return;
  bound = true;
  document.addEventListener("click", (e) => {
    const open = e.target.closest(".open-pdf-btn");
    if (open) return openPdf(open.dataset.file, open.dataset.title);
    if (e.target.closest("#pdfClose") || e.target.closest("#pdfModalBg")) closePdf();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && el()?.classList.contains("is-active")) closePdf();
  });
}
