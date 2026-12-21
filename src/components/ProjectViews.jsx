import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { MapPin, Users } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PROJECT_STATUSES, PROJECT_TYPES } from "@/data/projects";
import { formatInr, formatNumber } from "@/lib/format";
import { estimateAnnualKwh, YIELD_DISCLAIMER, yieldNote } from "@/lib/yield";
import { co2Tonnes } from "@/lib/series";
import { Badge, Button, Card, EmptyState, Field, Modal, SampleNote, fieldClass, statusTone } from "@/components/ui";
import EnergyMap from "@/components/EnergyMap";

export function ProjectBrowser({ base, allowPropose }) {
  const { projects, session } = useApp();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [type, setType] = useState("All");
  const [classification, setClassification] = useState("All");
  const [place, setPlace] = useState("");
  const [open, setOpen] = useState(false);
  const filtered = useMemo(
    () =>
      projects.filter((project) => {
        const blob = `${project.name} ${project.description} ${project.location}`.toLowerCase();
        if (query && !blob.includes(query.trim().toLowerCase())) return false;
        if (status !== "All" && project.status !== status) return false;
        if (type !== "All" && project.type !== type) return false;
        if (classification !== "All" && (project.classification || "Demonstration") !== classification) return false;
        if (place && !`${project.location} ${project.district}`.toLowerCase().includes(place.trim().toLowerCase())) return false;
        return true;
      }),
    [classification, place, projects, query, status, type]
  );

  return (
    <div>
      <SampleNote>
        These are demonstration projects stored in this browser. Registering interest does not reserve capacity or start a government application.
      </SampleNote>
      <div className="mb-4 grid gap-3 md:grid-cols-5">
        <input className={fieldClass} placeholder="Search projects" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search projects" />
        <input className={fieldClass} placeholder="Filter by location" value={place} onChange={(e) => setPlace(e.target.value)} aria-label="Filter by location" />
        <select className={fieldClass} value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          <option>All</option>
          {PROJECT_STATUSES.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select className={fieldClass} value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter by energy type">
          <option>All</option>
          {PROJECT_TYPES.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select className={fieldClass} value={classification} onChange={(e) => setClassification(e.target.value)} aria-label="Filter by project source">
          <option>All</option><option>Verified government</option><option>Community-submitted</option><option>Demonstration</option>
        </select>
      </div>
      {allowPropose ? (
        <div className="mb-4 flex justify-end">
          <Button onClick={() => setOpen(true)}>Submit a proposal</Button>
        </div>
      ) : null}
      {filtered.length === 0 ? (
        <EmptyState title="No projects match" text="Try another district, status, or energy type." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <Link key={project.id} to={`${base}/${project.id}`} className="rounded-card bg-white p-3 shadow-card transition hover:-translate-y-0.5">
              <ProjectPhoto project={project} />
              <div className="px-2 pb-2 pt-3">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-sans text-base font-extrabold">{project.name}</h2>
                  <Badge tone={statusTone(project.status)}>{project.status}</Badge>
                </div>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-mute">{project.classification || "Demonstration"}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-mute"><MapPin size={13} /> {project.location}</p>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-mute">{project.officialLine || project.summary}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-semibold text-ink">
                  <span>{project.type}</span>
                  <span className="text-right">{formatNumber(project.capacityKw)} kW</span>
                  <span className="flex items-center gap-1 text-mute"><Users size={13} /> {project.households} households</span>
                  <span className="text-right text-mute">{project.progress}%</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-canvas">
                  <div className="h-1.5 rounded-full bg-forest" style={{ width: `${project.progress}%` }} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
      {allowPropose ? <ProposalModal open={open} onClose={() => setOpen(false)} session={session} /> : null}
    </div>
  );
}

function ProposalModal({ open, onClose, session }) {
  const { addProject } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    location: "",
    district: "",
    type: "Solar",
    capacityKw: "",
    budget: "",
    households: "",
    summary: "",
    description: "",
    objectives: "",
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Name the project.";
    if (!form.location.trim()) next.location = "Add a place.";
    if (!form.description.trim() || form.description.trim().length < 30) next.description = "Describe the idea in at least a few sentences.";
    if (!(Number(form.capacityKw) > 0)) next.capacityKw = "Enter a capacity in kW.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    try {
      const record = await addProject({
        name: form.name.trim(),
        location: form.location.trim(),
        district: form.district.trim() || form.location.trim(),
        type: form.type,
        capacityKw: Number(form.capacityKw),
        budget: Number(form.budget) || 0,
        households: Number(form.households) || 0,
        summary: form.summary.trim() || form.description.trim().slice(0, 140),
        description: form.description.trim(),
        objectives: form.objectives.split("\n").map((line) => line.trim()).filter(Boolean),
        status: "Proposed",
        progress: 5,
        lat: 12.97,
        lng: 77.59,
      });
      onClose();
      navigate(`/app/projects/${record.id}`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal open={open} title="Propose a community project" onClose={onClose} wide>
      <form className="grid gap-3 md:grid-cols-2" onSubmit={submit}>
        <Field label="Project name" error={errors.name}><input className={fieldClass} value={form.name} onChange={(e) => set("name", e.target.value)} /></Field>
        <Field label="Location" error={errors.location}><input className={fieldClass} value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="Town, Karnataka" /></Field>
        <Field label="District"><input className={fieldClass} value={form.district} onChange={(e) => set("district", e.target.value)} /></Field>
        <Field label="Energy type">
          <select className={fieldClass} value={form.type} onChange={(e) => set("type", e.target.value)}>
            {PROJECT_TYPES.map((item) => <option key={item}>{item}</option>)}
          </select>
        </Field>
        <Field label="Capacity (kW)" error={errors.capacityKw}><input className={fieldClass} inputMode="decimal" value={form.capacityKw} onChange={(e) => set("capacityKw", e.target.value)} /></Field>
        <Field label="Estimated budget (₹)"><input className={fieldClass} inputMode="numeric" value={form.budget} onChange={(e) => set("budget", e.target.value)} /></Field>
        <Field label="Households involved"><input className={fieldClass} inputMode="numeric" value={form.households} onChange={(e) => set("households", e.target.value)} /></Field>
        <Field label="Your name"><input className={fieldClass} value={session?.name || ""} disabled /></Field>
        <div className="md:col-span-2">
          <Field label="Short summary"><input className={fieldClass} value={form.summary} onChange={(e) => set("summary", e.target.value)} /></Field>
        </div>
        <div className="md:col-span-2">
          <Field label="Description" error={errors.description}><textarea className={fieldClass} rows={4} value={form.description} onChange={(e) => set("description", e.target.value)} /></Field>
        </div>
        <div className="md:col-span-2">
          <Field label="Objectives" hint="One objective per line."><textarea className={fieldClass} rows={3} value={form.objectives} onChange={(e) => set("objectives", e.target.value)} /></Field>
        </div>
        <div className="md:col-span-2 flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Submit proposal"}</Button>
        </div>
      </form>
    </Modal>
  );
}

export function ProjectDetail({ base }) {
  const { id } = useParams();
  const { projects, session, addInterest } = useApp();
  const project = projects.find((item) => item.id === id);
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [phone, setPhone] = useState(session?.phone || "");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [saving, setSaving] = useState(false);
  if (!project) return <EmptyState title="Project not found" text="It may have been removed from this browser’s register." />;
  const annual = estimateAnnualKwh(project);
  const steps = ["Proposed", "Approved", "In Progress", "Completed"];
  const stepIndex = steps.indexOf(project.status);

  async function submit(event) {
    event.preventDefault();
    if (!session) {
      setError("Sign in before registering interest.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setError("Enter a 10-digit mobile number.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await addInterest(project.id, {
        userId: session.id,
        name: session.name,
        phone: phone.trim(),
        note: note.trim(),
      });
      setDone("Your household is on the interest list. This is not a reservation.");
      setOpen(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <Link to={base} className="text-sm font-bold text-forest">Back to projects</Link>
      <div className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
        <Card>
          <ProjectPhoto project={project} />
          <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-sans text-2xl font-extrabold">{project.name}</h1>
              <p className="mt-1 text-sm text-mute">{project.location}</p>
            </div>
            <Badge tone={statusTone(project.status)}>{project.status}</Badge>
          </div>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-mute">{project.classification || "Demonstration"}</p>
          <p className="mt-4 text-sm leading-7 text-ink">{project.description}</p>
          {project.officialLine ? <blockquote className="mt-4 rounded-2xl border-l-4 border-forest bg-canvas px-4 py-3 text-sm italic leading-6 text-mute">“{project.officialLine}”</blockquote> : null}
          <h2 className="mt-5 font-sans text-base font-extrabold">Objectives</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-mute">
            {(project.objectives || []).map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Card>
        <div className="space-y-4">
          <Card>
            <h2 className="font-sans text-base font-extrabold">At a glance</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <Row label="Type" value={project.type} />
              <Row label="Capacity" value={`${formatNumber(project.capacityKw)} kW`} />
              {project.escom ? <Row label="ESCOM" value={project.escom} /> : null}
              <Row label="Budget" value={project.budget ? formatInr(project.budget) : "Not stated"} />
              <Row label="Households" value={formatNumber(project.households)} />
              {project.targetDate ? <Row label="Timeline" value={project.targetDate} /> : null}
              <Row label="Interest list" value={formatNumber(project.interests?.length || 0)} />
            </dl>
            {project.implementingBody || project.fundingModel ? (
              <div className="mt-4 space-y-2 rounded-2xl bg-canvas p-3 text-xs leading-5">
                {project.implementingBody ? (
                  <p><span className="font-bold text-ink">Lead group:</span> <span className="text-mute">{project.implementingBody}</span></p>
                ) : null}
                {project.fundingModel ? (
                  <p><span className="font-bold text-ink">Funding model:</span> <span className="text-mute">{project.fundingModel}</span></p>
                ) : null}
              </div>
            ) : null}
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-xs font-bold"><span>Progress</span><span>{project.progress}%</span></div>
              <div className="h-2 rounded-full bg-canvas"><div className="h-2 rounded-full bg-emerald" style={{ width: `${project.progress}%` }} /></div>
            </div>
            {done ? <p className="mt-3 text-sm text-forest">{done}</p> : null}
            {session ? (
              <Button className="mt-4 w-full" onClick={() => setOpen(true)}>Register interest</Button>
            ) : (
              <Link to="/login" className="mt-4 block text-center text-sm font-bold text-forest">Sign in to register interest</Link>
            )}
          </Card>
          <Card>
            <h2 className="font-sans text-base font-extrabold">Status</h2>
            <ol className="mt-3 space-y-2">
              {steps.map((step, index) => (
                <li key={step} className={`rounded-xl px-3 py-2 text-sm font-semibold ${index <= stepIndex ? "bg-mint text-pine" : "bg-canvas text-mute"}`}>
                  {index + 1}. {step}
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-sans text-base font-extrabold">Estimated yield</h2>
          <p className="mt-2 text-3xl font-extrabold text-pine">{formatNumber(annual / 1000, 1)} <span className="text-base font-bold text-mute">MWh / year</span></p>
          <p className="mt-2 text-sm leading-6 text-mute">{yieldNote(project)}. About {formatNumber(co2Tonnes(annual), 1)} tonnes of CO₂ a year at 0.82 kg per kWh, if those units replace grid electricity.</p>
          <p className="mt-2 text-xs leading-5 text-mute">{YIELD_DISCLAIMER}</p>
        </Card>
        <Card>
          <h2 className="mb-3 font-sans text-base font-extrabold">Location</h2>
          <EnergyMap projects={[project]} />
        </Card>
      </div>
      <Card>
        <h2 className="font-sans text-base font-extrabold">Updates</h2>
        <ol className="mt-4 space-y-4 border-l border-[#E2E8E4] pl-4">
          {(project.updates || []).map((update) => (
            <li key={`${update.date}-${update.title}`}>
              <p className="text-xs font-bold text-forest">{update.date}</p>
              <p className="font-bold">{update.title}</p>
              <p className="text-sm leading-6 text-mute">{update.detail}</p>
            </li>
          ))}
        </ol>
      </Card>
      <Modal open={open} title="Register interest" onClose={() => setOpen(false)}>
        <form onSubmit={submit} className="space-y-3">
          <Field label="Household name"><input className={fieldClass} value={session?.name || ""} disabled /></Field>
          <Field label="Mobile" error={error}><input className={fieldClass} value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
          <Field label="Note" hint="Say whether you have a roof, a pump, or only want updates."><textarea className={fieldClass} rows={3} value={note} onChange={(e) => setNote(e.target.value)} /></Field>
          <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Submit interest"}</Button>
        </form>
      </Modal>
    </div>
  );
}

const projectPhotos = {
  Solar: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
  Wind: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=1200&q=80",
  Hydropower: "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1200&q=80",
  Biomass: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=1200&q=80",
};

function ProjectPhoto({ project }) {
  return (
    <img
      className="h-44 w-full rounded-2xl object-cover sm:h-52"
      src={project.photo || projectPhotos[project.type] || projectPhotos.Solar}
      alt={project.photoAlt || `${project.type} renewable energy project near ${project.location}`}
      loading="lazy"
    />
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4 border-b border-[#F1F5F3] py-2">
      <dt className="text-mute">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}
