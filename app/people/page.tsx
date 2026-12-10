import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { people, podcasts } from "@/lib/data/people";
import { styleBySlug } from "@/lib/data/styles";
import { Avatar } from "./Avatar";

export const metadata: Metadata = {
  title: "Kettlebell Coaches, Athletes & Podcasts to Follow",
  description: "The coaches, champions, authors, creators and podcasts shaping kettlebell training.",
  alternates: { canonical: "/people" },
};

const CATEGORIES = ["Founders & authors", "Kettlebell sport", "Creators & communities"] as const;

export default function PeoplePage() {
  let i = 0;
  return (
    <>
      <PageHead eyebrow="People" title="Who to follow" lead="Authors, world champions, coaches and communities worth learning from, across every style." />
      <div className="wrap" style={{ paddingTop: 40 }}>
        {CATEGORIES.map((cat) => (
          <section key={cat} style={{ marginBottom: 48 }}>
            <h2 className="display" style={{ fontSize: 36, marginBottom: 16 }}>{cat}</h2>
            <div className="grid-2">
              {people.filter((p) => p.category === cat).map((p) => (
                <div key={p.slug} className="tile person-row">
                  <Avatar name={p.name} index={i++} />
                  <div>
                    <h3 style={{ marginBottom: 2 }}>{p.name}</h3>
                    <div className="muted" style={{ fontSize: 13, marginBottom: 8 }}>{p.role} · {p.styles.map((s) => styleBySlug(s)?.name).join(", ")}</div>
                    <p>{p.knownFor}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
        <section>
          <h2 className="display" style={{ fontSize: 36, marginBottom: 16 }}>Podcasts</h2>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Podcast</th><th>Host</th><th>Focus</th></tr></thead>
              <tbody>
                {podcasts.map((p) => (
                  <tr key={p.name}><td style={{ fontWeight: 700 }}>{p.name}</td><td className="muted">{p.hosts}</td><td className="muted">{p.focus}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
