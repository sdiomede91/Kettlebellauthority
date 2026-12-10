import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { exercises } from "@/lib/data/exercises";
import { styleBySlug } from "@/lib/data/styles";

export const metadata: Metadata = {
  title: "Kettlebell Exercise Library: Technique, Cues & Common Mistakes",
  description: "How to do every key kettlebell exercise: swing, clean, press, snatch, Turkish get-up, jerk and more, with coaching cues and common mistakes.",
  alternates: { canonical: "/exercises" },
};

const LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

export default function ExercisesPage() {
  return (
    <>
      <PageHead eyebrow={`${exercises.length} exercises`} title="Exercise library" lead="Coaching cues, common mistakes and progressions for the lifts that matter." />
      <div className="wrap" style={{ paddingTop: 40 }}>
        {LEVELS.map((level) => (
          <section key={level} style={{ marginBottom: 48 }}>
            <h2 className="display" style={{ fontSize: 36, marginBottom: 16 }}>{level}</h2>
            <div className="grid-3">
              {exercises.filter((e) => e.level === level).map((e) => (
                <Link key={e.slug} href={`/exercises/${e.slug}`} className="tile">
                  <div className="badges" style={{ marginBottom: 10 }}>
                    {e.styles.map((s) => <span key={s} className="badge o">{styleBySlug(s)?.name}</span>)}
                  </div>
                  <h3>{e.name}</h3>
                  <p>{e.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
