import type { AthleteProfile } from "../../athlete-profile/athlete-profile.types"
import type { DbWorkout } from "../../workout/types"
import type { MealsFromDb } from "../../meal/types"
import type { WorkoutForClientModal } from "../../workout/types"

export type ClientDetails = {
    user: {
        firstName: string | null,
        lastName: string | null,
        email: string | null,
        imageUrl: string | null,
    },
    profile: AthleteProfile | null,
    workout: DbWorkout | null,
    recentWorkouts: WorkoutForClientModal[]
    meals: MealsFromDb[],
}