import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { AddListingForm } from "./AddListingForm";

export const metadata: Metadata = {
  title: "Add or Claim Your Listing",
  description: "Add your kettlebell gym, coaching business, sport club or event to Kettlebell Authority for free.",
  alternates: { canonical: "/add-listing" },
};

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function AddListingPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const claim = one(sp.claim);
  const kind = one(sp.kind) === "event" ? "event" : "listing";
  return (
    <>
      <PageHead
        eyebrow={claim ? "Claim your listing" : "Free listing"}
        title={kind === "event" ? "Submit an event" : claim ? "Claim your listing" : "Add your business"}
        lead="Takes about two minutes. We review every submission and verify certifications before badges go live."
      />
      <div className="wrap narrow" style={{ paddingTop: 40 }}>
        <AddListingForm kind={kind} claim={claim === "1" ? "" : claim} plan={one(sp.plan)} />
      </div>
    </>
  );
}
