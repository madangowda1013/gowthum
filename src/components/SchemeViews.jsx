import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SCHEME_CATEGORIES, SCHEME_FAQS } from "@/data/schemes";
import { Badge, Card, EmptyState, fieldClass } from "@/components/ui";
import { formatDate } from "@/lib/format";

export function SchemeBrowser({ base }) {
  const { schemes } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const filtered = useMemo(
    () =>
      schemes.filter((scheme) => {
        const blob = `${scheme.name} ${scheme.summary} ${scheme.description}`.toLowerCase();
        if (query && !blob.includes(query.trim().toLowerCase())) return false;
        if (category !== "All" && scheme.category !== category) return false;
        return true;
      }),
    [category, query, schemes]
  );

  return (
    <div>
      <p className="mb-4 rounded-2xl bg-white px-4 py-3 text-sm leading-6 text-mute shadow-card">
        Subsidy figures are included only where a government schedule publishes them. Edited cards are marked. Apply on the official website, not here.
      </p>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input className={fieldClass} placeholder="Search schemes" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search schemes" />
        <div className="flex gap-2 overflow-x-auto">
          {["All", ...SCHEME_CATEGORIES].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold ${category === item ? "bg-pine text-white" : "bg-white text-mute"}`}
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
            <article key={scheme.id} className="rounded-card bg-white p-5 shadow-card hover:-translate-y-0.5">
              <div className="flex flex-wrap gap-2">
                <Badge>{scheme.category}</Badge>
                <Badge tone="slate">{scheme.level}</Badge>
                {scheme.edited ? <Badge tone="gold">Edited in this portal</Badge> : null}
                {scheme.verified && !scheme.edited ? <Badge tone="mint">Official source on record</Badge> : null}
              </div>
              <h2 className="mt-3 font-sans text-lg font-extrabold">{scheme.name}</h2>
              <p className="mt-2 text-sm leading-6 text-mute">{scheme.summary}</p>
              <p className="mt-3 text-xs font-semibold text-forest">Reviewed {formatDate(scheme.reviewed)}</p>
              <div className="mt-3 flex flex-wrap gap-4"><Link className="text-sm font-bold text-forest" to={`${base}/${scheme.id}`}>Full scheme information →</Link><a className="inline-flex items-center gap-1 text-sm font-bold text-forest" href={scheme.officialUrl} target="_blank" rel="noreferrer">Official website <ExternalLink size={14}/></a></div>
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

export function SchemeDetail({ base }) {
  const { id } = useParams();
  const { schemes } = useApp();
  const scheme = schemes.find((item) => item.id === id);
  if (!scheme) return <EmptyState title="Scheme not found" text="It is not in the register stored in this browser." />;
  return (
    <div className="space-y-4">
      <Link to={base} className="text-sm font-bold text-forest">All schemes</Link>
      <Card>
        <div className="flex flex-wrap gap-2">
          <Badge>{scheme.category}</Badge>
          <Badge tone="slate">{scheme.level}</Badge>
          {scheme.edited ? <Badge tone="gold">Edited in this portal — check the official page</Badge> : <Badge tone="mint">Official source on record</Badge>}
        </div>
        <h1 className="mt-3 font-sans text-2xl font-extrabold">{scheme.name}</h1>
        <p className="mt-3 text-sm leading-7">{scheme.description}</p>
        <a className="mt-4 inline-flex items-center gap-2 rounded-full bg-pine px-4 py-2 text-sm font-bold text-white" href={scheme.officialUrl} target="_blank" rel="noreferrer">
          Official website <ExternalLink size={16} />
        </a>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        <Info title="Eligibility" items={scheme.eligibility} />
        <Info title="Subsidy information" items={scheme.subsidy} />
        <Info title="Documents" items={scheme.documents} />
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
              <div key={item.q}>
                <p className="text-sm font-bold">{item.q}</p>
                <p className="text-sm leading-6 text-mute">{item.a}</p>
              </div>
            ))}
          </div>
        </Card>
      ) : null}
      <Card>
        <h2 className="font-sans text-base font-extrabold">Source</h2>
        <p className="mt-2 text-sm leading-6 text-mute">
          {scheme.source}. Information date {formatDate(scheme.updated)}. Reviewed for this portal on {formatDate(scheme.reviewed)}. Policies change. Confirm eligibility, documents, and any rupee amount on the official website before you apply or pay anyone.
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
