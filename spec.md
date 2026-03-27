# CALI-X Calisthenics Home Workout App

## Current State
New project, no existing files.

## Requested Changes (Diff)

### Add
- Full calisthenics home workout app
- Exercise library (20+ bodyweight exercises, no equipment needed)
- Level-based routines (Beginner, Intermediate, Advanced)
- Guided workout timer with rest intervals and progress tracking
- Progress tracker showing completed workouts and streaks
- Authorization for saving user progress
- Landing/home page with app overview
- Exercise detail view with instructions and muscle groups
- Routine detail view with exercise list and difficulty

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Select authorization component for user accounts
2. Generate Motoko backend with exercises, routines, and workout history APIs
3. Build frontend with:
   - Landing page (hero, features, workout cards)
   - Exercise library (filterable by muscle group / level)
   - Routines page (beginner/intermediate/advanced)
   - Guided workout timer with donut ring progress
   - Progress tracker dashboard
   - Auth integration to save completed workouts
