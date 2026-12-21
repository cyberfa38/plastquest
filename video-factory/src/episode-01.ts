export const episode01 = {
  id: "ep01",
  episode: "EP. 01",
  series: "FLAP BRIEF",
  title: "The ALT Flap: Start With One Line",
  durationSeconds: 45,
  fps: 30,
  width: 1080,
  height: 1920,
  source: "Foundational descriptions: Song et al. (1984); Wei et al. (2002).",
  disclaimer: "Conceptual 3D illustration · Confirm anatomy with Doppler and operative findings.",
  scenes: [
    {
      start: 0,
      duration: 9,
      kicker: "SURFACE LANDMARKS",
      headline: "Start with one line.",
      caption: "Draw a line from the anterior superior iliac spine to the superolateral border of the patella.",
      labels: ["ASIS", "ASIS → superolateral patella"]
    },
    {
      start: 9,
      duration: 12,
      kicker: "PERFORATOR LOCALISATION",
      headline: "Find the midpoint.",
      caption: "The midpoint is a useful starting landmark for locating ALT perforators. It is a guide—not a guarantee.",
      labels: ["MIDPOINT", "Use Doppler to map perforators"]
    },
    {
      start: 21,
      duration: 13,
      kicker: "VASCULAR ANATOMY",
      headline: "Know the pedicle.",
      caption: "The descending branch of the lateral circumflex femoral artery is the common dominant pedicle of the ALT flap.",
      labels: ["LCFA", "Descending branch"]
    },
    {
      start: 34,
      duration: 11,
      kicker: "THE SURGICAL TRAP",
      headline: "Respect the intramuscular course.",
      caption: "Perforators may be musculocutaneous or septocutaneous. During intramuscular dissection, identify and protect motor branches to vastus lateralis.",
      labels: ["PERFORATORS", "Protect motor branches"]
    }
  ]
} as const;
