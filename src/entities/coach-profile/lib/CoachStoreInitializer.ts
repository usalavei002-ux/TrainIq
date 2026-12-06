'use client'

import { useRef } from "react"
import type { CoachStats } from "../model/coach.store.types"
import { useCoachStatsStore } from "../model/coach.store"

export default function CoachStoreInitializer({stats}:{stats: CoachStats}) {
    const inizialized = useRef(false)

    if (!inizialized.current) {
        useCoachStatsStore.setState({stats})
    }

    return null
} 