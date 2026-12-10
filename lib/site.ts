export const site = {
  name: "Kettlebell Authority",
  domain: "kettlebellauthority.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kettlebellauthority.com",
  tagline: "The independent home of kettlebell training",
  description:
    "Find kettlebell gyms, certified coaches and kettlebell sport clubs across the US. Learn every style, every lift, and find your next competition or certification.",
};

export const STATES: Record<string, string> = {
  al: "Alabama", ak: "Alaska", az: "Arizona", ar: "Arkansas", ca: "California", co: "Colorado",
  ct: "Connecticut", de: "Delaware", dc: "District of Columbia", fl: "Florida", ga: "Georgia",
  hi: "Hawaii", id: "Idaho", il: "Illinois", in: "Indiana", ia: "Iowa", ks: "Kansas",
  ky: "Kentucky", la: "Louisiana", me: "Maine", md: "Maryland", ma: "Massachusetts",
  mi: "Michigan", mn: "Minnesota", ms: "Mississippi", mo: "Missouri", mt: "Montana",
  ne: "Nebraska", nv: "Nevada", nh: "New Hampshire", nj: "New Jersey", nm: "New Mexico",
  ny: "New York", nc: "North Carolina", nd: "North Dakota", oh: "Ohio", ok: "Oklahoma",
  or: "Oregon", pa: "Pennsylvania", ri: "Rhode Island", sc: "South Carolina",
  sd: "South Dakota", tn: "Tennessee", tx: "Texas", ut: "Utah", vt: "Vermont", va: "Virginia",
  wa: "Washington", wv: "West Virginia", wi: "Wisconsin", wy: "Wyoming",
};

export const LISTING_TYPE_LABEL = {
  gym: "Gym",
  coach: "Coach",
  club: "Sport club",
  online: "Online coaching",
} as const;

/** A city page is only indexed by search engines once it has at least this many listings. */
export const MIN_LISTINGS_TO_INDEX = 3;
