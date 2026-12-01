import { renderGridPageLayout } from "../layouts/gridPageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { renderBookCard } from "../components/bookCard.js";
import { renderPdfModal, bindPdfModalEvents } from "../components/pdfModal.js";
import { getBooks } from "../services/bookService.js";
import { t } from "../i18n/i18n.js";

export async function renderBooksPage() {
  const app = document.getElementById("app");
  try {
    const books = await getBooks();
    app.innerHTML =
      renderGridPageLayout({
        id: "books",
        title: t("books.title"),
        subtitle: t("books.subtitle"),
        items: books.map(renderBookCard),
        columns: 3,
      }) + renderPdfModal();
    bindPdfModalEvents();
  } catch (error) {
    console.error(error);
    app.innerHTML = `<section class="section"><div class="container">${renderNotification(t("search.failed"), "danger")}</div></section>`;
  }
}
