import Link from "next/link";
import type { Listing } from "@/lib/types";
import { VerifiedIcon } from "./icons";
import { getCity } from "@/lib/queries";
import { LISTING_TYPE_LABEL } from "@/lib/site";
import { styleBySlug } from "@/lib/data/styles";

export function initials(name: string) {
  return name
    .replace(/^Coach\s+/i, "")
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function locationLine(l: Listing) {
  const city = getCity(l.state, l.city);
  if (!l.inPerson) return "Anywhere in the US";
  return [l.neighborhood, city ? `${city.name}, ${l.state.toUpperCase()}` : null].filter(Boolean).join(" · ");
}

export function ListingCard({ listing: l }: { listing: Listing }) {
  return (
    <Link href={`/listing/${l.slug}`} className={`card${l.tier === "featured" ? " featured" : ""}`}>
      <div className="thumb">{initials(l.name)}</div>
      <div>
        <h3>
          {l.name}
          {l.verified && <VerifiedIcon />}
        </h3>
        <div className="sub">
          {LISTING_TYPE_LABEL[l.type]} · {locationLine(l)}
          {l.dropInPrice ? ` · Drop-in $${l.dropInPrice}` : ""}
          {l.online && l.inPerson ? " · Also online" : ""}
        </div>
        <div className="badges">
          {l.tier === "featured" && <span className="badge f">Featured</span>}
          {l.certifications.map((c) => (
            <span key={c} className="badge">{c}</span>
          ))}
          {l.styles.map((s) => (
            <span key={s} className="badge o">{styleBySlug(s)?.name}</span>
          ))}
        </div>
      </div>
      {l.rating ? (
        <div className="rating">
          <b>{l.rating.toFixed(1)}</b>
          {l.reviewCount} reviews
        </div>
      ) : (
        <div />
      )}
    </Link>
  );
}
