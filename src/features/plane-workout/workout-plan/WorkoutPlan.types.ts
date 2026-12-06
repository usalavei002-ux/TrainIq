import { DbSets, DraftWorkout, SetBlock, SetBlockUi } from "@/src/entities/workout/types"
import { WorkoutExercise } from "@/src/pages/calendar/modal/workout-form/plane-workout-/modal/PlaneWorkoutModal.types"

export type WorkoutPlanProps = {
    workout: DraftWorkout
    selectedExerciseId: string | null
    setSelectedExerciseId: React.Dispatch<React.SetStateAction<string | null>>
    selectExercise: (exercise: WorkoutExercise) => void
    setsToBlocks: (sets: DbSets[]) => SetBlock[]
  }