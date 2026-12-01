import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderCalculationInfo } from "../components/calculationInfo.js";
import { renderCalculationTable, renderScenarioOptions, renderBreedOptions, updateCalculation } from "../components/calculationTable.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { getBreeds } from "../services/breedService.js";
import { getFeedRequirements, getRequirementById } from "../services/feedRequirementService.js";
import { t, getLang } from "../i18n/i18n.js";

const DEFAULT_ROWS = [
  { code: "SH-01", heads: 300 }, { code: "GT-01", heads: 200 }, { code: "HO-01", heads: 30 },
  { code: "CT-01", heads: 20 }, { code: "CA-01", heads: 10 },
];

// Хэл солигдож page дахин зурагдсан ч оруулсан утга хадгалагдана
const state = { rows: DEFAULT_ROWS.map((r) => ({ ...r })), scenarioId: "normal", days: 120, hayNorm: 1.5, stock: 100 };

export async function renderCalculationPage() {
  const app = document.getElementById("app");
  const lang = getLang();

  try {
    const [breeds, scenarios] = await Promise.all([getBreeds(), getFeedRequirements()]);

    app.innerHTML = renderPageLayout({
      id: "calculation",
      title: t("calc.title"),
      subtitle: t("calc.subtitle"),
      content: `
        ${renderCalculationInfo()}
        <div class="card calc-form">
          <label class="field"><span>${t("calc.scenario")}</span>
            <select id="scenario" class="input">${renderScenarioOptions(scenarios, state.scenarioId)}</select></label>
          <label class="field"><span>${t("calc.hayNorm")}</span>
            <input id="hayNorm" class="input" type="number" min="0" step="0.1" value="${state.hayNorm}"></label>
          <label class="field"><span>${t("calc.days")}</span>
            <input id="days" class="input" type="number" min="0" value="${state.days}"></label>
          <label class="field"><span>${t("calc.stock")}</span>
            <input id="stock" class="input" type="number" min="0" step="1" value="${state.stock}"></label>
        </div>

        <div class="card">
          <div class="add-row">
            <select id="breedSelect" class="input">${renderBreedOptions(breeds, lang, state.rows.map((r) => r.code))}</select>
            <button id="addBreedBtn" class="btn btn-accent" type="button">＋ ${t("calc.add")}</button>
            <button id="resetBtn" class="btn btn-light" type="button">↺ ${t("calc.reset")}</button>
          </div>
          <div id="calcTable"></div>
        </div>

        <div class="card result-card">
          <h2>${t("calc.resultsTitle")}</h2>
          <div class="kpis kpis-3">
            <div class="kpi"><p>${t("calc.needed")}</p><b id="r-needed">0</b></div>
            <div class="kpi kpi-main"><p>${t("calc.coverage")}</p><b id="r-coverage">—</b></div>
            <div class="kpi"><p>${t("calc.lasts")}</p><b id="r-lasts">—</b></div>
          </div>
          <div class="coverage"><div id="coverageBar" class="coverage-fill"></div></div>
        </div>`,
    });

    const params = () => ({ hayNorm: Number(state.hayNorm) || 0, days: Number(state.days) || 0, stockTonnes: Number(state.stock) || 0 });
    const refresh = () => updateCalculation(state.rows, breeds, params());

    function drawTable() {
      document.getElementById("calcTable").innerHTML = state.rows.length
        ? renderCalculationTable(state.rows, breeds, lang)
        : renderNotification(t("calc.empty"), "warning");
      document.getElementById("breedSelect").innerHTML = renderBreedOptions(breeds, lang, state.rows.map((r) => r.code));
      refresh();
    }

    // Өvлийн төрөл солиход норм, хоног автоматаар солигдоно (JSON-оос)
    document.getElementById("scenario").addEventListener("change", async (e) => {
      const req = await getRequirementById(e.target.value);
      if (!req) return;
      state.scenarioId = req.id;
      state.hayNorm = req.hayKgPerSheepUnitPerDay;
      state.days = req.defaultDays;
      document.getElementById("hayNorm").value = state.hayNorm;
      document.getElementById("days").value = state.days;
      refresh();
    });
    ["hayNorm", "days", "stock"].forEach((id) =>
      document.getElementById(id).addEventListener("input", (e) => { state[id] = e.target.value; refresh(); })
    );

    document.getElementById("addBreedBtn").addEventListener("click", () => {
      const code = document.getElementById("breedSelect").value;
      if (!code) return;
      state.rows.push({ code, heads: 10 });
      drawTable();
    });
    document.getElementById("resetBtn").addEventListener("click", () => {
      Object.assign(state, { rows: DEFAULT_ROWS.map((r) => ({ ...r })), scenarioId: "normal", days: 120, hayNorm: 1.5, stock: 100 });
      renderCalculationPage();
    });

    // Хүснэгтийн event delegation
    const tableRoot = document.getElementById("calcTable");
    tableRoot.addEventListener("input", (e) => {
      if (!e.target.matches(".heads-input")) return;
      const row = state.rows.find((r) => r.code === e.target.dataset.code);
      if (row) row.heads = e.target.value;
      refresh();
    });
    tableRoot.addEventListener("click", (e) => {
      const btn = e.target.closest(".remove-row");
      if (!btn) return;
      state.rows = state.rows.filter((r) => r.code !== btn.dataset.code);
      drawTable();
    });

    drawTable();
  } catch (error) {
    console.error(error);
    app.innerHTML = `<section class="section"><div class="container">${renderNotification(t("search.failed"), "danger")}</div></section>`;
  }
}
