import { DbSets } from "@/src/entities/workout/types"

export default function getExerciseStats(sets: DbSets[]) {
    return sets.reduce(
        (acc, set) => {
            acc.totalSets += 1
            acc.totalReps += set.reps
            return acc
        },
        { totalSets: 0, totalReps: 0}
    )
}