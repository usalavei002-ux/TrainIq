import { DbWorkoutExercise } from "./db"
import { DbWorkout } from "./db"
  
  export type DraftWorkout = {
    id: string | null,
    date: string
    status: string
    title: string
    exercises: DbWorkoutExercise[]
  }
