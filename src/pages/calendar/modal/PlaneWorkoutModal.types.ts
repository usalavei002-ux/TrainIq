import { DbWorkout } from "@/src/entities/workout/types";
import { DraftWorkout } from "@/src/entities/workout/types";
import { ModalTypes } from "../Calendar";
//отредактировать импорт когда закончу рефакторинг

export type ModalProps = {
    userId: string,
    setIsOpen: React.Dispatch<React.SetStateAction<ModalTypes>>,
    date: Date,
    workout: DbWorkout | null,
    setWorkoutFromDb: React.Dispatch<React.SetStateAction<DbWorkout | null>>
    // onSaved?: () => Promise<void>;
}

export type WorkoutExercise = DraftWorkout["exercises"][number]