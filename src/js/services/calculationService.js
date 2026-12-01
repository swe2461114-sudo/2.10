// Цэвэр тооцооны функцүүд (UI-аас хамаарахгүй)
// rows: [{ code, heads }], breeds: breeds.json, params: { hayNorm, days, stockTonnes }
export function computeRow(row, breed, hayNorm, days) {
  const coef = breed?.biology?.["Sheep unit coefficient"];
  const hasCoef = typeof coef === "number";
  const heads = Number(row.heads) || 0;
  const units = hasCoef ? heads * coef : 0;
  const hayDayKg = units * hayNorm;
  return { coef: hasCoef ? coef : null, units, hayDayKg, hayPeriodT: (hayDayKg * days) / 1000 };
}

export function computeTotals(rows, breeds, { hayNorm, days, stockTonnes }) {
  const byCode = new Map(breeds.map((b) => [b.code, b]));
  const lines = rows.map((r) => computeRow(r, byCode.get(r.code), hayNorm, days));

  const heads = rows.reduce((s, r) => s + (Number(r.heads) || 0), 0);
  const units = lines.reduce((s, l) => s + l.units, 0);
  const hayDayKg = lines.reduce((s, l) => s + l.hayDayKg, 0);
  const hayPeriodT = (hayDayKg * days) / 1000;

  return {
    lines, heads, units, hayDayKg, hayPeriodT,
    coveragePct: hayPeriodT > 0 ? (stockTonnes / hayPeriodT) * 100 : null,
    lastsDays: hayDayKg > 0 ? (stockTonnes * 1000) / hayDayKg : null,
  };
}
