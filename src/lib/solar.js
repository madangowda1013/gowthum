export const PANEL_WATTS = 540;
export const PANEL_SQFT = 25;
export const USABLE_ROOF_SHARE = 0.7;
export const PERFORMANCE_RATIO = 0.78;

export const SUN_HOURS = {
  Bengaluru: 5.0,
  Mysuru: 5.1,
  Mangaluru: 4.8,
  Hubballi: 5.3,
  Belagavi: 5.2,
  Kalaburagi: 5.4,
  Shivamogga: 4.9,
  Tumakuru: 5.2,
  Davanagere: 5.2,
  Ballari: 5.4,
  Udupi: 4.7,
  Hassan: 5.0,
  Mandya: 5.1,
  Raichur: 5.5,
  Vijayapura: 5.4,
  Chitradurga: 5.3,
  Kolar: 5.2,
  "Other / not listed": 5.0,
};

export const KARNATAKA_CITIES = Object.keys(SUN_HOURS);

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

/** Published general-category PM Surya Ghar residential CFA schedule. Not an approval. */
export function estimateCfa(capacityKw) {
  const kw = Math.max(0, Number(capacityKw) || 0);
  const first = Math.min(kw, 2) * 30000;
  const next = Math.max(0, Math.min(kw, 3) - 2) * 18000;
  return Math.round(first + next);
}

export const SOLAR_ASSUMPTIONS = [
  "Peak sun hours are typical annual averages for the selected Karnataka city. They are not a site survey. Other states use 5.0 hours until a local assessment is added.",
  "A performance ratio of 0.78 stands in for heat, inverter, wiring, dust, and mismatch losses.",
  "Each panel in this estimate is 540 W and needs about 25 sq ft. Only 70% of the roof area you enter is treated as usable.",
  "Recommended capacity is the lower of the system sized to your monthly use and the system that fits the roof, rounded to the nearest 0.5 kW, then rebuilt from whole panels.",
  "The subsidy line applies the published PM Surya Ghar general-category schedule: ₹30,000 per kW for the first 2 kW and ₹18,000 per kW for capacity between 2 and 3 kW, capped at ₹78,000. Special-category rates are not used. Karnataka is treated as a general-category state. This is not a sanctioned subsidy.",
  "Savings are calculated only from a tariff supplied by the household. If no tariff is supplied, no rupee savings estimate is produced.",
  "Only generation up to your monthly consumption is counted as bill savings. Exported surplus is not given a value.",
  "No payback or installation-cost estimate is shown because an installer quotation and contract terms are not collected.",
];

export function calculateSolar(input) {
  const tariff = Number(input.tariff) > 0 ? Number(input.tariff) : 0;
  const bill = Number(input.bill) > 0 ? Number(input.bill) : 0;
  let consumption = Number(input.consumption) > 0 ? Number(input.consumption) : 0;
  if (!consumption && bill) consumption = bill / tariff;

  const cityKnown = input.city in SUN_HOURS;
  const sunHours = cityKnown ? SUN_HOURS[input.city] : 5;
  const roof = Number(input.roof) || 0;
  const usable = roof * USABLE_ROOF_SHARE;
  const panelsFit = Math.floor(usable / PANEL_SQFT);
  const roofKw = (panelsFit * PANEL_WATTS) / 1000;
  const specificMonthly = sunHours * 30 * PERFORMANCE_RATIO;
  const loadKw = consumption > 0 ? consumption / specificMonthly : 0;

  if (panelsFit < 1) {
    return {
      ok: false,
      message:
        "The usable roof area is smaller than one 540 W panel. Shared or ground-mounted community solar may be a better fit than a rooftop system on this roof.",
      sunHours,
      tariff,
      consumption,
      panelsFit,
    };
  }

  let target = loadKw > 0 ? Math.min(loadKw, roofKw) : roofKw;
  target = Math.max(0.5, Math.round(target * 2) / 2);
  let panels = Math.round((target * 1000) / PANEL_WATTS);
  panels = Math.min(Math.max(panels, 1), panelsFit);
  const capacityKw = (panels * PANEL_WATTS) / 1000;
  const dailyKwh = capacityKw * sunHours * PERFORMANCE_RATIO;
  const monthlyKwh = dailyKwh * 30;
  const annualKwh = dailyKwh * 365;
  const subsidy = estimateCfa(capacityKw);
  const credited = consumption > 0 ? Math.min(monthlyKwh, consumption) : monthlyKwh;
  const monthlySavings = credited * tariff;
  const limitedByRoof = loadKw > roofKw + 0.05;

  return {
    ok: true,
    sunHours,
    tariff,
    tariffAssumed: !(Number(input.tariff) > 0),
    consumption,
    bill,
    capacityKw,
    panels,
    panelsFit,
    dailyKwh,
    monthlyKwh,
    annualKwh,
    subsidy,
    monthlySavings,
    limitedByRoof,
    loadKw,
    roofKw,
    outsideKarnataka: input.state && input.state !== "Karnataka",
  };
}
