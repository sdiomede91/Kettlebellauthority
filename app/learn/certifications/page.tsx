import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { certifications } from "@/lib/data/certifications";
import { styleBySlug } from "@/lib/data/styles";

export const metadata: Metadata = {
  title: "Kettlebell Certifications Compared: SFG vs RKC vs IKFF & More",
  description: "An independent comparison of kettlebell instructor certifications: StrongFirst SFG, Dragon Door RKC, IKFF, Kettlebell Kings, WKC and IFPA.",
  alternates: { canonical: "/learn/certifications" },
};

export default function CertificationsPage() {
  return (
    <>
      <PageHead
        crumbs={[{ href: "/learn/certifications", label: "Learn" }, { href: "/learn/certifications", label: "Certifications" }]}
        eyebrow="Independent comparison"
        title="Kettlebell certifications compared"
        lead="What each certification focuses on, and how to tell which one your coach holds. We're not affiliated with any of them."
      />
      <div className="wrap" style={{ paddingTop: 40 }}>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Certification</th><th>Organization</th><th>Focus</th><th>Styles</th><th>Format</th><th></th></tr></thead>
            <tbody>
              {certifications.map((c) => (
                <tr key={c.code}>
                  <td><b>{c.code}</b><div className="muted" style={{ fontSize: 13 }}>{c.name}</div></td>
                  <td>{c.body}</td>
                  <td className="muted">{c.focus}</td>
                  <td className="muted">{c.styles.map((s) => styleBySlug(s)?.name).join(", ")}</td>
                  <td className="muted">{c.format}</td>
                  <td><Link href={`/directory?cert=${c.code}`} className="accent" style={{ whiteSpace: "nowrap" }}>Find {c.code} coaches →</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="prose narrow" style={{ marginTop: 24 }}>
          <h2>How to choose</h2>
          <p><b>Want Hardstyle strength training?</b> SFG and RKC are the two established pathways. Both test technique and strength in person, and both have higher levels for experienced instructors.</p>
          <p><b>Want to compete or coach Kettlebell Sport?</b> Look for coaches with sport-specific credentials and a competition record. Sport is judged in reps per weight category, so results are easy to check.</p>
          <p><b>Adding kettlebells to general personal training?</b> Broader certificates exist from fitness-industry bodies, but they go less deep on technique than the kettlebell schools.</p>
          <h2>Notes</h2>
          <ul className="checklist">
            {certifications.map((c) => (
              <li key={c.code}>
                <span><b style={{ color: "var(--text)" }}>{c.code}:</b> {c.notes}{" "}
                  {c.url && <a href={c.url} target="_blank" rel="noopener">Official site ↗</a>}
                </span>
              </li>
            ))}
          </ul>
          <p className="muted" style={{ fontSize: 14 }}>Prices and course formats change often. Always check the organization&apos;s official site before booking.</p>
        </div>
      </div>
    </>
  );
}
