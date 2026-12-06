import { create } from "zustand";
import { CoachStatsStore, CoachStats } from "./coach.store.types";

export const useCoachStatsStore = create<CoachStatsStore>((set) => ({
    stats: {
        clients: 0,
        workouts: 0,
        achievements: 0,
    },

    increment: (key, amount = 1) =>
        set((state) => ({
            stats: {
                ...state.stats,
                [key]: state.stats[key] + amount,
            },
        })),

    decrement: (key, amount = 1) =>
        set((state) => ({
            stats: {
                ...state.stats,
                [key]: state.stats[key] - amount,
            },
        })),
}))