import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface NonStreakDay {
    missedWorkouts: bigint;
    missedDay: Time;
}
export interface Exercise {
    id: bigint;
    difficulty: DifficultyLevel;
    name: string;
    repsTarget: bigint;
    description: string;
    instructions: Array<string>;
    durationSeconds: bigint;
    muscleGroups: Array<MuscleGroup>;
}
export type Time = bigint;
export interface StreakInteraction {
    missedWorkouts: bigint;
    streakStart: Time;
    streakLength: bigint;
    streakEnd: Time;
}
export interface WorkoutData {
    completedAt: Time;
    exercisesCompleted: Array<bigint>;
    workoutId: bigint;
    durationSeconds: bigint;
    notes: string;
    routineId?: bigint;
}
export interface Routine {
    id: bigint;
    exerciseIds: Array<bigint>;
    difficulty: DifficultyLevel;
    name: string;
    description: string;
    category: WorkoutCategory;
    estimatedMinutes: bigint;
}
export interface WorkoutHistoryEntry {
    isRepeat: boolean;
    workout: WorkoutData;
}
export interface UserProfile {
    name: string;
}
export interface ProgressSummary {
    nonStreakDays: Array<NonStreakDay>;
    totalWorkouts: bigint;
    weeklyActivity: Array<bigint>;
    streakStartInteractions: Array<StreakInteraction>;
    consecutiveDays: bigint;
    currentStreak: bigint;
}
export enum DifficultyLevel {
    intermediate = "intermediate",
    beginner = "beginner",
    advanced = "advanced"
}
export enum MuscleGroup {
    shoulders = "shoulders",
    arms = "arms",
    back = "back",
    core = "core",
    chest = "chest",
    legs = "legs",
    fullBody = "fullBody"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum WorkoutCategory {
    balanceStability = "balanceStability",
    core = "core",
    mobility = "mobility",
    fullBody = "fullBody",
    strength = "strength",
    endurance = "endurance",
    cardio = "cardio"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    checkCurrentUserMissedStreakDay(workoutDate: Time): Promise<boolean>;
    getCallerStats(): Promise<ProgressSummary | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCurrentUserHasActiveStrike(): Promise<boolean>;
    getCurrentUserHasDailyWorkout(): Promise<boolean>;
    getCurrentUserIsDayInStreak(): Promise<boolean>;
    getCurrentUserMissedStreakDays(): Promise<Array<Time>>;
    getCurrentUserProgressSummary(): Promise<ProgressSummary | null>;
    getCurrentUserStats(): Promise<ProgressSummary | null>;
    getCurrentUserStreakData(): Promise<Array<{
        streakEndDate: Time;
        streakEndWorkout: WorkoutData;
        highestStreak: bigint;
        streakDays: Array<bigint>;
        currentStreak: bigint;
    }>>;
    getCurrentUserWeeklyActivity(): Promise<Array<bigint>>;
    getCurrentUserWorkoutHistory(): Promise<Array<WorkoutData>>;
    getCurrentUserWorkoutRepeatCount(): Promise<bigint>;
    getExercise(id: bigint | null): Promise<Exercise | null>;
    getExercises(): Promise<Array<Exercise>>;
    getHasCompleteRoutine(routineId: bigint): Promise<boolean>;
    getRoutine(id: bigint | null): Promise<Routine | null>;
    getRoutines(): Promise<Array<Routine>>;
    getRoutinesForDifficulty(minLevel: DifficultyLevel, maxLevel: DifficultyLevel): Promise<Array<Routine>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    logWorkout(routineId: bigint | null, exerciseIds: Array<bigint>, durationSeconds: bigint, notes: string): Promise<WorkoutHistoryEntry>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
