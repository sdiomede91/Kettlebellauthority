import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { ListingCard } from "@/components/ListingCard";
import { onlineListings } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Online Kettlebell Coaching",
  description: "Certified kettlebell coaches who train clients online, anywhere in the US: Hardstyle, Kettlebell Sport and Flow.",
  alternates: { canonical: "/directory/online" },
};

export default function OnlinePage() {
  const results = onlineListings();
  return (
    <>
      <PageHead
        crumbs={[{ href: "/directory", label: "Directory" }, { href: "/directory/online", label: "Online coaching" }]}
        eyebrow={`${results.length} coaches`}
        title="Online kettlebell coaching"
        lead="No kettlebell gym nearby? These coaches program and review your training remotely."
      />
      <div className="wrap" style={{ padding: "40px 24px 0" }}>
        <div className="list">
          {results.map((l) => (
            <ListingCard key={l.slug} listing={l} />
          ))}
        </div>
      </div>
    </>
  );
}
