import type { Style } from "../types";

export const styles: Style[] = [
  {
    slug: "hardstyle",
    name: "Hardstyle",
    short: "Max tension. Swings, get-ups, presses.",
    color: "#FF5A1F",
    summary:
      "Hardstyle treats every rep as a strength event: generate as much force as possible, then relax. Sets are short, rest is generous, and technique standards are strict.",
    philosophy:
      "Strength is a skill. Hardstyle teaches you to create full-body tension on demand (glutes, abs, lats and grip working together), so that a swing becomes a violent hip snap and a press becomes a whole-body effort. Training is usually done fresh, practised often and kept well short of failure.",
    signatureLifts: ["Two-hand swing", "One-arm swing", "Turkish get-up", "Clean", "Military press", "Snatch", "Goblet squat"],
    suits: ["Beginners who want a clear, coached path", "Lifters chasing strength and power", "Busy people who want short, effective sessions"],
    bodies: ["StrongFirst (SFG)", "Dragon Door (RKC)"],
  },
  {
    slug: "kettlebell-sport",
    name: "Kettlebell Sport",
    short: "Girevoy Sport. 10 minutes, no put-down.",
    color: "#F2C230",
    summary:
      "Kettlebell Sport (Girevoy Sport) is a timed competitive discipline: lift as many reps as possible in ten minutes without setting the bell down. Efficiency, breathing and pacing matter as much as strength.",
    philosophy:
      "Where Hardstyle maximises force, Sport minimises waste. Lifters use relaxed lockouts, rack rests and timed breathing to sustain work for ten minutes. Results are measured in reps per weight category, so progress is objective and rankable.",
    signatureLifts: ["Jerk (one or two bells)", "Snatch", "Long cycle (clean and jerk)", "Half snatch"],
    suits: ["Competitive people who want a number to chase", "Endurance athletes", "Anyone who enjoys mastering technique over years"],
    bodies: ["IUKL", "WKSF", "IGSF", "American Kettlebell Alliance (AKA)", "Orange Kettlebell Club (OKC)", "IKFF"],
  },
  {
    slug: "flow",
    name: "Flow",
    short: "Continuous movement and mobility.",
    color: "#7B4FC9",
    summary:
      "Flow links movements together without stopping: halos, figure-8s, passes and transitions blend into sequences. It builds coordination, mobility and conditioning.",
    philosophy:
      "Flow treats the kettlebell as a tool for moving well rather than lifting heavy. Weights are usually lighter, sessions are creative, and the goal is smooth, controlled transitions through many planes of motion.",
    signatureLifts: ["Halo", "Figure-8", "Around-the-body pass", "Windmill", "Arm bar", "Flow sequences"],
    suits: ["People who get bored by sets and reps", "Mobility and joint health", "Martial artists and movers"],
    bodies: ["Independent coaches"],
  },
  {
    slug: "juggling",
    name: "Juggling",
    short: "Flips, releases and catches.",
    color: "#3FA34D",
    summary:
      "Kettlebell juggling involves releasing the bell and catching it again, with flips and spins around the body. It trains grip, reaction, timing and coordination under load.",
    philosophy:
      "Juggling is play with consequences. It demands a cleared training area, a light bell and a progression from simple flips to multi-rotation catches. Done well it builds forearm strength and athleticism that ordinary lifting doesn't.",
    signatureLifts: ["Flip and catch", "Hand-to-hand pass", "Between-the-legs pass", "Rotational release"],
    suits: ["Experienced lifters looking for a new challenge", "Grip and forearm development", "Training outdoors on grass"],
    bodies: ["Independent coaches"],
  },
  {
    slug: "conditioning",
    name: "Conditioning",
    short: "American swings, complexes and metcons.",
    color: "#D9342B",
    summary:
      "Conditioning-style kettlebell training uses bells inside mixed workouts: circuits, complexes, intervals and the overhead American swing popularised by CrossFit.",
    philosophy:
      "Here the kettlebell is one tool among many in the pursuit of work capacity. Complexes chain several lifts without putting the bell down; intervals push heart rate. Good coaches still insist on solid swing and clean technique first.",
    signatureLifts: ["American swing", "Kettlebell complexes", "Thrusters", "Farmer carries", "Swing intervals"],
    suits: ["Fat loss and general fitness", "CrossFit and functional fitness athletes", "Group classes"],
    bodies: ["CrossFit affiliates", "Independent coaches"],
  },
];

export const styleBySlug = (slug: string) => styles.find((s) => s.slug === slug);
