export function Logo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect width="34" height="34" rx="11" fill={light ? "#DCFCE7" : "#14532D"} />
        <path d="M17 7.2l1.5 4.4h4.6l-3.7 2.7 1.4 4.4L17 16.2l-3.8 2.5 1.4-4.4-3.7-2.7h4.6L17 7.2z" fill={light ? "#14532D" : "#EAB308"} />
        <path d="M9 25.2h16M12.2 25.2v-3.4h9.6v3.4" fill="none" stroke={light ? "#14532D" : "#DCFCE7"} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="leading-tight">
        <span className={`block text-sm font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>UrjaSetu</span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.14em] ${light ? "text-mint" : "text-mute"}`}>
          Community energy
        </span>
      </span>
    </span>
  );
}

export function EnergyScene() {
  return (
    <svg viewBox="0 0 640 460" className="h-full w-full" role="img" aria-label="Illustration of a solar home and wind turbines">
      <rect width="640" height="460" rx="28" fill="#E7F0E4" />
      <ellipse cx="470" cy="78" rx="46" ry="18" fill="#F8FBF7" opacity="0.8" />
      <ellipse cx="150" cy="96" rx="70" ry="16" fill="#F8FBF7" opacity="0.7" />
      <path d="M0 330c80-40 140-18 210-28s120-36 190-18 140 8 240-24v200H0V330z" fill="#D7E7D2" />
      <path d="M0 370c90-24 160 10 250-8s150-20 230 6 110 4 160-18v110H0V370z" fill="#C5D9BE" />
      <g transform="translate(430 150)">
        <Turbine />
      </g>
      <g transform="translate(520 128) scale(0.82)">
        <Turbine />
      </g>
      <g transform="translate(360 176) scale(0.7)">
        <Turbine />
      </g>
      <g transform="translate(78 214)">
        <rect x="18" y="78" width="168" height="92" rx="6" fill="#F7FBF6" stroke="#14532D" strokeWidth="2" />
        <path d="M8 82 L102 28 L196 82" fill="#166534" />
        <g fill="#14532D">
          {Array.from({ length: 8 }).map((_, index) => (
            <rect key={index} x={28 + (index % 4) * 36} y={40 + Math.floor(index / 4) * 18} width="28" height="12" rx="1.5" />
          ))}
        </g>
        <rect x="86" y="118" width="28" height="52" rx="2" fill="#14532D" />
        <rect x="40" y="108" width="32" height="24" rx="2" fill="#DCFCE7" stroke="#166534" />
        <rect x="132" y="108" width="32" height="24" rx="2" fill="#DCFCE7" stroke="#166534" />
      </g>
      <g fill="#166534">
        <circle cx="70" cy="300" r="18" />
        <rect x="66" y="300" width="8" height="28" />
        <circle cx="292" cy="312" r="22" />
        <rect x="287" y="312" width="10" height="32" />
        <circle cx="250" cy="328" r="14" />
        <rect x="246" y="328" width="8" height="20" />
      </g>
      <g transform="translate(300 300)">
        <rect x="0" y="20" width="70" height="36" rx="4" fill="#14532D" />
        <rect x="8" y="8" width="16" height="16" fill="#166534" />
        <rect x="28" y="8" width="16" height="16" fill="#166534" />
        <rect x="48" y="8" width="16" height="16" fill="#166534" />
      </g>
    </svg>
  );
}

function Turbine() {
  return (
    <g>
      <rect x="18" y="70" width="6" height="110" rx="3" fill="#1F2937" />
      <circle cx="21" cy="70" r="6" fill="#111827" />
      <g>
        <path d="M21 70 L21 8 Q28 28 21 70" fill="#F8FAF8" stroke="#14532D" />
        <path d="M21 70 L74 96 Q48 86 21 70" fill="#F8FAF8" stroke="#14532D" />
        <path d="M21 70 L-24 108 Q2 86 21 70" fill="#F8FAF8" stroke="#14532D" />
      </g>
    </g>
  );
}

export function PowerFlow({ solar, grid, use, storage }) {
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
      <div className="grid gap-3">
        <FlowNode kicker="Solar" value={`${solar} kW`} text="Sample daily average" />
        <FlowNode kicker="Consumption" value={`${use} kW`} text="Homes and shared loads" />
      </div>
      <svg viewBox="0 0 180 180" className="mx-auto h-40 w-40" aria-hidden="true">
        <path d="M20 36 C80 36 80 90 90 90" fill="none" stroke="#166534" strokeWidth="3" />
        <path d="M20 144 C80 144 80 90 90 90" fill="none" stroke="#10B981" strokeWidth="3" />
        <path d="M160 36 C110 36 100 90 90 90" fill="none" stroke="#64748B" strokeWidth="3" />
        <path d="M160 144 C110 144 100 90 90 90" fill="none" stroke="#14532D" strokeWidth="3" />
        <circle cx="90" cy="90" r="28" fill="#14532D" />
        <path d="M90 76 v10 h8 l-14 22 4-12 h-8 l10-20z" fill="#DCFCE7" />
      </svg>
      <div className="grid gap-3">
        <FlowNode kicker="Grid" value={`${grid} kW`} text="Still imported" />
        <FlowNode kicker="Storage" value={`${storage}%`} text="Sample state of charge" />
      </div>
    </div>
  );
}

function FlowNode({ kicker, value, text }) {
  return (
    <div className="rounded-2xl border border-[#E7EEE9] bg-canvas px-4 py-3">
      <p className="text-xs font-bold uppercase tracking-wide text-mute">{kicker}</p>
      <p className="text-xl font-extrabold text-ink">{value}</p>
      <p className="text-xs text-mute">{text}</p>
    </div>
  );
}

export function PanelRoof({ panels }) {
  const shown = Math.min(panels || 0, 24);
  return (
    <div>
      <div className="rounded-card bg-sage p-4">
        <div className="mx-auto max-w-[280px]">
          <div className="grid grid-cols-4 gap-1.5 rounded-t-xl bg-forest p-3">
            {Array.from({ length: shown }).map((_, index) => (
              <span key={index} className="h-8 rounded-sm bg-pine shadow-inner ring-1 ring-white/20" />
            ))}
          </div>
          <div className="h-3 rounded-b-md bg-[#D7E7D2]" />
        </div>
      </div>
      <p className="mt-2 text-center text-xs text-mute">
        {panels > shown ? `Showing ${shown} of ${panels} panels.` : `${shown} panel${shown === 1 ? "" : "s"} in this estimate.`}
      </p>
    </div>
  );
}

export function ProjectArt({ type }) {
  const tone = {
    Solar: ["#14532D", "#DCFCE7"],
    Wind: ["#134E4A", "#CCFBF1"],
    Hydropower: ["#0C4A6E", "#E0F2FE"],
    Biomass: ["#854D0E", "#FEF3C7"],
  }[type] || ["#14532D", "#DCFCE7"];
  return (
    <svg viewBox="0 0 320 140" className="h-28 w-full rounded-2xl" aria-hidden="true">
      <rect width="320" height="140" fill={tone[1]} />
      <path d="M0 100c40-20 80-8 120-16s80-10 120 4 50 6 80-8v60H0V100z" fill={tone[0]} opacity="0.2" />
      {type === "Wind" ? (
        <g transform="translate(120 18) scale(0.7)">
          <Turbine />
        </g>
      ) : type === "Hydropower" ? (
        <path d="M40 88c30-30 70-10 110-24 30 20 70 8 130-16v36H40V88z" fill={tone[0]} />
      ) : type === "Biomass" ? (
        <g fill={tone[0]}>
          <rect x="128" y="48" width="64" height="52" rx="32" />
          <rect x="154" y="28" width="12" height="24" />
        </g>
      ) : (
        <g>
          <path d="M70 96 L150 58 L230 96" fill={tone[0]} />
          <rect x="92" y="70" width="22" height="14" fill="#EAB308" />
          <rect x="120" y="62" width="22" height="14" fill="#EAB308" />
          <rect x="148" y="70" width="22" height="14" fill="#EAB308" />
          <rect x="176" y="78" width="22" height="14" fill="#EAB308" />
        </g>
      )}
    </svg>
  );
}
