const SUN = {
  Tumakuru: 5.2,
  "Bengaluru Urban": 5.0,
  Ballari: 5.4,
  Mandya: 5.1,
  Shivamogga: 4.9,
  Hassan: 5.0,
  Udupi: 4.7,
  Kalaburagi: 5.4,
};

const FACTOR = {
  Solar: "capacity × local peak sun hours × 365 × 0.78",
  Wind: "capacity × 8,760 hours × an illustrative 28% capacity factor",
  Hydropower: "capacity × 8,760 hours × an illustrative 30% capacity factor, before dry-season reality",
  Biomass: "capacity × 8,760 hours × an illustrative 35% factor on the stated gas-equivalent",
};

export function estimateAnnualKwh(project) {
  const kw = Number(project.capacityKw) || 0;
  if (project.type === "Solar") return kw * (SUN[project.district] || 5) * 365 * 0.78;
  if (project.type === "Wind") return kw * 8760 * 0.28;
  if (project.type === "Hydropower") return kw * 8760 * 0.3;
  if (project.type === "Biomass") return kw * 8760 * 0.35;
  return 0;
}

export function yieldNote(project) {
  return FACTOR[project.type] || "Illustrative yield.";
}

export const YIELD_DISCLAIMER =
  "Yields are estimates from the assumptions above, not meter readings. Wind and hydro factors are illustrative planning figures, not a measured capacity factor for that site.";
