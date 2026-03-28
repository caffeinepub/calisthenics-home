export interface SkillPhase {
  name: string;
  drills: string[];
  goal: string;
  duration: string;
}

export interface Skill {
  id: string;
  name: string;
  tier: "foundation" | "intermediate" | "advanced" | "elite";
  description: string;
  muscleGroups: string[];
  prerequisites: string[];
  phases: SkillPhase[];
}

export const skills: Skill[] = [
  {
    id: "hollow-body",
    name: "Hollow Body Hold",
    tier: "foundation",
    description:
      "The cornerstone of all calisthenics skills. A full-body tension position that trains your core to resist extension — the same tension pattern used in handstands, planches, and levers.",
    muscleGroups: ["Core", "Hip Flexors", "Shoulders"],
    prerequisites: [],
    phases: [
      {
        name: "Phase 1: Tuck Hold",
        drills: [
          "Lie on your back, press lower back into the floor",
          "Bring knees to chest, lift shoulders off the floor",
          "Hold arms straight overhead, breathe normally",
          "Tuck hollow body hold: 3 × 20 seconds",
        ],
        goal: "Hold a tuck hollow body for 30 seconds with no lower back gap",
        duration: "1-2 weeks",
      },
      {
        name: "Phase 2: One Leg Extended",
        drills: [
          "From tuck hold, extend one leg straight out at 45°",
          "Keep lower back pressed to floor, core fully engaged",
          "Alternate legs each set",
          "3 × 20 seconds each side",
        ],
        goal: "Hold one-leg extended hollow for 30 seconds per side",
        duration: "1-2 weeks",
      },
      {
        name: "Phase 3: Full Hollow Body",
        drills: [
          "Extend both legs straight, keep them at ~30° from the floor",
          "Arms overhead, legs together and squeezed",
          "Rock gently front-to-back to test tension (hollow body rock)",
          "3 × 30 seconds holds + 3 × 10 rocks",
        ],
        goal: "Hold full hollow body for 60 seconds",
        duration: "2-3 weeks",
      },
    ],
  },
  {
    id: "l-sit",
    name: "L-Sit",
    tier: "intermediate",
    description:
      "Legs parallel to the floor while supporting your entire body on your hands. A brutal compression strength skill that builds the hip flexor and core strength needed for all advanced holds.",
    muscleGroups: ["Hip Flexors", "Core", "Triceps", "Shoulders"],
    prerequisites: ["Hollow Body Hold"],
    phases: [
      {
        name: "Phase 1: Support Hold",
        drills: [
          "Place hands on the floor, depress shoulders hard",
          "Lift body up — just get off the floor, feet can stay down",
          "Support hold with straight arms: 3 × 30 seconds",
          "Work wrist flexibility daily (wrist circles, prayer stretch)",
        ],
        goal: "Hold a straight-arm support for 60 seconds comfortably",
        duration: "1-2 weeks",
      },
      {
        name: "Phase 2: Tuck L-Sit",
        drills: [
          "From support hold, tuck both knees to chest",
          "Hold tuck L-sit: 3 × 10 seconds, build to 30 seconds",
          "Single-leg extensions: tuck, then extend one leg",
          "Leg raise practice: seated, rock forward and lift legs",
        ],
        goal: "Hold tuck L-sit for 30 seconds, single-leg extension for 15 seconds",
        duration: "2-4 weeks",
      },
      {
        name: "Phase 3: Full L-Sit",
        drills: [
          "From tuck, slowly extend both legs forward, keep them together",
          "Point toes, press legs up via hip flexors — not just gravity",
          "Full L-sit holds: 3 × 5-10 seconds",
          "Compression exercises: seated pike raises, lying leg raises to 90°",
        ],
        goal: "Hold full L-sit for 10 seconds",
        duration: "3-6 weeks",
      },
      {
        name: "Phase 4: Consolidation",
        drills: [
          "Build hold time: 3 × 15 seconds, then 3 × 20 seconds",
          "Practice on paralettes or push-up handles for wrist comfort",
          "Attempt L-sit on finger-tip support for advanced wrist strength",
        ],
        goal: "Hold full L-sit for 30+ seconds",
        duration: "4-8 weeks",
      },
    ],
  },
  {
    id: "elbow-lever",
    name: "Elbow Lever",
    tier: "intermediate",
    description:
      "Balance your entire body horizontally, supported on a single elbow pressed into your hip. A visually impressive balance skill that requires core tension, body awareness, and surprisingly little strength once you find the balance point.",
    muscleGroups: ["Core", "Wrists", "Forearms", "Shoulders"],
    prerequisites: ["Hollow Body Hold"],
    phases: [
      {
        name: "Phase 1: Find the Elbow Point",
        drills: [
          "Kneel on the floor, plant one hand with fingers spread wide",
          "Press your elbow into your hip/abdomen just above the hip bone",
          "Lean forward to find the balance sweet spot",
          "Practice finding the point: 3 × 5 attempts",
        ],
        goal: "Consistently find the elbow-to-hip contact point without slipping",
        duration: "3-5 days",
      },
      {
        name: "Phase 2: Tuck Elbow Lever",
        drills: [
          "Lean forward with elbow on hip, tuck both knees to chest",
          "Balance with feet off the floor in a tuck position",
          "Hold for 3-5 seconds, then lower",
          "Practice 5 × 3 attempts, rest 60 seconds between sets",
        ],
        goal: "Hold tuck elbow lever for 5 seconds with control",
        duration: "1-2 weeks",
      },
      {
        name: "Phase 3: Extend One Leg",
        drills: [
          "From tuck elbow lever, slowly extend one leg back",
          "Keep core tight and body parallel to floor",
          "Single-leg extended holds: 3 × 5 seconds",
          "Focus on keeping your body as horizontal as possible",
        ],
        goal: "Hold one-leg extended elbow lever for 5 seconds",
        duration: "1-2 weeks",
      },
      {
        name: "Phase 4: Full Elbow Lever",
        drills: [
          "Extend both legs and hold body fully parallel to floor",
          "Body should be rigid — engage every muscle",
          "Build from 3 seconds to 10 seconds holds",
          "Attempt two-arm elbow lever: both elbows, body centered",
        ],
        goal: "Hold full elbow lever for 10 seconds",
        duration: "2-4 weeks",
      },
    ],
  },
  {
    id: "pistol-squat",
    name: "Pistol Squat",
    tier: "intermediate",
    description:
      "A single-leg squat where you descend all the way to the floor with one leg extended parallel to the ground. The gold standard for unilateral leg strength, requiring balance, flexibility, and explosive power.",
    muscleGroups: ["Quads", "Glutes", "Hamstrings", "Core", "Ankle Stability"],
    prerequisites: [],
    phases: [
      {
        name: "Phase 1: Mobility & Balance",
        drills: [
          "Deep squat hold with both feet: 3 × 60 seconds",
          "Ankle circles and dorsiflexion stretching daily",
          "Single-leg balance: 3 × 30 seconds per leg",
          "Assisted single-leg squat holding a doorframe",
        ],
        goal: "Full deep bilateral squat, balance on one leg for 30 seconds",
        duration: "2-3 weeks",
      },
      {
        name: "Phase 2: Box Pistol Squat",
        drills: [
          "Stand on an elevated surface (chair/box), lower yourself off the edge",
          "Keep free leg extended forward, squat as deep as possible",
          "Box pistol squats: 3 × 5 per leg",
          "Gradually lower box height over weeks",
        ],
        goal: "Box pistol squat to a low surface with control",
        duration: "2-4 weeks",
      },
      {
        name: "Phase 3: Assisted Pistol",
        drills: [
          "Hold a TRX, door frame, or pole lightly for balance",
          "Focus on going all the way down, heel stays on floor",
          "Eccentric pistol: lower slowly over 5 counts, stand with two legs",
          "3 × 5 assisted pistols per leg",
        ],
        goal: "Controlled descent to full depth with minimal assistance",
        duration: "3-4 weeks",
      },
      {
        name: "Phase 4: Freestanding Pistol",
        drills: [
          "Arms extended forward for counterbalance, no support",
          "Full depth pistol squat: 3 × 3 per leg",
          "Progress to 3 × 5, then 3 × 8 per leg",
          "Advanced: add a pause at the bottom for 2 seconds",
        ],
        goal: "3 clean freestanding pistol squats per leg",
        duration: "3-6 weeks",
      },
    ],
  },
  {
    id: "handstand",
    name: "Handstand",
    tier: "advanced",
    description:
      "The most iconic calisthenics skill. A freestanding balance on your hands requires full-body tension, shoulder strength, and fine motor balance control. Start against the wall and gradually strip away the support.",
    muscleGroups: ["Shoulders", "Core", "Wrists", "Forearms", "Triceps"],
    prerequisites: ["Hollow Body Hold", "L-Sit"],
    phases: [
      {
        name: "Phase 1: Wall Handstand",
        drills: [
          "Kick up with feet against the wall, belly to wall",
          "Stack wrists, shoulders, hips, and feet in a straight line",
          "Wall handstand holds: 3 × 30 seconds, build to 60 seconds",
          "Wall finger tapping: lift one hand briefly off the wall",
        ],
        goal: "Hold wall handstand for 60 seconds with straight body alignment",
        duration: "3-6 weeks",
      },
      {
        name: "Phase 2: Shoulder Alignment & Wrist Prep",
        drills: [
          "Pike shoulder shrugs: in a pike, shrug shoulders to ears and back",
          "Wrist strength: push-up position, rock forward on knuckles",
          "Frog stand/crow pose: balance on bent arms",
          "Handstand hold with one foot lightly touching wall",
        ],
        goal: "One-foot-touch handstand for 10 seconds",
        duration: "3-4 weeks",
      },
      {
        name: "Phase 3: Balance Training",
        drills: [
          "Chest-to-wall: face the wall, inch hands close to the wall",
          "Practice controlled kick-ups to find the balance point",
          "Pirouette taps: when off balance, turn rather than crash",
          "Freestanding attempts: aim for 1-3 seconds of balance",
        ],
        goal: "Freestanding handstand for 5 seconds",
        duration: "4-8 weeks",
      },
      {
        name: "Phase 4: Freestanding Handstand",
        drills: [
          "Daily handstand practice: 10-15 minutes minimum",
          "Finger pressure to correct balance: press fingertips to fall forward, heel to fall back",
          "Pirouette exits to stand safely",
          "Build hold time: 5s → 10s → 20s → 30s+",
        ],
        goal: "Freestanding handstand for 30 seconds",
        duration: "8-16 weeks",
      },
    ],
  },
  {
    id: "tuck-planche",
    name: "Tuck Planche",
    tier: "intermediate",
    description:
      "Your whole body supported on your hands with knees tucked to chest and body parallel to the floor. The essential gateway to full planche — it develops the critical shoulder protraction strength and body position.",
    muscleGroups: ["Anterior Deltoids", "Wrists", "Core", "Chest", "Triceps"],
    prerequisites: ["Hollow Body Hold", "L-Sit"],
    phases: [
      {
        name: "Phase 1: Planche Lean",
        drills: [
          "Push-up position, lean forward until shoulders pass wrists",
          "Keep body in a hollow position, arms straight",
          "Planche lean holds: 3 × 10 seconds, build to 30 seconds",
          "Protraction push-ups: at top of push-up, push further to round upper back",
        ],
        goal: "Planche lean hold for 30 seconds",
        duration: "2-4 weeks",
      },
      {
        name: "Phase 2: Frog Stand",
        drills: [
          "Squat, place hands on floor, press knees into triceps",
          "Lean forward and balance on hands",
          "Frog stand holds: 3 × 20 seconds, build to 60 seconds",
          "Transition: frog stand → slowly lift knees off triceps 1cm",
        ],
        goal: "Frog stand for 60 seconds with balance and control",
        duration: "2-3 weeks",
      },
      {
        name: "Phase 3: Tuck Planche",
        drills: [
          "From planche lean, tuck knees to chest — lift feet off floor",
          "Wrists slightly turned out, strong protraction throughout",
          "Tuck planche holds: 3 × 5 seconds, build to 15 seconds",
          "Tuck planche push-ups for strength",
        ],
        goal: "Hold tuck planche for 15 seconds",
        duration: "4-8 weeks",
      },
      {
        name: "Phase 4: Advanced Tuck & Extension",
        drills: [
          "Advanced tuck: open hips slightly, back horizontal",
          "Hold advanced tuck planche: 3 × 10 seconds",
          "Straddle planche attempts: open legs to V-shape",
          "Planche training 3-4 × per week with full recovery",
        ],
        goal: "Advanced tuck planche for 15 seconds, straddle planche attempts",
        duration: "6-12 weeks",
      },
    ],
  },
  {
    id: "dragon-flag",
    name: "Dragon Flag",
    tier: "advanced",
    description:
      "A full-body lever made famous by Bruce Lee. You lie on a bench, grip behind your head, and raise your body to a vertical position — then lower it with total control. One of the most impressive core exercises possible.",
    muscleGroups: ["Core", "Hip Flexors", "Lats", "Glutes", "Lower Back"],
    prerequisites: ["Hollow Body Hold"],
    phases: [
      {
        name: "Phase 1: Shoulder Bridge & Core Foundation",
        drills: [
          "Lying leg raises: flat on floor, raise both legs to 90° and lower slowly",
          "Hollow body rocks: 3 × 20 rocks",
          "Shoulder bridge holds: grip behind head, arch off floor",
          "Negative leg raises from 90° to floor in 5 counts",
        ],
        goal: "20 controlled lying leg raises, hollow body hold for 60 seconds",
        duration: "2-3 weeks",
      },
      {
        name: "Phase 2: Tuck Dragon Flag",
        drills: [
          "Grip bench or heavy object behind your head firmly",
          "Kick up into a tuck position, balanced on upper shoulders",
          "Hold tuck position, body as horizontal as possible",
          "Tuck dragon flag holds: 3 × 10 seconds",
        ],
        goal: "Hold tuck dragon flag horizontally for 10 seconds",
        duration: "2-4 weeks",
      },
      {
        name: "Phase 3: Negative Dragon Flag",
        drills: [
          "Kick up into full vertical position (or from tuck, extend legs)",
          "Lower your entire body as slowly as possible (5-10 counts)",
          "Keep the body completely rigid — no bend at hips",
          "3 × 3-5 negatives with maximum control",
        ],
        goal: "10-second negative dragon flag, fully rigid",
        duration: "4-6 weeks",
      },
      {
        name: "Phase 4: Full Dragon Flag",
        drills: [
          "From horizontal hold, press back up to vertical",
          "Full dragon flag reps: lower and raise with control",
          "Build volume: 3 × 3, then 3 × 5 full reps",
          "Advanced: add a 2-second pause at the bottom position",
        ],
        goal: "5 full dragon flag reps with total body control",
        duration: "6-10 weeks",
      },
    ],
  },
  {
    id: "v-sit",
    name: "V-Sit",
    tier: "advanced",
    description:
      "Like an L-sit but with legs raised high into a V shape above hip height. Requires exceptional hip flexor strength, hamstring flexibility, and core compression — a dramatic visual step up from the L-sit.",
    muscleGroups: ["Hip Flexors", "Core", "Triceps", "Shoulders", "Hamstrings"],
    prerequisites: ["L-Sit"],
    phases: [
      {
        name: "Phase 1: Compression Strength",
        drills: [
          "Seated pike pulses: sit on floor, fold forward repeatedly",
          "Compression holds: sit on floor, lift legs as high as possible using hip flexors",
          "Standing compression: hold ankle and pull leg to chest",
          "L-sit hold for 30 seconds — prerequisite work",
        ],
        goal: "Seated compression hold, legs at 45° with straight knees",
        duration: "3-4 weeks",
      },
      {
        name: "Phase 2: High L-Sit",
        drills: [
          "From L-sit, attempt to raise legs above horizontal",
          "Straddle L-sit: open legs to V, raise as high as possible",
          "High L-sit holds: 3 × 10 seconds",
          "Negative V-sit: raise legs high, slowly lower to L-sit level",
        ],
        goal: "Straddle legs raised above horizontal for 10 seconds",
        duration: "4-6 weeks",
      },
      {
        name: "Phase 3: V-Sit",
        drills: [
          "From high L-sit, continue pressing legs up past 45°",
          "Legs and torso form a V shape — roughly 90° total",
          "V-sit holds: 3 × 5 seconds, build to 15 seconds",
          "Practice straddle V-sit as an easier variant",
        ],
        goal: "Hold V-sit for 10 seconds",
        duration: "4-8 weeks",
      },
    ],
  },
  {
    id: "planche",
    name: "Planche",
    tier: "elite",
    description:
      "The pinnacle of pushing strength. Body horizontal to the ground, supported only on straight arms — no legs touching the floor. Requires years of progressive overload and is considered one of the hardest bodyweight skills achievable.",
    muscleGroups: ["Anterior Deltoids", "Chest", "Core", "Triceps", "Wrists"],
    prerequisites: ["Tuck Planche", "Handstand"],
    phases: [
      {
        name: "Phase 1: Straddle Planche",
        drills: [
          "From advanced tuck, slowly open legs to straddle",
          "Wide straddle reduces the lever arm — use this progression",
          "Straddle planche holds: 3 × 5 seconds, build to 15 seconds",
          "Straddle planche push-ups for added strength",
        ],
        goal: "Straddle planche for 15 seconds",
        duration: "8-16 weeks",
      },
      {
        name: "Phase 2: Straddle to Full Transition",
        drills: [
          "Slowly close legs during straddle planche hold",
          "Use resistance bands around waist for assistance if needed",
          "Half-straddle holds: legs partially closed",
          "Negative full planche: use a band to support, remove slowly",
        ],
        goal: "Legs halfway closed during planche hold for 5 seconds",
        duration: "12-24 weeks",
      },
      {
        name: "Phase 3: Full Planche",
        drills: [
          "Attempt full planche with legs together",
          "Full planche holds: 1-3 seconds initially",
          "Weighted straddle planche to overload the movement",
          "Full planche push-ups for the most elite athletes",
        ],
        goal: "Full planche for 5 seconds",
        duration: "6-12 months+",
      },
    ],
  },
  {
    id: "human-flag",
    name: "Human Flag",
    tier: "elite",
    description:
      "Hold your body sideways, parallel to the ground, gripping a vertical pole. Defies gravity with pure lateral core and shoulder strength. Requires a vertical pole or sturdy door frame. One of the most jaw-dropping skills in calisthenics.",
    muscleGroups: ["Obliques", "Lats", "Shoulders", "Core", "Hip Abductors"],
    prerequisites: ["Dragon Flag", "Hollow Body Hold"],
    phases: [
      {
        name: "Phase 1: Pole Work & Lateral Strength",
        drills: [
          "Tuck flag: grip pole, tuck knees and hold body sideways",
          "Side plank: build lateral core endurance, 3 × 60 seconds",
          "Press flag: arms bent, hold body diagonally",
          "Practice getting into the grip position comfortably",
        ],
        goal: "Tuck flag hold for 5 seconds, strong side plank",
        duration: "3-6 weeks",
      },
      {
        name: "Phase 2: Assisted Flag",
        drills: [
          "Have a partner support your hips at horizontal level",
          "Extend one leg, hold the other tucked",
          "One-leg extended flag: 3 × 5 seconds",
          "Negative full flag: jump to horizontal, resist gravity down",
        ],
        goal: "One-leg extended flag for 5 seconds",
        duration: "4-8 weeks",
      },
      {
        name: "Phase 3: Full Human Flag",
        drills: [
          "Extend both legs to horizontal, body fully rigid",
          "Push with bottom arm, pull with top arm",
          "Full flag holds: 1-3 seconds, build over months",
          "Flag training 2-3 × per week with full recovery",
        ],
        goal: "Full human flag for 5 seconds",
        duration: "8-16 weeks",
      },
    ],
  },
];
