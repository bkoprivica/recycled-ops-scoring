import type { DiagramKind } from "./drawings";

export type Shot = readonly [
  seconds: number, diagram: DiagramKind, layout: "hero" | "split" | "equation",
  title: string, description: string, equation?: string
];
export type Chapter = { title: string; duration: number; shots: readonly Shot[] };

// Chapter boundaries match TeslaEtherVideo.tsx exactly. Intra-chapter cuts
// are editorial V1 timings, not word-aligned narration cues.
export const chapters: readonly Chapter[] = [
  {
    "title": "The Mathematics of Tesla’s Luminous Ether",
    "duration": 72,
    "shots": [
      [
        9,
        "fieldlines",
        "hero",
        "The Mathematics of Tesla’s Luminous Ether",
        "From tubes of force to quantum coherence"
      ],
      [
        13,
        "medium",
        "split",
        "The active medium",
        "A physical substrate with density, motion, polarization, pressure and entropy."
      ],
      [
        13,
        "vortex",
        "hero",
        "Matter as organization",
        "A persistent configuration, not an isolated piece of substrate."
      ],
      [
        13,
        "stress",
        "split",
        "A field of force",
        "The reconstruction explores momentum exchange through pressure and stress."
      ],
      [
        12,
        "earthsun",
        "hero",
        "A planetary environment",
        "An electrically active Earth in a larger dynamical environment."
      ],
      [
        12,
        "mass",
        "split",
        "A single conjecture",
        "Could matter and some interactions arise from persistent organization in an active medium?"
      ]
    ]
  },
  {
    "title": "The Emptiness of Empty Space",
    "duration": 43,
    "shots": [
      [
        10,
        "medium",
        "hero",
        "The emptiness of empty space",
        "Quantum vacuum is not philosophical nothingness."
      ],
      [
        11,
        "medium",
        "split",
        "Vacuum and physical state",
        "Quantum fields possess a vacuum state with measurable consequences."
      ],
      [
        11,
        "fieldlines",
        "hero",
        "A different investigation",
        "Tesla’s active medium is a separate hypothesis, not a consequence of quantum field theory."
      ],
      [
        11,
        "medium",
        "split",
        "Constitutive variables",
        "A candidate continuum description for the reconstructed medium.",
        "ρₐ · u · P · s · Πₐ"
      ]
    ]
  },
  {
    "title": "Matter as Organized Structure",
    "duration": 47,
    "shots": [
      [
        5,
        "vortex",
        "hero",
        "Matter as organized structure",
        "The coherent-vortex hypothesis"
      ],
      [
        10,
        "vortex",
        "split",
        "The whirlpool analogy",
        "A persistent circulation pattern can survive replacement of its constituents."
      ],
      [
        17,
        "vortex",
        "hero",
        "Persistent configuration",
        "The identity of a localized excitation lies in its organization."
      ],
      [
        10,
        "vortex",
        "equation",
        "Vorticity and density",
        "A proposed density proxy, not a measured law.",
        "ω = ∇ × u     ρₘ = α|ω|² + βρₐχ"
      ],
      [
        5,
        "vortex",
        "split",
        "Pattern, not substrate",
        "The reconstruction treats matter as a localized configuration of the medium."
      ]
    ]
  },
  {
    "title": "Gravity Without Curvature",
    "duration": 54,
    "shots": [
      [
        10,
        "stress",
        "hero",
        "Gravity without curvature",
        "Tesla envisaged a real field of force."
      ],
      [
        14,
        "stress",
        "split",
        "Momentum exchange",
        "In a closed system, one body's momentum gain must be balanced elsewhere."
      ],
      [
        15,
        "stress",
        "equation",
        "Candidate stress balance",
        "Pressure gradient, electromagnetic stress and medium stress.",
        "Qgrav ≃ −∇Πₐ + ∇·Tₑₘ + ∇·τₐ"
      ],
      [
        15,
        "transport",
        "split",
        "Transport and gravitational exchange",
        "A proposed mechanism requiring comparison with established gravitational tests."
      ]
    ]
  },
  {
    "title": "The Mathematics of Tubes of Force",
    "duration": 56,
    "shots": [
      [
        11,
        "tubes",
        "hero",
        "Tubes of force",
        "Diffusion versus directional confinement"
      ],
      [
        15,
        "tubes",
        "split",
        "Isotropic diffusion",
        "Without confinement, a localized structure spreads."
      ],
      [
        15,
        "tubes",
        "split",
        "Transverse restoring drift",
        "An inward restoring drift can oppose transverse diffusion."
      ],
      [
        15,
        "tubes",
        "equation",
        "Characteristic transverse width",
        "A stationary Gaussian balance in the reduced model.",
        "ℓ⊥ = √(D⊥ / κ⊥)"
      ]
    ]
  },
  {
    "title": "A Universe That Remembers",
    "duration": 35,
    "shots": [
      [
        10,
        "memory",
        "hero",
        "A universe that remembers",
        "Persistent medium organization"
      ],
      [
        12,
        "memory",
        "split",
        "History-dependent configuration",
        "A galaxy's current medium state may depend on its past."
      ],
      [
        13,
        "memory",
        "split",
        "The observational challenge",
        "Flat rotation curves and Bullet Cluster observations must be explained. Curves shown are schematic, not data."
      ]
    ]
  },
  {
    "title": "One Particle, Many Possibilities",
    "duration": 51,
    "shots": [
      [
        12,
        "interference",
        "hero",
        "One particle, many possibilities",
        "Single-particle interference"
      ],
      [
        13,
        "interference",
        "split",
        "Localized detection",
        "Each electron produces an individual detector event."
      ],
      [
        13,
        "interference",
        "hero",
        "Coherent alternatives",
        "Many detections accumulate into an interference distribution."
      ],
      [
        13,
        "interference",
        "split",
        "The medium hypothesis",
        "A localized excitation might support an extended coherent configuration. This is an interpretation under investigation."
      ]
    ]
  },
  {
    "title": "Entanglement as Shared Constraint",
    "duration": 38,
    "shots": [
      [
        10,
        "entanglement",
        "hero",
        "Entanglement as shared constraint",
        "A nonseparable quantum state"
      ],
      [
        14,
        "entanglement",
        "split",
        "Separated measurements",
        "The two excitations may belong to one joint configuration; no controllable signal is depicted."
      ],
      [
        14,
        "entanglement",
        "split",
        "Bell's theorem remains a constraint",
        "A shared medium alone does not evade Bell locality. A viable joint law must preserve no-signalling."
      ]
    ]
  },
  {
    "title": "Hidden Structure Rather Than Hidden Dimensions",
    "duration": 39,
    "shots": [
      [
        10,
        "topology",
        "hero",
        "Hidden structure",
        "Rather than hidden spatial dimensions"
      ],
      [
        14,
        "topology",
        "split",
        "Internal state space",
        "Magnetization direction is an example of internal information at an ordinary spatial point."
      ],
      [
        15,
        "topology",
        "split",
        "Geometric versus internal modes",
        "Additional mathematical degrees of freedom need not be additional physical directions."
      ]
    ]
  },
  {
    "title": "The Laws of Organization",
    "duration": 40,
    "shots": [
      [
        10,
        "fieldlines",
        "hero",
        "Nearly ninety years later",
        "Tesla's unfinished idea remains a motivation for inquiry."
      ],
      [
        10,
        "vortex",
        "split",
        "The structure supporting matter",
        "The conjecture asks what sustains the patterns we call material objects."
      ],
      [
        10,
        "mass",
        "hero",
        "Emergent organization",
        "Interacting field dynamics contribute to hadronic mass; this does not establish a Tesla medium."
      ],
      [
        10,
        "medium",
        "hero",
        "The laws of organization",
        "A research programme, not a completed theory."
      ]
    ]
  }
];
export const CINEMATIC_FPS = 30;
export const CINEMATIC_DURATION = chapters.reduce((sum, chapter) => sum + chapter.duration * CINEMATIC_FPS, 0);
