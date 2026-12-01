import { renderPageLayout } from "./pageLayout.js";

// Олон баганатай grid layout
export function renderGridPageLayout({ id = "", title = "", subtitle = "", items = [], columns = 3 }) {
  return renderPageLayout({
    id, title, subtitle,
    content: `<div class="grid grid-cols-${columns}">${items.join("")}</div>`,
  });
}
