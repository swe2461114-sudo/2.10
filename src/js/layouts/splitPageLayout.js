import { renderPageLayout } from "./pageLayout.js";

// 2 баганатай (зүүн / баруун) layout
export function renderSplitPageLayout({ id = "", title = "", subtitle = "", left = "", right = "", leftClass = "", rightClass = "" }) {
  return renderPageLayout({
    id, title, subtitle,
    content: `
      <div class="split-layout">
        <div class="split-left ${leftClass}">${left}</div>
        <div class="split-right ${rightClass}">${right}</div>
      </div>`,
  });
}
