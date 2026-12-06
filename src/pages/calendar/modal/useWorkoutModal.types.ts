import { DraftWorkout } from "@/src/entities/workout/types";

export type UseWorkoutModalParams = {
    workoutFromModal: DraftWorkout
    setWorkout: React.Dispatch<React.SetStateAction<DraftWorkout>>
    initialDate: string
    selectedExerciseId: string | null
    setSelectedExerciseId: React.Dispatch<React.SetStateAction<string | null>>
}