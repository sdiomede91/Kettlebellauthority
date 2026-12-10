import Link from "next/link";
import { styles } from "@/lib/data/styles";
import { certifications } from "@/lib/data/certifications";

export type FilterState = { q?: string; style?: string; type?: string; cert?: string };

function href(base: FilterState, patch: Partial<FilterState>) {
  const next = { ...base, ...patch };
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(next)) if (v) params.set(k, v);
  const qs = params.toString();
  return `/directory${qs ? `?${qs}` : ""}`;
}

export function Filters({ current }: { current: FilterState }) {
  const types = [
    ["", "All types"],
    ["gym", "Gyms"],
    ["coach", "Coaches"],
    ["club", "Sport clubs"],
    ["online", "Online coaching"],
  ];
  return (
    <aside className="filters" aria-label="Filters">
      <form action="/directory" method="get">
        <h4><label htmlFor="fq">Search</label></h4>
        <input id="fq" className="input" name="q" defaultValue={current.q} placeholder="City, state, name…" />
        {current.style && <input type="hidden" name="style" value={current.style} />}
        {current.type && <input type="hidden" name="type" value={current.type} />}
        {current.cert && <input type="hidden" name="cert" value={current.cert} />}
      </form>
      <div>
        <h4>Type</h4>
        {types.map(([v, label]) => (
          <Link key={v} href={href(current, { type: v })} className={`opt${(current.type ?? "") === v ? " on" : ""}`}>{label}</Link>
        ))}
      </div>
      <div>
        <h4>Style</h4>
        <Link href={href(current, { style: "" })} className={`opt${!current.style ? " on" : ""}`}>Any style</Link>
        {styles.map((s) => (
          <Link key={s.slug} href={href(current, { style: s.slug })} className={`opt${current.style === s.slug ? " on" : ""}`}>{s.name}</Link>
        ))}
      </div>
      <div>
        <h4>Certification</h4>
        <Link href={href(current, { cert: "" })} className={`opt${!current.cert ? " on" : ""}`}>Any</Link>
        {certifications.map((c) => (
          <Link key={c.code} href={href(current, { cert: c.code })} className={`opt${current.cert === c.code ? " on" : ""}`}>{c.code} <span className="muted">· {c.body}</span></Link>
        ))}
      </div>
    </aside>
  );
}
