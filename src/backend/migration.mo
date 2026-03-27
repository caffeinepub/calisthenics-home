import Map "mo:core/Map";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Time "mo:core/Time";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import AccessControl "authorization/access-control";

module {
  type MuscleGroup = {
    #chest;
    #back;
    #shoulders;
    #arms;
    #legs;
    #core;
    #fullBody;
  };

  type DifficultyLevel = {
    #beginner;
    #intermediate;
    #advanced;
  };

  type WorkoutCategory = {
    #strength;
    #endurance;
    #balanceStability;
    #core;
    #cardio;
    #mobility;
    #fullBody;
  };

  type Exercise = {
    id : Nat;
    name : Text;
    description : Text;
    muscleGroups : [MuscleGroup];
    difficulty : DifficultyLevel;
    instructions : [Text];
    durationSeconds : Nat;
    repsTarget : Nat;
  };

  type Routine = {
    id : Nat;
    name : Text;
    description : Text;
    difficulty : DifficultyLevel;
    estimatedMinutes : Nat;
    exerciseIds : [Nat];
    category : WorkoutCategory;
  };

  type StreakData = {
    workoutStreak : Nat;
    streakStartDate : Time.Time;
    highestStreak : Nat;
    streakEndDate : Time.Time;
    streakEndWorkout : Nat;
    missedDay : Time.Time;
    missedWorkouts : Nat;
    currentStreakDayCount : Nat;
    streakDays : [Time.Time];
    lastStreakStartDate : Time.Time;
  };

  type WorkoutHistoryEntry = {
    workout : WorkoutData;
    isRepeat : Bool;
  };

  type WorkoutData = {
    workoutId : Nat;
    routineId : ?Nat;
    exercisesCompleted : [Nat];
    durationSeconds : Nat;
    completedAt : Time.Time;
    notes : Text;
  };

  type WorkoutHistory = {
    totalWorkouts : Nat;
    consecutiveDays : Nat;
    currentStreak : Nat;
    weeklyActivity : [Nat];
    streakStartInteractions : [StreakInteraction];
    nonStreakDays : [NonStreakDay];
  };

  type StreakInteraction = {
    streakStart : Time.Time;
    streakEnd : Time.Time;
    missedWorkouts : Nat;
    streakLength : Nat;
  };

  type NonStreakDay = {
    missedDay : Time.Time;
    missedWorkouts : Nat;
  };

  type UserProfile = {
    name : Text;
  };

  type OldActor = {
    workoutHistory : Map.Map<Principal, List.List<{
      workoutId : Nat;
      routineId : Text;
      routineName : Text;
      durationSeconds : Nat;
      completedAt : Time.Time;
    }>>;
    nextWorkoutId : Nat;
    userProfiles : Map.Map<Principal, UserProfile>;
    accessControlState : AccessControl.AccessControlState;
  };

  type NewActor = {
    nextExerciseId : Nat;
    nextRoutineId : Nat;
    nextWorkoutId : Nat;
    exercises : Map.Map<Nat, Exercise>;
    routines : Map.Map<Nat, Routine>;
    workoutHistory : Map.Map<Principal, List.List<WorkoutData>>;
    repeatTracking : Map.Map<Principal, Nat>;
    uniqueWorkouts : Map.Map<Principal, Set.Set<Nat>>;
    workoutStreaks : Map.Map<Principal, Nat>;
    userProfiles : Map.Map<Principal, UserProfile>;
    accessControlState : AccessControl.AccessControlState;
  };

  public func run(old : OldActor) : NewActor {
    {
      nextExerciseId = 21;
      nextRoutineId = 9;
      nextWorkoutId = old.nextWorkoutId;
      exercises = extractDefaultExercises();
      routines = extractDefaultRoutines();
      workoutHistory = old.workoutHistory.map(
        func(_principal, workoutList) {
          workoutList.map(
            func(oldWorkout) {
              {
                workoutId = oldWorkout.workoutId;
                routineId = null;
                exercisesCompleted = [];
                durationSeconds = oldWorkout.durationSeconds;
                completedAt = oldWorkout.completedAt;
                notes = "old workout without notes";
              };
            }
          );
        }
      );
      repeatTracking = Map.empty<Principal, Nat>();
      uniqueWorkouts = Map.empty<Principal, Set.Set<Nat>>();
      workoutStreaks = Map.empty<Principal, Nat>();
      userProfiles = old.userProfiles;
      accessControlState = old.accessControlState;
    };
  };

  func extractDefaultRoutines() : Map.Map<Nat, Routine> {
    let routinesList : [Routine] = [
      {
        id = 1;
        name = "Full Body Beginner";
        description = "A beginner-friendly full body workout focusing on basic exercises";
        difficulty = #beginner;
        estimatedMinutes = 30;
        exerciseIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        category = #fullBody;
      },
      {
        id = 2;
        name = "Upper Body Beginner";
        description = "A beginner routine for building upper body strength";
        difficulty = #beginner;
        estimatedMinutes = 25;
        exerciseIds = [1, 3, 5, 7, 9, 10, 13];
        category = #strength;
      },
      {
        id = 3;
        name = "Lower Body Beginner";
        description = "A beginner routine for developing lower body strength and endurance";
        difficulty = #beginner;
        estimatedMinutes = 28;
        exerciseIds = [2, 4, 6, 8, 11, 13, 14];
        category = #strength;
      },
      {
        id = 4;
        name = "Full Body Intermediate";
        description = "An intermediate full body routine with more volume and intensity";
        difficulty = #intermediate;
        estimatedMinutes = 35;
        exerciseIds = [12, 13, 14, 15, 16, 17, 18, 19, 20];
        category = #fullBody;
      },
      {
        id = 5;
        name = "Upper Body Intermediate";
        description = "An intermediate upper body routine focusing on building strength";
        difficulty = #intermediate;
        estimatedMinutes = 30;
        exerciseIds = [12, 14, 16, 18, 20];
        category = #strength;
      },
      {
        id = 6;
        name = "Lower Body Intermediate";
        description = "An intermediate routine to develop lower body strength and endurance";
        difficulty = #intermediate;
        estimatedMinutes = 32;
        exerciseIds = [15, 17, 19, 20];
        category = #strength;
      },
      {
        id = 7;
        name = "Full Body Advanced";
        description = "An advanced full body workout with high intensity and complexity";
        difficulty = #advanced;
        estimatedMinutes = 45;
        exerciseIds = [1, 4, 7, 10, 13, 16, 19];
        category = #fullBody;
      },
      {
        id = 8;
        name = "Upper Body Advanced";
        description = "Challenging upper body routine for advanced strength and muscle building";
        difficulty = #advanced;
        estimatedMinutes = 40;
        exerciseIds = [2, 5, 8, 11, 14, 17];
        category = #strength;
      },
      {
        id = 9;
        name = "Lower Body Advanced";
        description = "A demanding lower body routine for advanced athletes";
        difficulty = #advanced;
        estimatedMinutes = 42;
        exerciseIds = [3, 6, 9, 12, 15, 18];
        category = #strength;
      },
    ];
    let routinesMap = Map.empty<Nat, Routine>();
    for (routine in routinesList.values()) {
      routinesMap.add(routine.id, routine);
    };
    routinesMap;
  };

  func extractDefaultExercises() : Map.Map<Nat, Exercise> {
    let exercises : [Exercise] = [
      {
        id = 1;
        name = "Push-Ups";
        description = "A classic upper body exercise targeting the chest, triceps, and shoulders.";
        muscleGroups = [#chest, #arms, #shoulders];
        difficulty = #beginner;
        instructions = [
          "Start in a plank position",
          "Lower your body until your chest nearly touches the floor",
          "Push back up to the starting position",
        ];
        durationSeconds = 30;
        repsTarget = 10;
      },
      {
        id = 2;
        name = "Squats";
        description = "A compound exercise focusing on the lower body, specifically the quads, hamstrings, and glutes.";
        muscleGroups = [#legs];
        difficulty = #beginner;
        instructions = [
          "Stand with feet shoulder-width apart",
          "Lower your body as if sitting back into a chair",
          "Keep your back straight and chest up",
          "Push through your heels to return to standing position",
        ];
        durationSeconds = 30;
        repsTarget = 15;
      },
      {
        id = 3;
        name = "Lunges";
        description = "An effective lower body exercise targeting the quads, glutes, and hamstrings.";
        muscleGroups = [#legs];
        difficulty = #beginner;
        instructions = [
          "Step forward with one leg",
          "Lower your body until your front thigh is parallel to the ground",
          "Push back to the starting position",
        ];
        durationSeconds = 30;
        repsTarget = 12;
      },
      {
        id = 4;
        name = "Burpees";
        description = "A full-body movement combining a squat, push-up, and jump.";
        muscleGroups = [#fullBody];
        difficulty = #intermediate;
        instructions = [
          "Start standing",
          "Drop into a squat position",
          "Kick feet back into a push-up position",
          "Perform a push-up",
          "Jump feet back to squat",
          "Explosively jump upward",
        ];
        durationSeconds = 30;
        repsTarget = 10;
      },
      {
        id = 5;
        name = "Mountain Climbers";
        description = "An effective core and cardio exercise.";
        muscleGroups = [#core];
        difficulty = #beginner;
        instructions = [
          "Start in a plank position",
          "Bring knees towards chest alternately",
          "Maintain a fast pace",
        ];
        durationSeconds = 30;
        repsTarget = 15;
      },
      {
        id = 6;
        name = "Plank";
        description = "An isometric exercise that targets the core muscles.";
        muscleGroups = [#core];
        difficulty = #beginner;
        instructions = [
          "Support your body on elbows and toes",
          "Keep your body straight",
          "Hold as long as possible",
        ];
        durationSeconds = 30;
        repsTarget = 5;
      },
      {
        id = 7;
        name = "Jumping Jacks";
        description = "A classic aerobic exercise to raise heart rate.";
        muscleGroups = [#fullBody];
        difficulty = #beginner;
        instructions = [
          "Start standing with feet together",
          "Jump feet out while raising arms overhead",
          "Return to starting position",
        ];
        durationSeconds = 30;
        repsTarget = 15;
      },
      {
        id = 8;
        name = "High Knees";
        description = "Intense cardio exercise using bodyweight to elevate heart rate.";
        muscleGroups = [#legs];
        difficulty = #beginner;
        instructions = [
          "Run in place while bringing knees as high as possible",
          "Pump arms for momentum",
          "Maintain a fast pace",
        ];
        durationSeconds = 30;
        repsTarget = 15;
      },
      {
        id = 9;
        name = "Tricep Dips";
        description = "Upper body exercise targeting the triceps using only bodyweight.";
        muscleGroups = [#arms];
        difficulty = #beginner;
        instructions = [
          "Use a stable surface",
          "Lower your body until arms are at 90 degrees",
          "Push back up to starting position",
        ];
        durationSeconds = 30;
        repsTarget = 10;
      },
      {
        id = 10;
        name = "Glute Bridges";
        description = "Effective for targeting the glutes and lower back.";
        muscleGroups = [#legs];
        difficulty = #beginner;
        instructions = [
          "Lie on your back with knees bent",
          "Lift hips towards the ceiling",
          "Squeeze glutes at the top",
        ];
        durationSeconds = 30;
        repsTarget = 12;
      },
      {
        id = 11;
        name = "Bicycle Crunches";
        description = "Intense core exercise targeting the obliques and rectus abdominis.";
        muscleGroups = [#core];
        difficulty = #intermediate;
        instructions = [
          "Lie on your back",
          "Bring opposite elbow to knee",
          "Alternate sides in a pedaling motion",
        ];
        durationSeconds = 30;
        repsTarget = 12;
      },
      {
        id = 12;
        name = "Leg Raises";
        description = "Lower abdominal exercise using only bodyweight.";
        muscleGroups = [#core];
        difficulty = #intermediate;
        instructions = [
          "Lie flat on your back",
          "Lift legs until perpendicular",
          "Slowly lower back down",
        ];
        durationSeconds = 30;
        repsTarget = 12;
      },
      {
        id = 13;
        name = "Superman";
        description = "Back-strengthening exercise using bodyweight.";
        muscleGroups = [#back];
        difficulty = #beginner;
        instructions = [
          "Lie face down",
          "Lift arms and legs off the floor",
          "Squeeze lower back muscles",
        ];
        durationSeconds = 30;
        repsTarget = 10;
      },
      {
        id = 14;
        name = "Inchworm";
        description = "Dynamic movement targeting core stability and flexibility.";
        muscleGroups = [#core, #shoulders];
        difficulty = #beginner;
        instructions = [
          "Start standing",
          "Bend at the waist and walk hands out to a plank",
          "Walk hands back to starting position",
        ];
        durationSeconds = 30;
        repsTarget = 10;
      },
      {
        id = 15;
        name = "Side Plank";
        description = "Isometric side core exercise using bodyweight.";
        muscleGroups = [#core];
        difficulty = #intermediate;
        instructions = [
          "Lie on your side",
          "Support your body on one elbow and feet",
          "Keep body in a straight line",
        ];
        durationSeconds = 30;
        repsTarget = 10;
      },
      {
        id = 16;
        name = "Calf Raises";
        description = "Simple exercise for targeting the calf muscles.";
        muscleGroups = [#legs];
        difficulty = #beginner;
        instructions = [
          "Stand tall with feet shoulder-width apart",
          "Lift heels off the ground",
          "Lower back down with control",
        ];
        durationSeconds = 30;
        repsTarget = 12;
      },
      {
        id = 17;
        name = "Wall Sit";
        description = "Isometric exercise for building leg endurance.";
        muscleGroups = [#legs];
        difficulty = #intermediate;
        instructions = [
          "Lean against a wall",
          "Slide down until thighs are parallel to ground",
          "Hold position",
        ];
        durationSeconds = 30;
        repsTarget = 5;
      },
      {
        id = 18;
        name = "Pike Push-ups";
        description = "An advanced push-up variation emphasizing shoulder strength.";
        muscleGroups = [#shoulders, #chest];
        difficulty = #advanced;
        instructions = [
          "Start in a downward dog position",
          "Lower head towards the floor",
          "Push back up",
        ];
        durationSeconds = 30;
        repsTarget = 10;
      },
      {
        id = 19;
        name = "Hollow Body Hold";
        description = "Advanced core exercise for building stability.";
        muscleGroups = [#core];
        difficulty = #advanced;
        instructions = [
          "Lie on your back",
          "Lift shoulders and legs off ground",
          "Hold position with lower back pressed to floor",
        ];
        durationSeconds = 30;
        repsTarget = 5;
      },
      {
        id = 20;
        name = "Broad Jumps";
        description = "Explosive lower body exercise.";
        muscleGroups = [#legs];
        difficulty = #intermediate;
        instructions = [
          "Start in athletic stance",
          "Jump forward explosively",
          "Land softly and reset",
        ];
        durationSeconds = 30;
        repsTarget = 10;
      },
    ];
    let exerciseMap = Map.empty<Nat, Exercise>();
    for (exercise in exercises.values()) {
      exerciseMap.add(exercise.id, exercise);
    };
    exerciseMap;
  };
};
