import { renderSplitPageLayout } from "../layouts/splitPageLayout.js";
import { renderMap, bindMapEvents } from "../components/map.js";
import { renderInfoModal, bindInfoModalEvents } from "../components/infoModal.js";
import { renderOverviewText } from "../components/overviewText.js";
import { getBreeds } from "../services/breedService.js";
import { getAllLivestock } from "../services/livestockService.js";
import { searchState } from "../fn/searchEvents.js";
import { t, getLang } from "../i18n/i18n.js";

export async function renderOverviewPage() {
  const app = document.getElementById("app");
  const lang = getLang();

  try {
    const [breeds, text] = await Promise.all([getBreeds(), renderOverviewText(lang)]);

    const cards = getAllLivestock().map((a) => `
      <div class="card stat">
        <div class="animal-icon">${a.icon}</div>
        <h3>${a.name[lang]}</h3>
        <p class="stat-num">${a.unit}</p>
        <p class="muted">${t("overview.unitLabel")}</p>
      </div>`).join("");

    app.innerHTML =
      renderSplitPageLayout({
        id: "overview",
        title: t("overview.title"),
        subtitle: t("overview.subtitle"),
        left: renderMap(),
        right: text,
      }) +
      `<section class="section"><div class="container">
         <h2 class="section-title">${t("overview.cardsTitle")}</h2>
         <div class="grid grid-5">${cards}</div>
       </div></section>` +
      renderInfoModal();

    // Modal-оос "Сангаас хайх" дарахад сонгосон кодуудыг хайлтын хуудас руу дамжуулна
    bindInfoModalEvents((codes) => {
      searchState.codes = codes;
      searchState.keyword = "";
      window.location.hash = "#/search";
    });
    await bindMapEvents(breeds, lang);
  } catch (error) {
    console.error(error);
    app.innerHTML = `<section class="section"><div class="container"><div class="notification is-danger">${t("search.failed")}</div></div></section>`;
  }
}
