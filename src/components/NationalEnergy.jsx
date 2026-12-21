import { useMemo, useState } from "react";
import { ExternalLink, Download } from "lucide-react";
import { Card, PageHeader } from "@/components/ui";
import { EnergyBars } from "@/components/Charts";
import { downloadCsv } from "@/lib/export";
import { MNRE_PHYSICAL_URL, MNRE_REPORT_DATE, MNRE_VERIFIED_DATE, NATIONAL_MONTHLY_ADDITIONS, NATIONAL_RE } from "@/data/national";
import { formatDate } from "@/lib/format";

const number = (value) => Number(value).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export function NationalEnergySection({ heading = true }) {
  const [period, setPeriod] = useState("cumulative");
  const chartRows = useMemo(() => period === "monthly"
    ? NATIONAL_MONTHLY_ADDITIONS.filter((row) => ["Solar", "Wind"].includes(row.technology)).map((row) => ({ label: row.technology, capacity: row.value }))
    : ["solar", "wind"].map((id) => { const item = NATIONAL_RE.find((row) => row.id === id); return { label: item.title.replace(" power capacity", ""), capacity: item.value }; }), [period]);
  return <div className="space-y-4">
    {heading ? <PageHeader eyebrow="Official data · India" title="Renewable Energy in India" text="Installed electricity generation capacity published by the Ministry of New and Renewable Energy (MNRE). Capacity is not electricity generated."/> : <div><h2 className="text-2xl font-bold">Renewable Energy in India</h2><p className="mt-1 text-sm text-mute">Official MNRE installed capacity. Capacity is not electricity generation.</p></div>}
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">{NATIONAL_RE.map((item) => <Card key={item.id} className="p-4"><div className="flex items-start justify-between gap-2"><span className="rounded-full bg-mint px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-pine">Official data</span><span className="text-[10px] text-mute">India</span></div><p className="mt-4 text-2xl font-extrabold text-ink">{number(item.value)} <span className="text-sm">{item.unit}</span></p><h3 className="mt-1 text-xs font-semibold leading-5 text-mute">{item.title}</h3><p className="mt-3 text-[10px] leading-4 text-mute">Reported {formatDate(item.reported)} · verified {formatDate(item.verified)}</p></Card>)}</div>
    <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <Card><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-bold">Solar and wind capacity</h3><p className="mt-1 text-xs text-mute">Installed MW; interactive bars show the reported values on hover.</p></div><label className="text-xs font-semibold">View<select className="ml-2 rounded-xl border border-[#E7EEE9] bg-white px-3 py-2" value={period} onChange={(event) => setPeriod(event.target.value)}><option value="cumulative">Cumulative capacity</option><option value="monthly">Added during November 2026</option></select></label></div><div className="mt-3"><EnergyBars data={chartRows} dataKey="capacity" color="#166534" unit="MW"/></div><p className="text-xs leading-5 text-mute">The cumulative solar and wind values are components of total renewable capacity. Rooftop solar is included within solar, not an additional total.</p></Card>
      <Card><h3 className="font-bold">November 2026 additions</h3><p className="mt-1 text-xs text-mute">New installed capacity reported for the month, MW.</p><div className="mt-3 space-y-2">{NATIONAL_MONTHLY_ADDITIONS.map((row) => <div key={row.technology} className="flex items-center justify-between rounded-xl bg-canvas px-3 py-2 text-sm"><span>{row.technology}</span><strong>{number(row.value)} {row.unit}</strong></div>)}</div><button type="button" className="mt-4 inline-flex items-center gap-2 rounded-full bg-pine px-4 py-2 text-xs font-bold text-white" onClick={() => downloadCsv("mnre-india-renewable-capacity-2026-11.csv", NATIONAL_RE.map(({ title, value, unit, geography, reported, sourceOrg, sourceUrl, verified, status }) => ({ title, value, unit, geography, reporting_date: reported, source_organization: sourceOrg, source_url: sourceUrl, verification_date: verified, verification_status: status })))}><Download size={14}/> Export national CSV</button></Card>
    </div>
    <Card className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-bold">Source: Ministry of New and Renewable Energy</p><p className="mt-1 text-xs leading-5 text-mute">Reporting date {formatDate(MNRE_REPORT_DATE)} · checked {formatDate(MNRE_VERIFIED_DATE)} · Units distinguish capacity (MW/GW) from generated energy (kWh/MWh).</p></div><a href={MNRE_PHYSICAL_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-forest px-4 py-2 text-xs font-bold text-forest">Official MNRE statistics <ExternalLink size={14}/></a></Card>
  </div>;
}

export function LocalOverview({ users = [], projects = [], energyMonths = [] }) {
  const activeProjects = projects.filter((project) => project.status === "In Progress").length;
  const completedProjects = projects.filter((project) => project.status === "Completed").length;
  const hasEnergy = energyMonths.length > 0;
  const demoOnly = users.some((user) => user.demo) || projects.some((project) => project.classification === "Demonstration");
  const items = [
    ["Registered local accounts", users.length ? number(users.length) : "No verified data available", demoOnly ? "Demo browser records" : "Local app records"],
    ["Active community projects", projects.length ? number(activeProjects) : "No verified data available", demoOnly ? "Demo project records" : "Local app records"],
    ["Completed community projects", projects.length ? number(completedProjects) : "No verified data available", demoOnly ? "Demo project records" : "Local app records"],
    ["Recorded energy generation", hasEnergy ? `${number(energyMonths.reduce((sum, row) => sum + (Number(row.generation) || 0), 0))} kWh` : "No verified data available", hasEnergy ? "Browser records · not metered" : "No verified data"],
    ["Recorded financial savings", "No verified data available", "No verified savings records"],
  ];
  return <Card><div className="flex flex-wrap items-start justify-between gap-2"><div><h2 className="text-xl font-bold">Local dashboard statistics</h2><p className="mt-1 text-xs leading-5 text-mute">Kept separate from national MNRE data. This app currently stores data in this browser, not a connected backend database.</p></div>{demoOnly ? <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-extrabold uppercase text-amber-900">Demonstration data</span> : <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-extrabold uppercase text-slate-700">Local data</span>}</div><div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">{items.map(([title,value,note])=><div key={title} className="rounded-2xl bg-canvas p-3"><p className="text-xs font-semibold text-mute">{title}</p><p className="mt-2 text-lg font-extrabold">{value}</p><p className="mt-1 text-[10px] text-mute">{note}</p></div>)}</div></Card>;
}
