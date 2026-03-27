export type Difficulty = "beginner" | "intermediate" | "advanced";
export type Category = "upper" | "lower" | "core" | "cardio" | "full";

export interface Exercise {
  id: string;
  name: string;
  muscleGroups: string[];
  difficulty: Difficulty;
  category: Category;
  description: string;
  instructions: string[];
  recommendation: string;
}

export const exercises: Exercise[] = [
  {
    id: "push-up",
    name: "Push-Up",
    muscleGroups: ["Chest", "Triceps", "Shoulders"],
    difficulty: "beginner",
    category: "upper",
    description:
      "The classic upper-body staple. Builds chest, tricep, and shoulder strength using only your bodyweight.",
    instructions: [
      "Place hands shoulder-width apart on the floor, fingers pointing forward.",
      "Extend legs behind you, balancing on toes. Body forms a straight line from head to heels.",
      "Lower your chest to the floor by bending elbows, keeping them at ~45° angle to your torso.",
      "Push back up until arms are fully extended.",
      "Keep your core tight and hips level throughout.",
    ],
    recommendation: "3 sets × 12–15 reps",
  },
  {
    id: "wide-push-up",
    name: "Wide Push-Up",
    muscleGroups: ["Chest", "Front Deltoids"],
    difficulty: "beginner",
    category: "upper",
    description:
      "Wider hand placement shifts more emphasis onto the outer chest and front deltoids.",
    instructions: [
      "Place hands wider than shoulder-width, elbows flare out more.",
      "Lower chest toward the floor with control.",
      "Press back up, squeezing the chest at the top.",
    ],
    recommendation: "3 sets × 10–12 reps",
  },
  {
    id: "diamond-push-up",
    name: "Diamond Push-Up",
    muscleGroups: ["Triceps", "Chest"],
    difficulty: "intermediate",
    category: "upper",
    description:
      "Narrow hand placement forms a diamond shape, dramatically increasing tricep recruitment.",
    instructions: [
      "Place hands under your chest, thumbs and index fingers touching to form a diamond.",
      "Keep elbows close to your sides as you lower.",
      "Press back up focusing on tricep contraction.",
    ],
    recommendation: "3 sets × 8–12 reps",
  },
  {
    id: "pike-push-up",
    name: "Pike Push-Up",
    muscleGroups: ["Shoulders", "Triceps"],
    difficulty: "intermediate",
    category: "upper",
    description:
      "Inverted V position targets the shoulders similarly to an overhead press — great shoulder builder.",
    instructions: [
      "Start in a downward dog position, hips high, forming an inverted V.",
      "Lower the top of your head toward the floor between your hands.",
      "Press back up, fully extending arms.",
    ],
    recommendation: "3 sets × 8–10 reps",
  },
  {
    id: "chair-dip",
    name: "Chair Dip",
    muscleGroups: ["Triceps", "Chest", "Shoulders"],
    difficulty: "beginner",
    category: "upper",
    description:
      "Using a chair or bench, this classic dip variation trains the triceps effectively with zero gym equipment.",
    instructions: [
      "Sit on the edge of a sturdy chair. Place hands beside hips, fingers forward.",
      "Slide forward off the seat, supporting weight on hands.",
      "Lower your body by bending elbows to ~90°.",
      "Push back up until arms are straight.",
    ],
    recommendation: "3 sets × 10–15 reps",
  },
  {
    id: "squat",
    name: "Squat",
    muscleGroups: ["Quads", "Glutes", "Hamstrings"],
    difficulty: "beginner",
    category: "lower",
    description:
      "The king of lower-body exercises. Builds quad, glute, and hamstring strength with perfect form.",
    instructions: [
      "Stand with feet shoulder-width apart, toes slightly turned out.",
      "Push hips back and bend knees, lowering until thighs are parallel to the floor.",
      "Keep chest tall and knees tracking over toes.",
      "Drive through heels to stand back up.",
    ],
    recommendation: "3 sets × 15–20 reps",
  },
  {
    id: "jump-squat",
    name: "Jump Squat",
    muscleGroups: ["Quads", "Glutes", "Calves"],
    difficulty: "intermediate",
    category: "lower",
    description:
      "Explosive squat variation that combines strength with power and cardio conditioning.",
    instructions: [
      "Perform a squat descent.",
      "Explode upward into a jump at the bottom.",
      "Land softly with slightly bent knees to absorb impact.",
    ],
    recommendation: "3 sets × 10–15 reps",
  },
  {
    id: "lunge",
    name: "Lunge",
    muscleGroups: ["Quads", "Glutes", "Hip Flexors"],
    difficulty: "beginner",
    category: "lower",
    description:
      "Unilateral movement that improves balance, hip mobility, and leg strength simultaneously.",
    instructions: [
      "Stand tall, step one foot forward into a wide stance.",
      "Lower your back knee toward the floor, keeping front shin vertical.",
      "Push through the front heel to return to start.",
      "Alternate legs each rep.",
    ],
    recommendation: "3 sets × 12 reps each leg",
  },
  {
    id: "reverse-lunge",
    name: "Reverse Lunge",
    muscleGroups: ["Quads", "Glutes", "Hamstrings"],
    difficulty: "beginner",
    category: "lower",
    description:
      "Stepping backward reduces knee stress while increasing glute and hamstring activation.",
    instructions: [
      "Stand tall. Step one foot backward.",
      "Lower your back knee toward the floor.",
      "Keep front knee directly over ankle.",
      "Step back to starting position and alternate.",
    ],
    recommendation: "3 sets × 12 reps each leg",
  },
  {
    id: "wall-sit",
    name: "Wall Sit",
    muscleGroups: ["Quads", "Glutes"],
    difficulty: "beginner",
    category: "lower",
    description:
      "Isometric hold that builds incredible quad endurance and mental toughness.",
    instructions: [
      "Stand with back against a wall.",
      "Slide down until thighs are parallel to the floor.",
      "Feet flat, knees at 90°.",
      "Hold as long as possible, squeezing quads throughout.",
    ],
    recommendation: "3 sets × 30–60 seconds",
  },
  {
    id: "glute-bridge",
    name: "Glute Bridge",
    muscleGroups: ["Glutes", "Hamstrings", "Lower Back"],
    difficulty: "beginner",
    category: "lower",
    description:
      "Floor exercise that isolates the glutes and strengthens the posterior chain.",
    instructions: [
      "Lie on your back, knees bent, feet flat on the floor hip-width apart.",
      "Drive hips up by squeezing glutes until your body forms a straight line.",
      "Hold briefly at the top, then lower with control.",
    ],
    recommendation: "3 sets × 15–20 reps",
  },
  {
    id: "plank",
    name: "Plank",
    muscleGroups: ["Core", "Shoulders", "Glutes"],
    difficulty: "beginner",
    category: "core",
    description:
      "The ultimate isometric core exercise. Builds total-body tension and anti-rotation strength.",
    instructions: [
      "Place forearms on the floor, elbows under shoulders.",
      "Extend legs back, balance on toes.",
      "Body should form a perfectly straight line.",
      "Squeeze every muscle — abs, glutes, quads. Don't let hips sag.",
    ],
    recommendation: "3 sets × 30–60 seconds",
  },
  {
    id: "side-plank",
    name: "Side Plank",
    muscleGroups: ["Obliques", "Core", "Hip Abductors"],
    difficulty: "intermediate",
    category: "core",
    description:
      "Targets the often-neglected obliques and lateral core stability.",
    instructions: [
      "Lie on your side, prop yourself on one forearm.",
      "Stack feet, lift hips to form a straight line.",
      "Hold position without letting hips drop.",
      "Switch sides.",
    ],
    recommendation: "3 sets × 20–30 seconds each side",
  },
  {
    id: "crunch",
    name: "Crunch",
    muscleGroups: ["Abs"],
    difficulty: "beginner",
    category: "core",
    description:
      "Focused abdominal contraction for upper ab definition and strength.",
    instructions: [
      "Lie on back, knees bent, feet flat, hands behind head.",
      "Curl shoulders off the floor, contracting abs.",
      "Don't pull your neck — keep space between chin and chest.",
      "Lower slowly with control.",
    ],
    recommendation: "3 sets × 20–25 reps",
  },
  {
    id: "leg-raise",
    name: "Leg Raise",
    muscleGroups: ["Lower Abs", "Hip Flexors"],
    difficulty: "intermediate",
    category: "core",
    description:
      "Excellent lower ab exercise that builds the often-stubborn lower abdominal region.",
    instructions: [
      "Lie on your back, hands under lower back for support.",
      "Keep legs straight and raise them to 90°.",
      "Slowly lower without touching the floor.",
      "Keep lower back pressed into the floor throughout.",
    ],
    recommendation: "3 sets × 12–15 reps",
  },
  {
    id: "bicycle-crunch",
    name: "Bicycle Crunch",
    muscleGroups: ["Obliques", "Abs"],
    difficulty: "intermediate",
    category: "core",
    description:
      "Dynamic rotational crunch that hits both the obliques and the rectus abdominis.",
    instructions: [
      "Lie on back, hands behind head, knees at 90°.",
      "Bring one elbow toward the opposite knee while extending the other leg.",
      "Alternate sides in a pedaling motion.",
      "Keep the movement controlled, not rushed.",
    ],
    recommendation: "3 sets × 20 reps (10 each side)",
  },
  {
    id: "burpee",
    name: "Burpee",
    muscleGroups: ["Full Body", "Cardio"],
    difficulty: "intermediate",
    category: "full",
    description:
      "The ultimate conditioning exercise. Combines a squat, push-up, and jump for total-body intensity.",
    instructions: [
      "Stand, then drop hands to floor and jump feet back to push-up position.",
      "Perform a push-up.",
      "Jump feet forward to hands.",
      "Explode up into a jump, arms overhead.",
      "Land softly and repeat.",
    ],
    recommendation: "3 sets × 8–10 reps",
  },
  {
    id: "mountain-climber",
    name: "Mountain Climber",
    muscleGroups: ["Core", "Cardio", "Shoulders"],
    difficulty: "intermediate",
    category: "cardio",
    description:
      "Dynamic plank variation that drives up heart rate while shredding the core.",
    instructions: [
      "Start in a high plank position, hands under shoulders.",
      "Drive one knee toward your chest.",
      "Quickly switch legs in a running motion.",
      "Keep hips level and core tight throughout.",
    ],
    recommendation: "3 sets × 30–45 seconds",
  },
  {
    id: "high-knees",
    name: "High Knees",
    muscleGroups: ["Cardio", "Quads", "Core"],
    difficulty: "beginner",
    category: "cardio",
    description:
      "High-intensity cardio drill that elevates heart rate and strengthens hip flexors.",
    instructions: [
      "Stand with feet hip-width apart.",
      "Run in place, driving knees as high as possible (ideally hip height).",
      "Pump arms in coordination with legs.",
      "Stay on the balls of your feet.",
    ],
    recommendation: "3 sets × 30–45 seconds",
  },
  {
    id: "jumping-jack",
    name: "Jumping Jack",
    muscleGroups: ["Cardio", "Full Body"],
    difficulty: "beginner",
    category: "cardio",
    description:
      "Classic warm-up and cardio exercise that elevates heart rate and improves coordination.",
    instructions: [
      "Stand with feet together, arms at your sides.",
      "Jump feet out to the sides while raising arms overhead.",
      "Jump feet back together and lower arms.",
      "Maintain a steady rhythm.",
    ],
    recommendation: "3 sets × 30–45 seconds",
  },
];

export const getExerciseById = (id: string): Exercise | undefined =>
  exercises.find((e) => e.id === id);
