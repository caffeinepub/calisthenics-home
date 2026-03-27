import type { Difficulty } from "./exercises";

export type MuscleGroup = "full" | "upper" | "lower" | "core" | "cardio";

export interface RoutineExercise {
  exerciseId: string;
  sets: number;
  reps?: number;
  seconds?: number;
}

export interface Routine {
  id: string;
  name: string;
  difficulty: Difficulty;
  muscleGroup: MuscleGroup;
  estimatedMinutes: number;
  description: string;
  exercises: RoutineExercise[];
}

export const routines: Routine[] = [
  {
    id: "beginner-full-body",
    name: "Beginner Full Body",
    difficulty: "beginner",
    muscleGroup: "full",
    estimatedMinutes: 15,
    description:
      "Perfect first workout. Hit every muscle group with easy-to-learn fundamentals.",
    exercises: [
      { exerciseId: "jumping-jack", sets: 2, seconds: 30 },
      { exerciseId: "squat", sets: 3, reps: 12 },
      { exerciseId: "push-up", sets: 3, reps: 10 },
      { exerciseId: "glute-bridge", sets: 3, reps: 12 },
      { exerciseId: "plank", sets: 3, seconds: 20 },
    ],
  },
  {
    id: "beginner-upper-body",
    name: "Beginner Upper Body",
    difficulty: "beginner",
    muscleGroup: "upper",
    estimatedMinutes: 12,
    description:
      "Build your push strength from the ground up with these beginner-friendly upper body moves.",
    exercises: [
      { exerciseId: "push-up", sets: 3, reps: 10 },
      { exerciseId: "wide-push-up", sets: 3, reps: 8 },
      { exerciseId: "chair-dip", sets: 3, reps: 10 },
      { exerciseId: "pike-push-up", sets: 3, reps: 6 },
    ],
  },
  {
    id: "beginner-lower-body",
    name: "Beginner Lower Body",
    difficulty: "beginner",
    muscleGroup: "lower",
    estimatedMinutes: 12,
    description:
      "Build a strong foundation in your legs and glutes with these beginner-friendly moves.",
    exercises: [
      { exerciseId: "squat", sets: 3, reps: 15 },
      { exerciseId: "lunge", sets: 3, reps: 10 },
      { exerciseId: "glute-bridge", sets: 3, reps: 15 },
      { exerciseId: "wall-sit", sets: 3, seconds: 30 },
    ],
  },
  {
    id: "beginner-core",
    name: "Beginner Core",
    difficulty: "beginner",
    muscleGroup: "core",
    estimatedMinutes: 10,
    description:
      "Strengthen your midsection with these foundational core exercises.",
    exercises: [
      { exerciseId: "plank", sets: 3, seconds: 30 },
      { exerciseId: "crunch", sets: 3, reps: 20 },
      { exerciseId: "leg-raise", sets: 3, reps: 12 },
    ],
  },
  {
    id: "intermediate-full-body",
    name: "Intermediate Full Body",
    difficulty: "intermediate",
    muscleGroup: "full",
    estimatedMinutes: 25,
    description:
      "A challenging full-body session that combines strength and conditioning.",
    exercises: [
      { exerciseId: "burpee", sets: 3, reps: 8 },
      { exerciseId: "diamond-push-up", sets: 3, reps: 10 },
      { exerciseId: "jump-squat", sets: 3, reps: 12 },
      { exerciseId: "bicycle-crunch", sets: 3, reps: 20 },
      { exerciseId: "mountain-climber", sets: 3, seconds: 30 },
      { exerciseId: "reverse-lunge", sets: 3, reps: 12 },
    ],
  },
  {
    id: "intermediate-upper-body",
    name: "Intermediate Upper Body",
    difficulty: "intermediate",
    muscleGroup: "upper",
    estimatedMinutes: 20,
    description:
      "Take your upper body strength to the next level with these demanding push variations.",
    exercises: [
      { exerciseId: "diamond-push-up", sets: 4, reps: 12 },
      { exerciseId: "pike-push-up", sets: 4, reps: 10 },
      { exerciseId: "chair-dip", sets: 4, reps: 15 },
      { exerciseId: "wide-push-up", sets: 3, reps: 15 },
      { exerciseId: "push-up", sets: 3, reps: 20 },
    ],
  },
  {
    id: "intermediate-core",
    name: "Intermediate Core",
    difficulty: "intermediate",
    muscleGroup: "core",
    estimatedMinutes: 20,
    description:
      "Sculpt a strong, defined core with this intense intermediate session.",
    exercises: [
      { exerciseId: "plank", sets: 3, seconds: 60 },
      { exerciseId: "side-plank", sets: 3, seconds: 30 },
      { exerciseId: "bicycle-crunch", sets: 3, reps: 30 },
      { exerciseId: "leg-raise", sets: 3, reps: 15 },
      { exerciseId: "mountain-climber", sets: 3, seconds: 30 },
    ],
  },
  {
    id: "advanced-full-body",
    name: "Advanced Full Body",
    difficulty: "advanced",
    muscleGroup: "full",
    estimatedMinutes: 35,
    description:
      "Elite-level full body destruction. Not for the faint of heart.",
    exercises: [
      { exerciseId: "burpee", sets: 4, reps: 15 },
      { exerciseId: "jump-squat", sets: 4, reps: 15 },
      { exerciseId: "diamond-push-up", sets: 4, reps: 20 },
      { exerciseId: "mountain-climber", sets: 4, seconds: 45 },
      { exerciseId: "bicycle-crunch", sets: 4, reps: 40 },
      { exerciseId: "pike-push-up", sets: 4, reps: 15 },
      { exerciseId: "leg-raise", sets: 4, reps: 20 },
    ],
  },
  {
    id: "advanced-cardio-blast",
    name: "Advanced Cardio Blast",
    difficulty: "advanced",
    muscleGroup: "cardio",
    estimatedMinutes: 30,
    description:
      "Maximum intensity cardio circuit. Burn calories, build endurance, dominate.",
    exercises: [
      { exerciseId: "jumping-jack", sets: 3, seconds: 45 },
      { exerciseId: "high-knees", sets: 4, seconds: 45 },
      { exerciseId: "burpee", sets: 4, reps: 12 },
      { exerciseId: "mountain-climber", sets: 4, seconds: 45 },
      { exerciseId: "jump-squat", sets: 4, reps: 20 },
    ],
  },
];
