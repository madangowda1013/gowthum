import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Building2, ExternalLink, ShieldCheck, Users } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SCHEME_CATEGORIES, SCHEME_FAQS } from "@/data/schemes";
import { Badge, Card, EmptyState, fieldClass } from "@/components/ui";
import { formatDate } from "@/lib/format";

export function SchemeBrowser({ base = "/schemes" }) {
  const { schemes } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const filtered = useMemo(
    () =>
      schemes.filter((scheme) => {
        const blob = `${scheme.name} ${scheme.summary} ${scheme.description} ${scheme.nodalAgency || ""}`.toLowerCase();
        if (query && !blob.includes(query.trim().toLowerCase())) return false;
        if (category !== "All" && scheme.category !== category) return false;
        return true;
      }),
    [category, query, schemes]
  );

  return (
    <div>
      <p className="mb-4 rounded-2xl bg-white px-4 py-3 text-sm leading-6 text-mute shadow-card">
        Published subsidy figures and agency details are sourced from official MNRE, KREDL, and Karnataka ESCOM notices. Always apply directly on the official government website.
      </p>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input className={fieldClass} placeholder="Search schemes or agencies" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search schemes" />
        <div className="flex gap-2 overflow-x-auto pb-1">
          {["All", ...SCHEME_CATEGORIES].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition ${category === item ? "bg-pine text-white" : "bg-white text-mute hover:text-ink"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      {filtered.length === 0 ? (
        <EmptyState title="No schemes match" text="Try another word, or clear the category filter." />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((scheme) => (
            <article key={scheme.id} className="group flex flex-col overflow-hidden rounded-card bg-white shadow-card transition hover:-translate-y-0.5">
              {scheme.photo ? (
                <Link to={`${base}/${scheme.id}`} className="relative block h-44 w-full overflow-hidden bg-sage">
                  <img
                    src={scheme.photo}
                    alt={scheme.photoAlt || scheme.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    <Badge>{scheme.category}</Badge>
                    <Badge tone="slate">{scheme.level}</Badge>
                  </div>
                </Link>
              ) : null}
              <div className="flex flex-1 flex-col p-5">
                {!scheme.photo ? (
                  <div className="mb-3 flex flex-wrap gap-2">
                    <Badge>{scheme.category}</Badge>
                    <Badge tone="slate">{scheme.level}</Badge>
                  </div>
                ) : null}
                <div className="flex flex-wrap items-center gap-2">
                  {scheme.edited ? <Badge tone="gold">Edited in this portal</Badge> : null}
                  {scheme.verified && !scheme.edited ? <Badge tone="mint">Official source on record</Badge> : null}
                </div>
                <h2 className="mt-2 font-sans text-lg font-extrabold text-ink">
                  <Link to={`${base}/${scheme.id}`} className="hover:text-pine hover:underline">
                    {scheme.name}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-mute">{scheme.summary}</p>
                {scheme.maxBenefit ? (
                  <div className="mt-4 rounded-2xl bg-canvas px-3.5 py-2.5 text-xs">
                    <span className="font-bold uppercase tracking-wide text-mute">Key benefit</span>
                    <p className="mt-0.5 font-extrabold text-pine">{scheme.maxBenefit}</p>
                  </div>
                ) : null}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-mute">
                  {scheme.nodalAgency ? (
                    <span className="inline-flex items-center gap-1 truncate font-semibold">
                      <Building2 size={13} className="shrink-0 text-forest" /> {scheme.nodalAgency}
                    </span>
                  ) : <span />}
                  <span className="font-semibold text-forest">Reviewed {formatDate(scheme.reviewed)}</span>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F1F5F3] pt-3">
                  <Link to={`${base}/${scheme.id}`} className="text-xs font-bold text-forest hover:underline">
                    Read details →
                  </Link>
                  {scheme.officialUrl ? (
                    <a
                      href={scheme.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-pine px-3 py-1.5 text-xs font-bold text-white transition hover:opacity-90"
                    >
                      Official site <ExternalLink size={12} />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      <Card className="mt-5">
        <h2 className="font-sans text-base font-extrabold">Questions people ask first</h2>
        <div className="mt-3 space-y-3">
          {SCHEME_FAQS.map((item) => (
            <details key={item.q} className="rounded-2xl bg-canvas px-4 py-3">
              <summary className="cursor-pointer text-sm font-bold">{item.q}</summary>
              <p className="mt-2 text-sm leading-6 text-mute">{item.a}</p>
            </details>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function SchemeDetail({ base = "/schemes" }) {
  const { id } = useParams();
  const { schemes } = useApp();
  const scheme = schemes.find((item) => item.id === id);
  if (!scheme) return <EmptyState title="Scheme not found" text="It is not in the register stored in this browser." />;
  return (
    <div className="space-y-4">
      <Link to={base} className="inline-flex items-center text-sm font-bold text-forest hover:underline">← All schemes</Link>
      <Card className="overflow-hidden p-0">
        {scheme.photo ? (
          <img
            src={scheme.photo}
            alt={scheme.photoAlt || scheme.name}
            className="h-56 w-full object-cover sm:h-72"
          />
        ) : null}
        <div className="p-6">
          <div className="flex flex-wrap gap-2">
            <Badge>{scheme.category}</Badge>
            <Badge tone="slate">{scheme.level}</Badge>
            {scheme.edited ? <Badge tone="gold">Edited in this portal — check the official page</Badge> : <Badge tone="mint">Official source on record</Badge>}
          </div>
          <h1 className="mt-3 font-sans text-2xl font-extrabold sm:text-3xl">{scheme.name}</h1>
          <p className="mt-3 text-sm leading-7 text-ink">{scheme.description}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {scheme.maxBenefit ? (
              <div className="rounded-2xl bg-canvas p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-mute"><ShieldCheck size={14} className="text-forest" /> Benefit / Scope</p>
                <p className="mt-1 text-sm font-extrabold text-pine">{scheme.maxBenefit}</p>
              </div>
            ) : null}
            {scheme.nodalAgency ? (
              <div className="rounded-2xl bg-canvas p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-mute"><Building2 size={14} className="text-forest" /> Nodal Agency</p>
                <p className="mt-1 text-sm font-bold text-ink">{scheme.nodalAgency}</p>
              </div>
            ) : null}
            {scheme.targetBeneficiaries ? (
              <div className="rounded-2xl bg-canvas p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-mute"><Users size={14} className="text-forest" /> Who it serves</p>
                <p className="mt-1 text-sm font-bold text-ink">{scheme.targetBeneficiaries}</p>
              </div>
            ) : null}
          </div>
          <a className="mt-5 inline-flex items-center gap-2 rounded-full bg-pine px-5 py-2.5 text-sm font-bold text-white hover:opacity-95" href={scheme.officialUrl} target="_blank" rel="noreferrer">
            Visit official website <ExternalLink size={16} />
          </a>
        </div>
      </Card>

      {scheme.subsidyTable?.length ? (
        <Card>
          <h2 className="font-sans text-base font-extrabold">Published benefit & capacity snapshot</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E7EEE9] text-xs font-bold uppercase tracking-wide text-mute">
                  <th className="py-2 pr-4">Category / Capacity</th>
                  <th className="py-2 pr-4">Published Benefit</th>
                  <th className="py-2">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F3]">
                {scheme.subsidyTable.map((row) => (
                  <tr key={row.capacity}>
                    <td className="py-2.5 pr-4 font-semibold text-ink">{row.capacity}</td>
                    <td className="py-2.5 pr-4 font-bold text-pine">{row.benefit}</td>
                    <td className="py-2.5 text-mute">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <Info title="Eligibility" items={scheme.eligibility} />
        <Info title="Subsidy & financial details" items={scheme.subsidy} />
        <Info title="Required documents" items={scheme.documents} />
        <Card>
          <h2 className="font-sans text-base font-extrabold">Application procedure</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-mute">
            {(scheme.procedure || []).map((step) => <li key={step}>{step}</li>)}
          </ol>
        </Card>
      </div>
      {scheme.faqs?.length ? (
        <Card>
          <h2 className="font-sans text-base font-extrabold">On this scheme</h2>
          <div className="mt-3 space-y-3">
            {scheme.faqs.map((item) => (
              <div key={item.q} className="rounded-2xl bg-canvas px-4 py-3">
                <p className="text-sm font-bold text-ink">{item.q}</p>
                <p className="mt-1 text-sm leading-6 text-mute">{item.a}</p>
              </div>
            ))}
          </div>
        </Card>
      ) : null}
      <Card>
        <h2 className="font-sans text-base font-extrabold">Source & verification note</h2>
        <p className="mt-2 text-sm leading-6 text-mute">
          {scheme.source}. Information date {formatDate(scheme.updated)}. Reviewed for this portal on {formatDate(scheme.reviewed)}. Policies, benchmark costs, and portals change. Always verify eligibility, documents, and rupee amounts on the official website before applying or paying anyone.
        </p>
      </Card>
    </div>
  );
}

function Info({ title, items = [] }) {
  return (
    <Card>
      <h2 className="font-sans text-base font-extrabold">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-mute">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </Card>
  );
}
