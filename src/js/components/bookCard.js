import { t, getLocalizedValue } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";

export function renderBookCard(book) {
  const isPdf = book.type === "pdf";
  const title = escapeHtml(getLocalizedValue(book.title));
  return `
    <article class="card book-card">
      <div class="book-cover" style="background: linear-gradient(135deg, ${book.color}, #163a69)">
        <span>${book.icon}</span>
        <span class="tag book-type">${t(isPdf ? "books.pdf" : "books.link")}</span>
      </div>
      <h3>${title}</h3>
      <p class="muted">${escapeHtml(getLocalizedValue(book.description))}</p>
      ${isPdf
        ? `<button class="btn btn-primary open-pdf-btn" type="button" data-file="${escapeHtml(book.file)}" data-title="${title}">📖 ${t("books.read")}</button>`
        : `<a class="btn btn-accent" href="${escapeHtml(book.url)}" target="_blank" rel="noopener">${t("books.visit")} ↗</a>`}
    </article>`;
}
