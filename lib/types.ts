export type StyleSlug = "hardstyle" | "kettlebell-sport" | "flow" | "juggling" | "conditioning";

export type ListingType = "gym" | "coach" | "club" | "online";

export type Tier = "basic" | "pro" | "featured";

export interface Listing {
  slug: string;
  name: string;
  type: ListingType;
  tier: Tier;
  verified: boolean;
  /** True for placeholder records used during development. Must be removed before launch. */
  sample?: boolean;
  tagline: string;
  description: string;
  city: string; // city slug
  state: string; // 2-letter lowercase code
  neighborhood?: string;
  address?: string;
  online: boolean;
  inPerson: boolean;
  styles: StyleSlug[];
  certifications: string[]; // certification codes
  specialties: string[];
  dropInPrice?: number;
  website?: string;
  instagram?: string;
  phone?: string;
  rating?: number;
  reviewCount?: number;
}

export interface City {
  slug: string;
  name: string;
  state: string; // 2-letter lowercase code
}

export interface Style {
  slug: StyleSlug;
  name: string;
  short: string;
  color: string;
  summary: string;
  philosophy: string;
  signatureLifts: string[];
  suits: string[];
  bodies: string[];
}

export interface Exercise {
  slug: string;
  name: string;
  styles: StyleSlug[];
  level: "Beginner" | "Intermediate" | "Advanced";
  bells: "1" | "1 or 2" | "2";
  muscles: string[];
  summary: string;
  cues: string[];
  mistakes: string[];
  progressions?: string[];
}

export interface Certification {
  code: string;
  name: string;
  body: string;
  focus: string;
  styles: StyleSlug[];
  format: string;
  notes: string;
  url?: string;
}

export type EventKind = "competition" | "certification" | "workshop";

export interface KbEvent {
  slug: string;
  name: string;
  kind: EventKind;
  date: string; // ISO date
  city: string;
  state: string;
  organizer: string;
  sample?: boolean;
}

export interface Person {
  slug: string;
  name: string;
  role: string;
  styles: StyleSlug[];
  knownFor: string;
  category: "Founders & authors" | "Kettlebell sport" | "Creators & communities";
}

export interface Podcast {
  name: string;
  hosts: string;
  focus: string;
}
