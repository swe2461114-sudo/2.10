// Дахин ашиглагдах хүснэгтийн skeleton
export function renderTable({ headers = [], bodyHtml = "", footerHtml = "", className = "", id = "" }) {
  return `
    <div class="table-scroll">
      <table ${id ? `id="${id}"` : ""} class="data-table calc-table ${className}">
        <thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
        <tbody>${bodyHtml}</tbody>
        ${footerHtml ? `<tfoot>${footerHtml}</tfoot>` : ""}
      </table>
    </div>`;
}
