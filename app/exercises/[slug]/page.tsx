import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { JsonLd } from "@/components/JsonLd";
import { KettlebellIcon } from "@/components/icons";
import { exerciseBySlug, exercises } from "@/lib/data/exercises";
import { styleBySlug } from "@/lib/data/styles";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return exercises.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const e = exerciseBySlug((await params).slug);
  if (!e) return {};
  return {
    title: `How to Do the Kettlebell ${e.name.replace(/^Kettlebell /, "")}: Cues & Mistakes`,
    description: e.summary,
    alternates: { canonical: `/exercises/${e.slug}` },
  };
}

export default async function ExercisePage({ params }: Params) {
  const e = exerciseBySlug((await params).slug);
  if (!e) notFound();
  const related = exercises.filter((x) => x.slug !== e.slug && x.styles.some((s) => e.styles.includes(s))).slice(0, 4);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: `How to do the ${e.name}`,
          description: e.summary,
          url: `${site.url}/exercises/${e.slug}`,
          tool: [{ "@type": "HowToTool", name: e.bells === "2" ? "Two kettlebells" : "Kettlebell" }],
          step: e.cues.map((c, i) => ({ "@type": "HowToStep", position: i + 1, text: c })),
        }}
      />
      <PageHead crumbs={[{ href: "/exercises", label: "Exercises" }, { href: `/exercises/${e.slug}`, label: e.name }]} eyebrow={`${e.level} · ${e.bells === "2" ? "2 bells" : e.bells === "1" ? "1 bell" : "1 or 2 bells"}`} title={e.name} lead={e.summary} />
      <div className="wrap detail">
        <article className="prose">
          <div className="hero-media" style={{ height: 240 }}>
            <div style={{ textAlign: "center" }}>
              <KettlebellIcon style={{ width: 80, height: 80, margin: "0 auto 10px", color: "rgba(242,240,235,.15)" }} />
              <span className="muted" style={{ fontSize: 13 }}>Demo video coming soon</span>
            </div>
          </div>
          <h2>Coaching cues</h2>
          <ol>{e.cues.map((c) => <li key={c}>{c}</li>)}</ol>
          <h2>Common mistakes</h2>
          <ul className="checklist x">{e.mistakes.map((m) => <li key={m}>{m}</li>)}</ul>
          {e.progressions && (
            <>
              <h2>Progression</h2>
              <p>{e.progressions.join(" → ")}</p>
            </>
          )}
          <p className="muted" style={{ fontSize: 14, marginTop: 32 }}>
            Learning from a page only goes so far. <Link href="/directory">Find a certified coach</Link> to check your technique in person.
          </p>
        </article>
        <aside className="aside">
          <div className="box">
            <h4>Overview</h4>
            <div className="kv"><span>Level</span><span>{e.level}</span></div>
            <div className="kv"><span>Kettlebells</span><span>{e.bells}</span></div>
            <div className="kv"><span>Muscles</span><span style={{ textAlign: "right" }}>{e.muscles.join(", ")}</span></div>
            <div className="kv"><span>Styles</span><span style={{ textAlign: "right" }}>{e.styles.map((s) => styleBySlug(s)?.name).join(", ")}</span></div>
          </div>
          {related.length > 0 && (
            <div className="box">
              <h4>Related</h4>
              {related.map((r) => (
                <Link key={r.slug} href={`/exercises/${r.slug}`} className="kv"><span style={{ color: "var(--text)" }}>{r.name}</span><span>{r.level}</span></Link>
              ))}
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
