import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export const fieldClass =
  "mt-1.5 w-full rounded-xl border border-[#E2E8E4] bg-white px-3 py-2.5 text-sm text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-emerald/25 disabled:bg-canvas";

export function Button({
  children,
  variant = "primary",
  type = "button",
  className = "",
  disabled,
  ...props
}) {
  const styles = {
    primary: "bg-pine text-white hover:bg-forest",
    secondary: "bg-white text-ink border border-[#E2E8E4] hover:border-forest/40 hover:bg-mint/40",
    ghost: "bg-transparent text-forest hover:bg-mint",
    danger: "bg-white text-red-800 border border-red-200 hover:bg-red-50",
    dark: "bg-ink text-white hover:bg-pine",
  };
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Field({ label, hint, error, children }) {
  return (
    <label className="block text-sm">
      <span className="font-semibold text-ink">{label}</span>
      {children}
      {hint && !error ? <span className="mt-1 block text-xs leading-5 text-mute">{hint}</span> : null}
      {error ? <span className="mt-1 block text-xs font-medium text-red-700">{error}</span> : null}
    </label>
  );
}

export function Badge({ children, tone = "mint" }) {
  const tones = {
    mint: "bg-mint text-forest",
    pine: "bg-pine text-white",
    gold: "bg-amber-100 text-amber-950",
    slate: "bg-[#EEF2F0] text-mute",
    red: "bg-red-50 text-red-800",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function statusTone(status) {
  if (status === "Completed" || status === "Approved" || status === "Active") return "mint";
  if (status === "In Progress" || status === "Pending" || status === "Received" || status === "Noted") return "gold";
  if (status === "Rejected" || status === "Deactivated") return "red";
  return "slate";
}

export function Card({ children, className = "" }) {
  return <section className={`rounded-card bg-white p-5 shadow-card ${className}`}>{children}</section>;
}

export function PageHeader({ eyebrow, title, text, actions }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        {eyebrow ? <p className="text-xs font-bold uppercase tracking-[0.16em] text-forest">{eyebrow}</p> : null}
        <h1 className="mt-1 font-sans text-2xl font-extrabold tracking-tight text-ink md:text-[1.7rem]">{title}</h1>
        {text ? <p className="mt-1.5 text-sm leading-6 text-mute">{text}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}

export function SampleNote({ children }) {
  return (
    <p className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">
      {children}
    </p>
  );
}

export function EmptyState({ title, text, action }) {
  return (
    <div className="rounded-card border border-dashed border-[#D5DED8] bg-white px-6 py-12 text-center">
      <h2 className="font-sans text-lg font-bold text-ink">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-mute">{text}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function Modal({ open, title, onClose, children, wide = false }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center" role="presentation">
      <button className="absolute inset-0 bg-ink/40" aria-label="Close dialog" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`relative max-h-[90vh] w-full overflow-auto rounded-card bg-white p-5 shadow-shell ${wide ? "max-w-3xl" : "max-w-lg"}`}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="font-sans text-lg font-extrabold text-ink">{title}</h2>
          <button className="rounded-full p-1 text-mute hover:bg-canvas" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="mb-4 flex gap-1 overflow-x-auto rounded-full bg-white p-1 shadow-card" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={value === tab.id}
          onClick={() => onChange(tab.id)}
          className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold ${
            value === tab.id ? "bg-pine text-white" : "text-mute hover:text-ink"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export function PeriodPicker({ value, onChange }) {
  const options = [
    ["7d", "7 days"],
    ["30d", "30 days"],
    ["6m", "6 months"],
    ["1y", "Year"],
  ];
  return (
    <div className="flex rounded-full bg-canvas p-1" role="group" aria-label="Time period">
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`rounded-full px-2.5 py-1.5 text-xs font-bold sm:px-3 ${
            value === id ? "bg-white text-pine shadow-sm" : "text-mute"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function Ring({ value, label, sub, dark = false, size = 148 }) {
  const radius = 54;
  const circ = 2 * Math.PI * radius;
  const safe = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className={`flex flex-col items-center justify-center ${dark ? "text-white" : "text-ink"}`}>
      <svg width={size} height={size} viewBox="0 0 148 148" role="img" aria-label={`${label} ${safe}%`}>
        <circle cx="74" cy="74" r={radius} fill="none" stroke={dark ? "rgba(255,255,255,0.15)" : "#E7F0E4"} strokeWidth="12" />
        <circle
          cx="74"
          cy="74"
          r={radius}
          fill="none"
          stroke={dark ? "#86EFAC" : "#14532D"}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${(safe / 100) * circ} ${circ}`}
          transform="rotate(-90 74 74)"
        />
        <text x="74" y="70" textAnchor="middle" fontSize="28" fontWeight="800" fill={dark ? "#fff" : "#14532D"}>
          {Math.round(safe)}%
        </text>
        <text x="74" y="90" textAnchor="middle" fontSize="9" fontWeight="700" fill={dark ? "#DCFCE7" : "#64748B"}>
          {label}
        </text>
      </svg>
      {sub ? <p className={`-mt-1 text-center text-xs ${dark ? "text-mint" : "text-mute"}`}>{sub}</p> : null}
    </div>
  );
}

export function Spark({ values = [], dark = false }) {
  const nums = values.map((value) => Number(value) || 0);
  if (nums.length < 2) return null;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const span = max - min || 1;
  const d = nums
    .map((value, index) => {
      const x = (index / (nums.length - 1)) * 72;
      const y = 22 - ((value - min) / span) * 18;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg width="72" height="26" viewBox="0 0 72 26" aria-hidden="true">
      <path d={d} fill="none" stroke={dark ? "#86EFAC" : "#166534"} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function DataTable({ columns, rows, placeholder = "Search this table" }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(null);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let next = rows.filter((row) => {
      if (!q) return true;
      return columns.some((column) => String(column.value(row)).toLowerCase().includes(q));
    });
    if (sort) {
      next = [...next].sort((a, b) => {
        const av = sort.column.value(a);
        const bv = sort.column.value(b);
        const an = Number(av);
        const bn = Number(bv);
        let cmp = 0;
        if (!Number.isNaN(an) && !Number.isNaN(bn) && av !== "" && bv !== "") cmp = an - bn;
        else cmp = String(av).localeCompare(String(bv));
        return sort.dir === "asc" ? cmp : -cmp;
      });
    }
    return next;
  }, [columns, query, rows, sort]);

  return (
    <div>
      <input
        className={`${fieldClass} mb-3 max-w-sm`}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#E7EEE9] text-xs uppercase tracking-wide text-mute">
              {columns.map((column) => (
                <th key={column.key} className="px-3 py-2 font-bold">
                  <button
                    className="inline-flex items-center gap-1"
                    onClick={() =>
                      setSort((current) =>
                        current?.key === column.key
                          ? { key: column.key, column, dir: current.dir === "asc" ? "desc" : "asc" }
                          : { key: column.key, column, dir: "asc" }
                      )
                    }
                  >
                    {column.label}
                    <span aria-hidden="true">{sort?.key === column.key ? (sort.dir === "asc" ? "↑" : "↓") : "↕"}</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-3 py-8 text-center text-mute">
                  Nothing matches that search.
                </td>
              </tr>
            ) : (
              visible.map((row) => (
                <tr key={row.id} className="border-b border-[#F1F5F3] last:border-0">
                  {columns.map((column) => (
                    <td key={column.key} className="px-3 py-3 align-middle text-ink">
                      {column.render ? column.render(row) : column.value(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-mute">
        Showing {visible.length} of {rows.length}
      </p>
    </div>
  );
}

export function CountUp({ value, digits = 0 }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const target = Number(value) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(target);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / 700);
      setShown(target * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return formatShown(shown, digits);
}

function formatShown(value, digits) {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value);
}
