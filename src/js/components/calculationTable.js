import { escapeHtml } from "../fn/format.js";
import { t, getLocalizedValue } from "../i18n/i18n.js";
import { renderTable } from "../layouts/tableLayout.js";
import { getBreedCode, getBreedName, getSheepUnit } from "../fn/breedGetters.js";
import { computeTotals } from "../services/calculationService.js";

const fmt = (n, d = 1) => Number(n.toFixed(d)).toLocaleString("en-US");

export function renderScenarioOptions(scenarios, selectedId) {
  return scenarios
    .map((s) => `<option value="${escapeHtml(s.id)}" ${s.id === selectedId ? "selected" : ""}>${escapeHtml(getLocalizedValue(s.scenario))}</option>`)
    .join("");
}

export function renderBreedOptions(breeds, lang, usedCodes) {
  return breeds
    .filter((b) => !usedCodes.includes(getBreedCode(b)))
    .map((b) => `<option value="${escapeHtml(getBreedCode(b))}">${b.icon} ${escapeHtml(getBreedName(b, lang))}</option>`)
    .join("");
}

function renderRow(row, breed, lang) {
  const coef = getSheepUnit(breed);
  const code = escapeHtml(getBreedCode(breed));
  return `
    <tr data-code="${code}">
      <td>${breed.icon} ${escapeHtml(getBreedName(breed, lang))}</td>
      <td><input class="input heads-input" type="number" min="0" data-code="${code}" value="${Number(row.heads) || 0}"></td>
      <td>${coef === null ? `<span class="muted" title="${t("calc.noCoef")}">—</span>` : coef}</td>
      <td class="c-units">0</td>
      <td class="c-hayday">0</td>
      <td class="c-hayperiod">0</td>
      <td><button class="btn btn-light remove-row" type="button" data-code="${code}" aria-label="${t("calc.remove")}">✕</button></td>
    </tr>`;
}

export function renderCalculationTable(rows, breeds, lang) {
  const byCode = new Map(breeds.map((b) => [b.code, b]));
  const body = rows.length
    ? rows.map((r) => renderRow(r, byCode.get(r.code), lang)).join("")
    : `<tr><td colspan="7" class="muted center">${t("calc.empty")}</td></tr>`;

  const footer = `
    <tr class="total-row">
      <td>${t("calc.total")}</td>
      <td id="t-heads">0</td><td></td>
      <td id="t-units">0</td><td id="t-hayday">0</td><td id="t-hayperiod">0</td><td></td>
    </tr>`;

  return renderTable({
    headers: [t("calc.breed"), t("calc.heads"), t("calc.coef"), t("calc.units"), t("calc.hayDay"), t("calc.hayPeriod"), ""],
    bodyHtml: body,
    footerHtml: footer,
  });
}

// DOM дахь тоон утгуудыг state-ээс дахин тооцоолж шинэчилнэ (input focus алдахгүй)
export function updateCalculation(rows, breeds, params) {
  const r = computeTotals(rows, breeds, params);

  rows.forEach((row, i) => {
    const tr = document.querySelector(`tr[data-code="${row.code}"]`);
    if (!tr) return;
    tr.querySelector(".c-units").textContent = fmt(r.lines[i].units);
    tr.querySelector(".c-hayday").textContent = fmt(r.lines[i].hayDayKg);
    tr.querySelector(".c-hayperiod").textContent = fmt(r.lines[i].hayPeriodT, 2);
  });

  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set("t-heads", fmt(r.heads, 0));
  set("t-units", fmt(r.units));
  set("t-hayday", fmt(r.hayDayKg));
  set("t-hayperiod", fmt(r.hayPeriodT, 2));

  set("r-needed", fmt(r.hayPeriodT, 2));
  set("r-coverage", r.coveragePct === null ? "—" : `${r.coveragePct.toFixed(2)}%`);
  set("r-lasts", r.lastsDays === null ? "—" : fmt(r.lastsDays, 0));

  const bar = document.getElementById("coverageBar");
  if (bar) {
    const pct = r.coveragePct === null ? 0 : Math.min(100, r.coveragePct);
    bar.style.width = `${pct}%`;
    bar.classList.toggle("is-ok", r.coveragePct !== null && r.coveragePct >= 100);
  }
  return r;
}
