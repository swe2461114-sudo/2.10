import { escapeHtml } from "../fn/format.js";
import { t, getLocalizedValue } from "../i18n/i18n.js";

let bound = false;
let onSearchCallback = () => {};

export function renderInfoModal() {
  return `
    <div class="modal" id="infoModal">
      <div class="modal-bg" id="infoModalBg"></div>
      <div class="modal-card">
        <header class="modal-head">
          <p class="modal-title" id="infoModalTitle"></p>
          <button class="btn btn-light" id="infoModalClose" type="button" aria-label="${t("modal.close")}">✕</button>
        </header>
        <section class="modal-body"><div id="infoModalContent"></div></section>
        <footer class="modal-foot">
          <span id="selectedCount" class="tag">0 ${t("modal.selected")}</span>
          <div class="modal-actions">
            <button class="btn btn-light" id="clearBreedsBtn" type="button">${t("modal.clear")}</button>
            <button class="btn btn-light" id="selectAllBreedsBtn" type="button">${t("modal.selectAll")}</button>
            <button class="btn btn-primary" id="searchSelectedBtn" type="button">🔍 ${t("modal.search")}</button>
          </div>
        </footer>
      </div>
    </div>`;
}

// Аймгийн үүлдрүүдийг checkbox жагсаалт болгоно
export function renderModalBreedList(breeds, lang) {
  if (!breeds.length) return `<p class="muted">${t("modal.noData")}</p>`;
  return `
    <p class="muted">${t("modal.breedsIn")}:</p>
    ${breeds.map((b) => `
      <label class="app-sublist-item breed-check">
        <input type="checkbox" class="overview-breed-checkbox" value="${escapeHtml(b.code)}">
        <span>${b.icon} ${escapeHtml(getLocalizedValue(b.name))}</span>
        <small class="muted">${escapeHtml(b.code)}</small>
      </label>`).join("")}`;
}

const modal = () => document.getElementById("infoModal");
const boxes = () => [...document.querySelectorAll(".overview-breed-checkbox")];

function updateCount() {
  const n = boxes().filter((b) => b.checked).length;
  document.getElementById("selectedCount").textContent = `${n} ${t("modal.selected")}`;
}

export function openModal({ title, content }) {
  document.getElementById("infoModalTitle").textContent = title;
  document.getElementById("infoModalContent").innerHTML = content;
  modal().classList.add("is-active");
  document.body.style.overflow = "hidden";
  updateCount();
}

export function closeModal() {
  modal()?.classList.remove("is-active");
  document.body.style.overflow = "";
}

export function bindInfoModalEvents(onSearch) {
  onSearchCallback = onSearch;
  if (bound) return; // document listener-ыг нэг л удаа холбоно
  bound = true;

  document.addEventListener("click", (e) => {
    if (e.target.closest("#infoModalClose") || e.target.closest("#infoModalBg")) return closeModal();
    if (e.target.closest("#clearBreedsBtn")) { boxes().forEach((b) => (b.checked = false)); return updateCount(); }
    if (e.target.closest("#selectAllBreedsBtn")) { boxes().forEach((b) => (b.checked = true)); return updateCount(); }
    if (e.target.closest("#searchSelectedBtn")) {
      const codes = boxes().filter((b) => b.checked).map((b) => b.value);
      if (!codes.length) return;
      closeModal();
      onSearchCallback(codes);
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target.matches(".overview-breed-checkbox")) updateCount();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal()?.classList.contains("is-active")) closeModal();
  });
}
