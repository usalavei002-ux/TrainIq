'use server'

import { getProfileByUserId } from "@/src/entities/athlete-profile/athlete-profile.repo"
import { getMealByDate } from "@/src/entities/meal/model/meal.repo"
import { getUserById } from "@/src/entities/user/user.repo"
import { getRecentWorkouts, getUpcomingWorkoutByUserId } from "@/src/entities/workout/model/workout.repo"
import { ClientDetails } from "@/src/entities/client/types/client.types"

export default async function getClientDetails (clientId: string): Promise<ClientDetails> {

    const today = new Date()

    const [user, profile, workout, recentWorkouts, meals] = await Promise.all([
        getUserById(clientId),
        getProfileByUserId(clientId),
        getUpcomingWorkoutByUserId(clientId, today),
        getRecentWorkouts(clientId, 5),
        getMealByDate(clientId, today)
    ])

    if (!user) {
        throw new Error("Client not found")
    }

    if (!profile) {
        throw new Error("Profile not found")
    }

    if (!recentWorkouts) {
        throw new Error("Recent workouts not found")
    }

    if (!meals) {
        throw new Error("Meals not found")
    }

    return {
        user: {
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            imageUrl: user.imageUrl,
        },
        profile,
        workout,
        recentWorkouts: recentWorkouts,
        meals: meals ?? [],
    }
}