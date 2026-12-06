import { StatusState } from "../model"

export type DbSets = {
    id: string
    reps: number
    weight: number
    order: number
  }
  
  export type DbWorkoutExercise = {
    id: string
    name: string
    order: number
    sets: DbSets[]
  }
  
  export type DbWorkout = {
    id: string
    date: Date
    status: StatusState
    title: string
    exercises: DbWorkoutExercise[]
  }

  export type WorkoutForClientModal =
  Omit<DbWorkout, "exercises"> & {
      exercises: {
        id: string,
        name: string,
      }[]
  }

  export type DbWorkoutRow =
  Omit<DbWorkout, "exercises"> & {
    workout_exercises: DbWorkoutExercise[];
  };

  export type WorkoutForCalendar = {
    id: string,
    status: StatusState,
    date: string,
  }

