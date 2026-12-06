export const BODY_TYPES = [
    "slim",
    "athletic",
    "muscular",
    "solid",
    '',
  ] as const

export type BodyType = (typeof BODY_TYPES)[number]

export const GOAL = [
    'fatLoss',
    'muscleGain',
    'recomposition',
    'maintenance',
    '',
] as const

export type Goal = (typeof GOAL)[number]

export type AthleteProfile = {
    createdAt: string,
    height: number,
    weight: number,
    goal: Goal,
    activityLevel: string,
    bodyType: BodyType,
    experience: string,
    bio?: string,
    birthDay: Date,
    bodyFat: number,
    dominantHand: string,
    focus: string,
    gender: string,
    workoutFrequency: string,
    phone: string,
}

export type AthleteProfileFromDb = {
  created_at: string,
  activity_level: string,
  body_type: string,
  birth_day: string,
  body_fat: number,
  dominant_hand: string,
  primary_focus: string,
  workout_frequency: string,
  phone_number: string,
} & Pick<AthleteProfile, 'height' | 'weight' | 'experience' | 'goal' | 'gender' | 'bio'>

export type UpdateAthleteProfilePayload = {
    p_user_id: string,
    p_activity_level: string
    p_body_type: BodyType
    p_birth_day: string,
    p_body_fat: number
    p_dominant_hand: string
    p_workout_frequency: string
    p_first_name: string,
    p_last_name: string,
    p_primary_focus: string,
    p_gender: string,
    p_experience: string,
    p_bio?: string,
    p_height: number,
    p_weight: number,
    p_goal: Goal,
    p_phone_number: string,
  }
