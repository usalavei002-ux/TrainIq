import { DbWorkout } from "@/src/entities/workout/types";
import getExerciseStats from "./getExerciseStats";

export default function getWorkoutStats(workout: DbWorkout) {
    return workout.exercises.reduce(
        (acc, e) => {
            const exerciseStats = getExerciseStats(e.sets)

            acc.totalExercises += 1
            acc.totalReps += exerciseStats.totalReps
            acc.totalSets += exerciseStats.totalSets

            return acc
        },
        { totalExercises: 0, totalReps: 0, totalSets: 0}
    )
}