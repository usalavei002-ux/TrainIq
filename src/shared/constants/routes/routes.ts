export const PROTECTED_ROUTES = {
    user: {
        profile: '/athlete/profile',
        calendar: '/athlete/calendar',
        workouts: '/athlete/workouts',
        calculate: '/athlete/calculate',
        eating: '/athlete/eating',
    },
    coach: {
        profile: '/coach/profile',
        calendar: '/coach/calendar',
        clients: '/coach/clients',
    }
} as const

