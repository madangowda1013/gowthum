/** Illustrative combined-grid factor, in the range of CEA CO₂ baseline publications. */
export const GRID_FACTOR_KG_PER_KWH = 0.82;

export const CARBON_ASSUMPTIONS = [
  "This estimate covers electricity only. Cooking fuel, travel, food, and construction are outside it.",
  "Grid electricity is multiplied by 0.82 kg CO₂ per kWh, an illustrative Indian grid factor in the range published by the Central Electricity Authority CO₂ Baseline Database. It is not a measurement of your connection.",
  "Renewable units you enter are treated as avoiding that same grid factor. If renewable units exceed consumption, extra units are not counted as negative emissions.",
  "Annual figures simply multiply the month by 12. A real year varies with weather, occupancy, and the monsoon.",
  "Household size is used only to show a per-person share.",
];

export function estimateCarbon({ consumption, renewable, householdSize }) {
  const use = Math.max(0, Number(consumption) || 0);
  const clean = Math.max(0, Number(renewable) || 0);
  const gross = use * GRID_FACTOR_KG_PER_KWH;
  const avoided = Math.min(use, clean) * GRID_FACTOR_KG_PER_KWH;
  const net = Math.max(0, gross - avoided);
  const people = Math.max(1, Number(householdSize) || 1);
  const share = use > 0 ? Math.min(100, (Math.min(clean, use) / use) * 100) : 0;
  return {
    gross,
    avoided,
    net,
    perPerson: net / people,
    annualNet: net * 12,
    annualAvoided: avoided * 12,
    share,
    surplusIgnored: clean > use,
  };
}

export function carbonAdvice(result, inputs) {
  const tips = [];
  const people = Math.max(1, Number(inputs.householdSize) || 1);
  const perPersonUse = (Number(inputs.consumption) || 0) / people;
  if (result.share < 25) {
    tips.push({
      title: "Most of this electricity still comes from the grid",
      body: "A rooftop or community solar estimate is the next useful step. Size it from your bill, not from a neighbour’s system.",
    });
  } else if (result.share < 70) {
    tips.push({
      title: "Renewable use already offsets part of the bill",
      body: "Check whether daytime loads such as pumps, washing, and water heating can move into the solar window before adding more panels.",
    });
  } else {
    tips.push({
      title: "Renewable units cover most of this month’s electricity",
      body: "Keep an eye on dust, shade, and inverter alarms. Generation usually falls quietly before a bill shows it.",
    });
  }
  if (perPersonUse > 100) {
    tips.push({
      title: "Use per person is on the high side",
      body: "Old refrigerators, resistance water heaters, and long air-conditioning hours usually explain a high electricity figure. A star-rated replacement often beats a bigger solar array.",
    });
  } else {
    tips.push({
      title: "Keep the efficient loads efficient",
      body: "LED lamps, a maintained ceiling fan, and a pump that is not leaking remain the cheapest units you never have to generate.",
    });
  }
  tips.push({
    title: "Confirm before you spend",
    body: "Use the solar calculator for an estimate, then ask an empanelled vendor and your ESCOM for a site-specific design. This tracker is not an audit.",
  });
  return tips;
}
