import { DbWorkout } from "@/src/entities/workout/types";
import { ModalTypes } from "../Calendar";

export type WorkoutInfoProps = {
    workout: DbWorkout,
    setIsOpen: React.Dispatch<React.SetStateAction<ModalTypes>>,
}