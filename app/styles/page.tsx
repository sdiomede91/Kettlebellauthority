import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { KettlebellIcon } from "@/components/icons";
import { styles } from "@/lib/data/styles";

export const metadata: Metadata = {
  title: "Kettlebell Training Styles: Hardstyle, Sport, Flow & More",
  description: "Hardstyle vs Kettlebell Sport vs Flow vs Juggling vs Conditioning: what each kettlebell style is, who it suits and where to learn it.",
  alternates: { canonical: "/styles" },
};

export default function StylesPage() {
  return (
    <>
      <PageHead eyebrow="Styles" title="Pick your discipline" lead="Five ways to train with a kettlebell. Each has its own philosophy, signature lifts and certifying bodies." />
      <section className="sec" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <div className="styles-grid">
            {styles.map((st, i) => (
              <Link key={st.slug} href={`/styles/${st.slug}`} className="style-card" style={{ ["--c" as string]: st.color }}>
                <span className="glow" />
                <span className="num">0{i + 1}</span>
                <KettlebellIcon className="bell" />
                <h2 className="display" style={{ fontSize: 30, position: "relative" }}>{st.name}</h2>
                <p>{st.short}</p>
              </Link>
            ))}
          </div>
          <h2 className="display" style={{ fontSize: 40, margin: "64px 0 20px" }}>At a glance</h2>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Style</th><th>Core idea</th><th>Signature lifts</th><th>Bodies</th></tr></thead>
              <tbody>
                {styles.map((s) => (
                  <tr key={s.slug}>
                    <td><Link href={`/styles/${s.slug}`} style={{ fontWeight: 700, color: s.color }}>{s.name}</Link></td>
                    <td className="muted">{s.short}</td>
                    <td className="muted">{s.signatureLifts.slice(0, 4).join(", ")}</td>
                    <td className="muted">{s.bodies.join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
