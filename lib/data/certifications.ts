import type { Certification } from "../types";

// Descriptions are deliberately general. Check each organisation's site for current prices and formats.
export const certifications: Certification[] = [
  {
    code: "SFG",
    name: "SFG I / SFG II",
    body: "StrongFirst",
    focus: "Hardstyle kettlebell instruction",
    styles: ["hardstyle"],
    format: "In-person weekend course with a technique and strength test",
    notes: "StrongFirst's flagship certification. Instructors certified in kettlebell, barbell and bodyweight at Level II become StrongFirst Elite.",
    url: "https://www.strongfirst.com/certifications/",
  },
  {
    code: "RKC",
    name: "RKC / RKC II",
    body: "Dragon Door",
    focus: "Hardstyle kettlebell instruction",
    styles: ["hardstyle"],
    format: "In-person workshop with skill and strength testing",
    notes: "The original kettlebell instructor certification (2001). Senior and Master RKC levels exist above RKC II.",
    url: "https://www.dragondoor.com/",
  },
  {
    code: "IKFF",
    name: "IKFF Certified Kettlebell Teacher",
    body: "International Kettlebell & Fitness Federation",
    focus: "Kettlebell sport and fitness",
    styles: ["kettlebell-sport", "conditioning"],
    format: "In-person and online options",
    notes: "Covers sport-style technique alongside general fitness programming.",
  },
  {
    code: "KBK",
    name: "Kettlebell Kings Certification",
    body: "Kettlebell Kings",
    focus: "General kettlebell instruction",
    styles: ["hardstyle", "kettlebell-sport", "conditioning", "flow"],
    format: "In-person and virtual",
    notes: "Run by an equipment manufacturer, which also sells competition kettlebells.",
    url: "https://www.kettlebellkings.com/kettlebell-certifications/",
  },
  {
    code: "WKC",
    name: "WKC Coach",
    body: "World Kettlebell Club",
    focus: "Kettlebell sport coaching",
    styles: ["kettlebell-sport"],
    format: "In-person courses",
    notes: "Sport-focused coaching pathway.",
  },
  {
    code: "IFPA",
    name: "Kettlebell Training Specialist",
    body: "IFPA",
    focus: "General kettlebell training",
    styles: ["conditioning", "hardstyle"],
    format: "Self-paced",
    notes: "A broad fitness-industry certificate rather than a kettlebell-school pathway.",
  },
];

export const certByCode = (code: string) => certifications.find((c) => c.code === code);
