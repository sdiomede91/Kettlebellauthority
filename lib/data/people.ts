import type { Person, Podcast } from "../types";

// Only people confirmed in research (see docs/RESOURCES.md). Keep descriptions factual and short.
export const people: Person[] = [
  { slug: "pavel-tsatsouline", name: "Pavel Tsatsouline", role: "Founder, StrongFirst", styles: ["hardstyle"], knownFor: "Brought kettlebell training to the West. Author of Enter the Kettlebell and Kettlebell Simple & Sinister.", category: "Founders & authors" },
  { slug: "dan-john", name: "Dan John", role: "Coach & author", styles: ["hardstyle", "conditioning"], knownFor: "Armor Building Formula, the 10,000 Swing Challenge and the Hardstyle Kettlebell Challenge.", category: "Founders & authors" },
  { slug: "geoff-neupert", name: "Geoff Neupert", role: "Coach & author", styles: ["hardstyle", "conditioning"], knownFor: "Programs including The Giant and Kettlebell Maximorum, and the Wolf complex.", category: "Founders & authors" },
  { slug: "lauren-brooks", name: "Lauren Brooks", role: "Coach & author", styles: ["hardstyle", "conditioning"], knownFor: "Author of Kettlebells for Women and creator of the Lauren's Playground online community.", category: "Founders & authors" },
  { slug: "pat-flynn", name: "Pat Flynn", role: "Coach & author", styles: ["hardstyle", "conditioning"], knownFor: "Minimalist kettlebell training; a frequent podcast guest on simple, effective kettlebell programming.", category: "Founders & authors" },
  { slug: "max-shank", name: "Max Shank", role: "Coach & author", styles: ["hardstyle", "flow"], knownFor: "Author of Kettlebell Essentials.", category: "Founders & authors" },
  { slug: "steve-cotter", name: "Steve Cotter", role: "Founder, IKFF", styles: ["kettlebell-sport", "conditioning"], knownFor: "One of America's early kettlebell pioneers and founder of the International Kettlebell & Fitness Federation.", category: "Kettlebell sport" },
  { slug: "denis-vasilev", name: "Denis Vasilev", role: "Champion & coach", styles: ["kettlebell-sport"], knownFor: "Multiple-time Russian and World Champion, now coaching and helping to build clubs worldwide.", category: "Kettlebell sport" },
  { slug: "ivan-denisov", name: "Ivan Denisov", role: "Champion & coach", styles: ["kettlebell-sport"], knownFor: "One of the sport's all-time elite lifters. Runs camps and workshops around the world.", category: "Kettlebell sport" },
  { slug: "maude-gorman", name: "Maude Gorman", role: "Athlete", styles: ["kettlebell-sport"], knownFor: "Kettlebell sport and endurance athlete.", category: "Kettlebell sport" },
  { slug: "juan-pellot", name: "Juan Pellot", role: "Athlete & coach", styles: ["kettlebell-sport"], knownFor: "Kettlebell sport competitor and coach.", category: "Kettlebell sport" },
  { slug: "taco-fleur", name: "Taco Fleur", role: "Founder, Cavemantraining", styles: ["flow", "conditioning", "hardstyle"], knownFor: "One of the largest libraries of kettlebell workout videos.", category: "Creators & communities" },
  { slug: "r-kettlebell", name: "r/kettlebell", role: "Community", styles: ["hardstyle", "kettlebell-sport", "flow", "conditioning"], knownFor: "The largest online kettlebell community, with a detailed community wiki for beginners.", category: "Creators & communities" },
];

export const podcasts: Podcast[] = [
  { name: "The Kettlebell Collective Podcast", hosts: "Tiffany Longcor", focus: "Education for kettlebell coaches and enthusiasts" },
  { name: "Kettlebell Corner", hosts: "Jeremiah Waylon & Roger Parks", focus: "Training theory: energy systems, programming, technique" },
  { name: "Ballistic Strength Radio", hosts: "Coach Solly", focus: "Kettlebell sport, weightlifting and nutrition" },
  { name: "The Platform Podcast", hosts: "Twin Cities Kettlebell Club", focus: "Kettlebell sport interviews with champions" },
  { name: "StrongFirst Podcast", hosts: "StrongFirst", focus: "Hardstyle strength training" },
];
