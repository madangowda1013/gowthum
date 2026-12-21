import { useState } from "react";
import { ExternalLink, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Card, PageHeader, fieldClass } from "@/components/ui";
import { PROJECT_STATUSES, PROJECT_TYPES } from "@/data/projects";

const governmentLinks = [
  ["PM Surya Ghar: Muft Bijli Yojana", "Residential rooftop solar information and current application status.", "https://pmsuryaghar.gov.in/"],
  ["PM-KUSUM", "Official agriculture solar scheme information.", "https://pmkusum.mnre.gov.in/"],
  ["KREDL", "Karnataka renewable energy agency notices and programme information.", "https://kredl.karnataka.gov.in/"],
  ["MNRE capacity statistics", "Official national renewable energy installed capacity reports.", "https://mnre.gov.in/documents/guidelines/physical-achievements-kzN2kTMtQWa"],
];

export function DashboardInfo({ scope = "app" }) {
  const { projects } = useApp();
  const projectUrl = scope === "admin" ? "/admin/projects" : scope === "app" ? "/app/projects" : "/projects";
  const schemeUrl = scope === "admin" ? "/admin/schemes" : scope === "app" ? "/app/schemes" : "/schemes";
  return <div className="space-y-4">
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-bold">Official government information</h2><p className="mt-1 max-w-3xl text-sm leading-6 text-mute">Use these official sources for scheme rules and applications. Scheme details can change; confirm current eligibility and application availability before acting.</p></div><Link to={schemeUrl} className="rounded-full bg-pine px-4 py-2 text-xs font-bold text-white">Scheme directory</Link></div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">{governmentLinks.map(([title, text, url]) => <a key={title} href={url} target="_blank" rel="noreferrer" className="rounded-2xl bg-canvas p-4 hover:bg-mint"><span className="flex items-center justify-between gap-2 text-sm font-bold">{title}<ExternalLink size={15} className="shrink-0 text-forest" /></span><span className="mt-1 block text-xs leading-5 text-mute">{text}</span></a>)}</div>
    </Card>
    <Card>
      <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-xl font-bold">Community project register</h2><p className="mt-1 text-xs leading-5 text-mute">{projects.length} local browser records. Seeded projects are demonstrations; they are not verified government projects.</p></div><Link to={projectUrl} className="text-xs font-bold text-forest underline">{scope === "admin" ? "Manage projects" : "View all projects"} →</Link></div>
      <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[620px] text-left text-xs"><thead><tr className="border-b text-mute">{["Project","Technology","Location","Capacity","Status","Record type"].map((label) => <th key={label} className="px-2 py-3">{label}</th>)}</tr></thead><tbody>{projects.slice(0, 8).map((project) => <tr key={project.id} className="border-b last:border-0"><td className="px-2 py-3 font-bold"><Link to={`${projectUrl}/${project.id}`} className="text-forest hover:underline">{project.name}</Link></td><td className="px-2 py-3">{project.type}</td><td className="px-2 py-3">{project.location}</td><td className="px-2 py-3">{Number(project.capacityKw || 0).toLocaleString()} kW</td><td className="px-2 py-3">{project.status}</td><td className="px-2 py-3">Demonstration / local record</td></tr>)}</tbody></table></div>
      <p className="mt-3 text-[11px] leading-5 text-mute">Government project source: <a className="font-bold text-forest underline" href="https://mnre.gov.in/documents/reports/state-wise-renewable-energy-installed-capacity-MTOyQjMtQWa" target="_blank" rel="noreferrer">MNRE state-wise capacity reporting</a>. National capacity data does not verify individual local projects.</p>
    </Card>
  </div>;
}

export function AdminOverview() {
  const { users, projects, leads, suggestions, wastage, energyMonths } = useApp();
  const active = projects.filter((project) => project.status === "In Progress").length;
  const complete = projects.filter((project) => project.status === "Completed").length;
  const pending = suggestions.filter((item) => item.status === "Pending").length;
  const cards = [["Accounts", users.length, "Browser records"], ["Active projects", active, "In progress"], ["Completed projects", complete, "Demonstration records"], ["Solar enquiries", leads.length, "Saved locally"], ["Pending suggestions", pending, "Need review"], ["Energy periods", energyMonths.length, "Sample series"]];
  return <div className="space-y-5"><PageHeader eyebrow="Admin desk" title="Administration overview" text="Review local portal activity, official references, and community project records from one place."/><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{cards.map(([title, value, note]) => <Card key={title}><p className="text-xs font-semibold text-mute">{title}</p><p className="mt-2 text-3xl font-extrabold">{value}</p><p className="mt-1 text-[10px] text-mute">{note}</p></Card>)}</div><p className="rounded-xl bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-950">These counts come from browser-local demonstration records, not a connected production database. No verified financial savings are recorded.</p><DashboardInfo scope="admin"/><Card><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-bold">Operations queue</h2><p className="mt-1 text-xs text-mute">Waste reports and project suggestions saved locally.</p></div><div className="flex gap-4 text-xs"><span>{suggestions.length} suggestions</span><span>{wastage.length} wastage notes</span></div></div></Card></div>;
}

export function AdminProjectManagement() {
  const { projects, addProject, updateProject, deleteProject } = useApp();
  const [error, setError] = useState("");
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (!values.name.trim() || !values.location.trim()) { setError("Enter a project name and location."); return; }
    await addProject({ ...values, classification: "Community-submitted", progress: Number(values.progress) || 0, capacityKw: Number(values.capacityKw) || 0 });
    form.reset(); setError("");
  }
  return <div className="space-y-4"><PageHeader eyebrow="Local browser records" title="Project management" text="Update project status, add a community-submitted record, or remove a local entry. These actions do not verify or publish projects with government agencies."/><Card><h2 className="font-bold">Add a community project</h2><form className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" onSubmit={submit}><input name="name" required placeholder="Project name" className={fieldClass}/><input name="location" required placeholder="Location" className={fieldClass}/><select name="type" className={fieldClass}>{PROJECT_TYPES.map((type) => <option key={type}>{type}</option>)}</select><input name="capacityKw" type="number" min="0" placeholder="Capacity (kW)" className={fieldClass}/><select name="status" className={fieldClass}>{PROJECT_STATUSES.map((status) => <option key={status}>{status}</option>)}</select><input name="households" type="number" min="0" placeholder="Households (optional)" className={fieldClass}/><input name="summary" placeholder="Short project summary" className={fieldClass+" sm:col-span-2"}/><button className="inline-flex items-center justify-center gap-2 rounded-full bg-pine px-4 py-2 text-xs font-bold text-white"><Plus size={14}/> Add record</button></form>{error&&<p role="alert" className="mt-2 text-xs text-red-700">{error}</p>}</Card><Card><div className="overflow-x-auto"><table className="w-full min-w-[780px] text-left text-xs"><thead><tr className="border-b text-mute">{["Project","Location","Technology","Capacity","Status","Actions"].map((label) => <th key={label} className="p-3">{label}</th>)}</tr></thead><tbody>{projects.map((project) => <tr key={project.id} className="border-b last:border-0"><td className="p-3 font-bold">{project.name}<span className="ml-2 rounded-full bg-amber-100 px-2 py-1 text-[9px] text-amber-900">Demo / local</span></td><td className="p-3">{project.location}</td><td className="p-3">{project.type}</td><td className="p-3">{Number(project.capacityKw || 0).toLocaleString()} kW</td><td className="p-3"><select aria-label={`Status for ${project.name}`} className="rounded-lg border border-[#E7EEE9] px-2 py-1" value={project.status} onChange={(event) => updateProject(project.id, { status: event.target.value })}>{PROJECT_STATUSES.map((status) => <option key={status}>{status}</option>)}</select></td><td className="p-3"><button aria-label={`Delete ${project.name}`} className="inline-flex items-center gap-1 text-red-700" onClick={() => { if (window.confirm(`Delete ${project.name} from this browser?`)) deleteProject(project.id); }}><Trash2 size={14}/> Delete</button></td></tr>)}</tbody></table></div><p className="mt-3 text-xs text-mute">Owner, commissioning date, and verified government source are unavailable for these demo records.</p></Card></div>;
}

export function AdminSchemeManagement() {
  const { schemes, updateScheme } = useApp();
  return <div className="space-y-4"><PageHeader eyebrow="Source-linked content" title="Government scheme management" text="Review source links and summaries. Updates are stored in this browser and are not official government edits."/><div className="grid gap-4 lg:grid-cols-2">{schemes.map((scheme) => <SchemeEditor key={scheme.id} scheme={scheme} onSave={(patch) => updateScheme(scheme.id, patch)}/>)}</div></div>;
}

function SchemeEditor({ scheme, onSave }) {
  const [saved, setSaved] = useState(false);
  return <Card><div className="flex items-start justify-between gap-2"><div><span className="rounded-full bg-canvas px-2 py-1 text-[10px] font-bold text-mute">{scheme.level}</span><h2 className="mt-2 font-bold">{scheme.name}</h2></div><span className={`rounded-full px-2 py-1 text-[10px] font-bold ${scheme.verified ? "bg-mint text-pine" : "bg-amber-100 text-amber-900"}`}>{scheme.verified ? "Source marked reviewed" : "Needs review"}</span></div><form className="mt-3 space-y-3" onSubmit={(event) => { event.preventDefault(); const values = Object.fromEntries(new FormData(event.currentTarget)); onSave({ summary: values.summary, officialUrl: values.officialUrl, verified: values.verified === "true" }); setSaved(true); }}><label className="block text-xs font-bold">Portal summary<textarea name="summary" rows="3" defaultValue={scheme.summary} className={fieldClass+" mt-1"}/></label><label className="block text-xs font-bold">Official source URL<input name="officialUrl" type="url" defaultValue={scheme.officialUrl} className={fieldClass+" mt-1"}/></label><label className="block text-xs font-bold">Source review status<select name="verified" defaultValue={String(Boolean(scheme.verified))} className={fieldClass+" mt-1"}><option value="false">Needs review</option><option value="true">Reviewed against official source</option></select></label><div className="flex flex-wrap items-center justify-between gap-2"><button className="rounded-full bg-pine px-4 py-2 text-xs font-bold text-white">Save local update</button>{saved&&<span className="text-xs text-forest">Saved in this browser.</span>}{scheme.officialUrl&&<a href={scheme.officialUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-forest">Open source <ExternalLink size={13}/></a>}</div></form></Card>;
}
