export type CoachStats = {
    clients: number,
    workouts: number,
    achievements: number,
}

export type CoachStatsStore = {
    stats: CoachStats

    increment: (key: keyof CoachStats, amount?: number) => void
    decrement: (key: keyof CoachStats, amount?: number) => void
}