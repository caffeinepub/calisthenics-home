import Map "mo:core/Map";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Int "mo:core/Int";
import Set "mo:core/Set";

import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import Migration "migration";

(with migration = Migration.run) actor {
  module WorkoutData {
    public func compare(w1 : WorkoutData, w2 : WorkoutData) : Order.Order {
      Int.compare(w2.completedAt, w1.completedAt);
    };
  };

  module Exercise {
    public func compare(e1 : Exercise, e2 : Exercise) : Order.Order {
      Nat.compare(e1.id, e2.id);
    };
  };

  module Routine {
    public func compare(r1 : Routine, r2 : Routine) : Order.Order {
      Nat.compare(r1.id, r2.id);
    };
  };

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

  type WorkoutData = {
    workoutId : Nat;
    routineId : ?Nat;
    exercisesCompleted : [Nat];
    durationSeconds : Nat;
    completedAt : Time.Time;
    notes : Text;
  };

  type WorkoutHistoryEntry = {
    workout : WorkoutData;
    isRepeat : Bool;
  };

  type ProgressSummary = {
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

  let exercises = Map.empty<Nat, Exercise>();
  let routines = Map.empty<Nat, Routine>();
  let workoutHistory = Map.empty<Principal, List.List<WorkoutData>>();
  let repeatTracking = Map.empty<Principal, Nat>();
  let uniqueWorkouts = Map.empty<Principal, Set.Set<Nat>>();
  let workoutStreaks = Map.empty<Principal, Nat>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextExerciseId = 0;
  var nextRoutineId = 0;
  var nextWorkoutId = 0;

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public query ({ caller }) func getExercises() : async [Exercise] {
    exercises.values().toArray().sort();
  };

  public query ({ caller }) func getRoutines() : async [Routine] {
    routines.values().toArray().sort();
  };

  public query ({ caller }) func getCallerStats() : async ?ProgressSummary {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view stats");
    };
    getUserStats(caller);
  };

  public query ({ caller }) func getRoutinesForDifficulty(
    minLevel : DifficultyLevel,
    maxLevel : DifficultyLevel,
  ) : async [Routine] {
    let filtered = routines.filter(
      func(_id, routine) {
        switch (routine.difficulty, minLevel, maxLevel) {
          case (#beginner, #beginner, _) { true };
          case (#intermediate, #beginner, #intermediate) { true };
          case (#intermediate, #intermediate, _) { true };
          case (#advanced, _, #advanced) { true };
          case (#advanced, #intermediate, #advanced) { true };
          case (_) { false };
        };
      }
    );
    filtered.values().toArray().sort();
  };

  public query ({ caller }) func getHasCompleteRoutine(routineId : Nat) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check routine completion");
    };
    switch (workoutHistory.get(caller)) {
      case (null) { false };
      case (?history) {
        func hasCompleted(workout : WorkoutData) : Bool {
          switch (workout.routineId) {
            case (?id) { id == routineId };
            case (null) { false };
          };
        };
        history.any(func(workout) { hasCompleted(workout) });
      };
    };
  };

  public query ({ caller }) func getRoutine(id : ?Nat) : async ?Routine {
    switch (id) {
      case (null) { null };
      case (?id) { routines.get(id) };
    };
  };

  public query ({ caller }) func getExercise(id : ?Nat) : async ?Exercise {
    switch (id) {
      case (null) { null };
      case (?id) { exercises.get(id) };
    };
  };

  public shared ({ caller }) func logWorkout(
    routineId : ?Nat,
    exerciseIds : [Nat],
    durationSeconds : Nat,
    notes : Text,
  ) : async WorkoutHistoryEntry {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can log workouts");
    };
    let workoutId = nextWorkoutId;
    nextWorkoutId += 1;

    let workout : WorkoutData = {
      workoutId;
      routineId;
      exercisesCompleted = exerciseIds;
      durationSeconds;
      completedAt = Time.now();
      notes;
    };

    let userHistory = switch (workoutHistory.get(caller)) {
      case (null) { List.fromArray<WorkoutData>([workout]) };
      case (?history) {
        history.put(0, workout);
        history;
      };
    };

    let isRepeat = switch (repeatTracking.get(caller)) {
      case (null) {
        repeatTracking.add(caller, 0);
        false;
      };
      case (?count) {
        let userRepeatCount = count + 1;
        repeatTracking.add(caller, userRepeatCount);
        userRepeatCount > 1;
      };
    };

    let userUniqueWorkouts = switch (uniqueWorkouts.get(caller)) {
      case (null) {
        let newMap = Set.empty<Nat>();
        newMap.add(workoutId);
        newMap;
      };
      case (?set) {
        set.add(workoutId);
        set;
      };
    };
    uniqueWorkouts.add(caller, userUniqueWorkouts);

    let currentStreak = switch (workoutStreaks.get(caller)) {
      case (null) { 0 };
      case (?streak) { streak };
    };

    workoutHistory.add(caller, userHistory);
    workoutStreaks.add(caller, currentStreak + 1);

    { workout; isRepeat };
  };

  public query ({ caller }) func getCurrentUserWorkoutHistory() : async [WorkoutData] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view workout history");
    };
    switch (workoutHistory.get(caller)) {
      case (null) { [] };
      case (?history) { history.toArray().sort() };
    };
  };

  public query ({ caller }) func getCurrentUserStreakData() : async [
    {
      currentStreak : Nat;
      highestStreak : Nat;
      streakEndDate : Time.Time;
      streakEndWorkout : WorkoutData;
      streakDays : [Nat];
    }
  ] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view workout history");
    };
    switch (workoutHistory.get(caller)) {
      case (null) { [] };
      case (?history) {
        let streaks = List.empty<{ currentStreak : Nat; highestStreak : Nat; streakEndDate : Time.Time; streakEndWorkout : WorkoutData; streakDays : [Nat] }>();
        var currentStreak = 0;
        var highestStreak = 0;
        var streakEndDate : ?Time.Time = null;
        var streakEndWorkout : ?WorkoutData = null;
        let currentStreakDays = List.empty<Nat>();
        for (entry in history.values()) {
          let workout = entry;
          let isNextDay = switch (history.find(func(w) { workout.completedAt == w.completedAt })) {
            case (null) { false };
            case (_) { true };
          };
          if (isNextDay) {
            if (currentStreak == 0) {
              currentStreak := 1;
            } else {
              currentStreak += 1;
            };
            currentStreakDays.put(currentStreakDays.size(), currentStreak);
            streakEndDate := ?workout.completedAt;
            streakEndWorkout := ?workout;
          } else {
            currentStreak := 0;
          };
          if (currentStreak > highestStreak) {
            highestStreak := currentStreak;
          };
          switch (streakEndDate, streakEndWorkout) {
            case (?date, ?workout) {
              streaks.put(streaks.size(), {
                currentStreak;
                highestStreak;
                streakEndDate = date;
                streakEndWorkout = workout;
                streakDays = currentStreakDays.toArray();
              });
            };
            case (_) {};
          };
        };
        streaks.toArray();
      };
    };
  };

  public query ({ caller }) func checkCurrentUserMissedStreakDay(workoutDate : Time.Time) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view workout history");
    };
    switch (workoutHistory.get(caller)) {
      case (null) { true };
      case (?history) {
        func isToday(workout : WorkoutData) : Bool {
          let currentTime = workout.completedAt;
          let timeDifference = workoutDate - currentTime;
          timeDifference <= 86400000 and timeDifference >= 0;
        };
        history.any(func(workout) { isToday(workout) });
      };
    };
  };

  public query ({ caller }) func getCurrentUserMissedStreakDays() : async [Time.Time] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view workout history");
    };
    switch (workoutHistory.get(caller)) {
      case (null) { [] };
      case (?history) {
        let missedDays = List.empty<Time.Time>();
        let currentTime = Time.now();
        for (entry in history.values()) {
          func isToday(workout : WorkoutData) : Bool {
            let timeDifference = currentTime - workout.completedAt;
            timeDifference <= 86400000 and timeDifference >= 0;
          };
          if (not (isToday(entry))) {
            missedDays.put(missedDays.size(), entry.completedAt);
          };
        };
        missedDays.toArray();
      };
    };
  };

  public query ({ caller }) func getCurrentUserProgressSummary() : async ?ProgressSummary {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view progress summary");
    };
    getUserStats(caller);
  };

  public query ({ caller }) func getCurrentUserWorkoutRepeatCount() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view repeat count");
    };
    switch (repeatTracking.get(caller)) {
      case (null) { 0 };
      case (?count) { count };
    };
  };

  func getUserStats(userId : Principal) : ?ProgressSummary {
    switch (workoutHistory.get(userId)) {
      case (null) { null };
      case (?history) {
        let totalWorkouts = history.size();
        let consecutiveDays = switch (workoutStreaks.get(userId)) {
          case (null) { 0 };
          case (?streak) { streak };
        };
        let currentStreak = switch (workoutStreaks.get(userId)) {
          case (null) { 0 };
          case (?streak) { streak };
        };
        let weeklyActivity = [0, 0, 0, 0, 0, 0, 0];
        let streakStartInteractions = [ ];
        let nonStreakDays = [ ];
        ?{
          totalWorkouts;
          consecutiveDays;
          currentStreak;
          weeklyActivity;
          streakStartInteractions;
          nonStreakDays;
        };
      };
    };
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getCurrentUserStats() : async ?ProgressSummary {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view progress summary");
    };
    getUserStats(caller);
  };

  public query ({ caller }) func getCurrentUserHasActiveStrike() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view streak status");
    };
    switch (workoutStreaks.get(caller)) {
      case (null) { false };
      case (?streak) { streak > 1 };
    };
  };

  public query ({ caller }) func getCurrentUserIsDayInStreak() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check streak days");
    };
    switch (workoutHistory.get(caller)) {
      case (null) { false };
      case (?history) {
        let todayWorkouts = history.filter(
          func(workout) {
            let currentTime = Time.now();
            let timeDifference = currentTime - workout.completedAt;
            timeDifference <= 86400000 and timeDifference >= 0;
          }
        );
        not (todayWorkouts.isEmpty());
      };
    };
  };

  public query ({ caller }) func getCurrentUserWeeklyActivity() : async [Nat] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view weekly activity");
    };
    switch (workoutHistory.get(caller)) {
      case (null) { [0, 0, 0, 0, 0, 0, 0] };
      case (?history) {
        let weeklyActivity = [var 0, 0, 0, 0, 0, 0, 0];
        for (workout in history.values()) {
          let dayOfWeek = getDayOfWeek(workout.completedAt);
          weeklyActivity[dayOfWeek] += 1;
        };
        weeklyActivity.toArray();
      };
    };
  };

  public query ({ caller }) func getCurrentUserHasDailyWorkout() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check daily workouts");
    };
    switch (workoutHistory.get(caller)) {
      case (null) { false };
      case (?history) {
        func isToday(workout : WorkoutData) : Bool {
          let currentTime = workout.completedAt;
          let timeDifference = Time.now() - currentTime;
          timeDifference <= 86400000 and timeDifference >= 0;
        };
        history.any(func(workout) { isToday(workout) });
      };
    };
  };

  func getDayOfWeek(timestamp : Time.Time) : Nat {
    let dayOfWeek = Int.abs((timestamp / 86400000000000) % 7);
    dayOfWeek;
  };
};
