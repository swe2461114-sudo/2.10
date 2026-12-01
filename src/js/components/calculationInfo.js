import { t } from "../i18n/i18n.js";

export function renderCalculationInfo() {
  return `
    <div class="notification is-info calc-info">
      <strong>ℹ️ ${t("calc.infoTitle")}</strong>
      <ul>
        <li>${t("calc.info1")}</li>
        <li>${t("calc.info2")}</li>
        <li>${t("calc.info3")}</li>
      </ul>
    </div>`;
}
