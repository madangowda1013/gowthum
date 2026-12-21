export const MNRE_PHYSICAL_URL = "https://mnre.gov.in/documents/guidelines/physical-achievements-kzN2kTMtQWa?pageTitle=Physical-Achievements";
export const MNRE_REPORT_DATE = "2026-11-30";
export const MNRE_VERIFIED_DATE = "2026-12-21";

// MNRE cumulative installed electricity-generation capacity. This is MW of
// capacity, not electricity generated (kWh/MWh).
export const NATIONAL_RE = [
  { id: "total-re", title: "Total renewable energy capacity", value: 309697.06, unit: "MW", geography: "India", reported: MNRE_REPORT_DATE, sourceOrg: "Ministry of New and Renewable Energy", sourceUrl: MNRE_PHYSICAL_URL, verified: MNRE_VERIFIED_DATE, status: "Official data" },
  { id: "solar", title: "Solar power capacity", value: 180537.42, unit: "MW", geography: "India", reported: MNRE_REPORT_DATE, sourceOrg: "Ministry of New and Renewable Energy", sourceUrl: MNRE_PHYSICAL_URL, verified: MNRE_VERIFIED_DATE, status: "Official data" },
  { id: "wind", title: "Wind power capacity", value: 59769.02, unit: "MW", geography: "India", reported: MNRE_REPORT_DATE, sourceOrg: "Ministry of New and Renewable Energy", sourceUrl: MNRE_PHYSICAL_URL, verified: MNRE_VERIFIED_DATE, status: "Official data" },
  { id: "small-hydro", title: "Small hydropower capacity", value: 5189.26, unit: "MW", geography: "India", reported: MNRE_REPORT_DATE, sourceOrg: "Ministry of New and Renewable Energy", sourceUrl: MNRE_PHYSICAL_URL, verified: MNRE_VERIFIED_DATE, status: "Official data" },
  { id: "rooftop", title: "Grid-connected rooftop solar", value: 38.5, unit: "GW", geography: "India", reported: MNRE_REPORT_DATE, sourceOrg: "Ministry of New and Renewable Energy", sourceUrl: MNRE_PHYSICAL_URL, verified: MNRE_VERIFIED_DATE, status: "Official data" },
];

export const NATIONAL_MONTHLY_ADDITIONS = [
  { technology: "Solar", value: 5990.37, unit: "MW", reported: "2026-11-30" },
  { technology: "Wind", value: 239.35, unit: "MW", reported: "2026-11-30" },
  { technology: "Small hydro", value: 7.5, unit: "MW", reported: "2026-11-30" },
  { technology: "Total RE", value: 6233.58, unit: "MW", reported: "2026-11-30" },
];

export const KARNATAKA_RE = [
  { id: "solar", title: "Solar power", value: 12977.93, unit: "MW" },
  { id: "wind", title: "Wind power", value: 9016.74, unit: "MW" },
  { id: "biopower", title: "Bio power total", value: 1923.77, unit: "MW" },
  { id: "small-hydro", title: "Small hydropower", value: 1284.73, unit: "MW" },
  { id: "large-hydro", title: "Large hydropower", value: 3689.2, unit: "MW" },
  { id: "total", title: "Total renewable capacity", value: 28892.37, unit: "MW" },
].map((row) => ({ ...row, geography: "Karnataka", reported: MNRE_REPORT_DATE, sourceOrg: "Ministry of New and Renewable Energy", sourceUrl: "https://mnre.gov.in/static/uploads/2026/12/fb5e394bea3603090c0ab0d098e5d670.pdf", verified: MNRE_VERIFIED_DATE, status: "Official data" }));
