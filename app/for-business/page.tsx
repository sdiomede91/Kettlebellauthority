import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  title: "List Your Kettlebell Gym or Coaching Business",
  description: "Get found by people searching for kettlebell coaching. Free listings for gyms, coaches and kettlebell sport clubs, with optional upgrades.",
  alternates: { canonical: "/for-business" },
};

const tiers = [
  { name: "Basic", price: "$0", per: "", cta: "Add your business", href: "/add-listing", features: ["Listing with location & styles", "Verified certification badges", "Appear in city, style & certification search", "1 photo"] },
  { name: "Pro", price: "$29", per: "/month", cta: "Join the waitlist", href: "/add-listing?plan=pro", hot: true, features: ["Everything in Basic", "Book & message buttons", "Unlimited photos, video & class schedule", "Lead analytics: views & clicks", "No competitor listings on your page"] },
  { name: "Featured", price: "$79", per: "/month", cta: "Join the waitlist", href: "/add-listing?plan=featured", features: ["Everything in Pro", "Top-3 placement in your city & style", "Featured badge", "Homepage rotation", "Quarterly coach spotlight in the newsletter"] },
];

export default function ForBusinessPage() {
  return (
    <>
      <PageHead eyebrow="For gyms & coaches" title="Get found by lifters" lead="Listing is free, forever. Paid plans for more visibility launch soon. Founding members who join early lock in $19/month for life." />
      <section className="sec" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <div className="tiers">
            {tiers.map((t) => (
              <div key={t.name} className={`tier${t.hot ? " hot" : ""}`}>
                <h2 className="display" style={{ fontSize: 28 }}>{t.name}</h2>
                <div className="price">{t.price}<small> {t.per}</small></div>
                <ul>{t.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <Link href={t.href} className={`btn btn-block ${t.hot ? "btn-primary" : "btn-ghost"}`}>{t.cta}</Link>
              </div>
            ))}
          </div>
          <div className="prose narrow" style={{ marginTop: 56 }}>
            <h2>Why list here</h2>
            <ul className="checklist">
              <li>We cover every school and style: Hardstyle, Kettlebell Sport, Flow and more. People searching here are already looking for kettlebell coaching.</li>
              <li>Your certifications are verified and shown as badges, so trained coaches stand out from everyone else.</li>
              <li>City pages are built to rank for searches like &ldquo;kettlebell classes in [your city]&rdquo;.</li>
              <li>Independent: we&apos;re not affiliated with any certification body or equipment brand.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
