export function sumBy(rows, key) {
  return rows.reduce((total, row) => total + (Number(row[key]) || 0), 0);
}

export function buildSeries(months, period) {
  const rows = months || [];
  if (!rows.length) return [];
  if (period === "1y") return rows.map(withSavings);
  if (period === "6m") return rows.slice(-6).map(withSavings);
  const last = rows[rows.length - 1];
  const count = period === "7d" ? 7 : 30;
  const labels =
    period === "7d"
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : Array.from({ length: 30 }, (_, i) => String(i + 1));
  const monthFactor = count === 7 ? 7 / 30 : 1;
  return labels.slice(0, count).map((label, index) => {
    const wave = 0.84 + ((index * 37) % 10) / 30;
    const share = (monthFactor * wave) / count;
    return withSavings({
      label,
      generation: last.generation * share,
      consumption: last.consumption * share,
      solar: last.solar * share,
      adoption: last.adoption,
    });
  });
}

function withSavings(row) {
  return {
    ...row,
    savings: Math.round((Number(row.solar) || 0) * 8),
    generation: Math.round(row.generation),
    consumption: Math.round(row.consumption),
    solar: Math.round(row.solar),
  };
}

export function co2Tonnes(kwh) {
  return ((Number(kwh) || 0) * 0.82) / 1000;
}
