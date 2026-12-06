'use server'

import z from "zod"
import { editProfileScheme } from "../EditProfileForm.scheme"
import { updateAthleteProfile } from "@/src/entities/athlete-profile/athlete-profile.repo"
import { auth } from "@/src/auth"
import type { UpdateAthleteProfilePayload } from "@/src/entities/athlete-profile/athlete-profile.types" 
import { redirect } from "next/navigation"

export default async function updateAthleteProfileAction(data: z.infer<typeof editProfileScheme>) {

    console.log('action', data)

    const session = await auth()
    if ( !session) return null

    const payload: UpdateAthleteProfilePayload = {
        p_user_id: session.user.id,
        p_first_name: data.firstName,
        p_last_name: data.lastName,
        p_phone_number: data.phone,
        p_gender: data.gender,
        p_birth_day: data.birthDay,
        p_height: Number(data.height),
        p_weight: Number(data.weight),
        p_body_fat: Number(data.bodyFat),
        p_body_type: data.bodyType,
        p_dominant_hand: data.dominantHand,
        p_experience: data.experience,
        p_activity_level: data.activity,
        p_workout_frequency: data.trainings,
        p_goal: data.goal,
        p_primary_focus: data.focus,
        p_bio: data.bio ?? ""
    }

    console.log('payload', payload)

    await updateAthleteProfile(payload)

    redirect('/athlete')

}
