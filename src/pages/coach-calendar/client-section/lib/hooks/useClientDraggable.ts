'use client'

import { useEffect } from "react"
import { Draggable } from "@fullcalendar/react/interaction"


export default function useClientDraggable(containerRef: React.RefObject<HTMLDivElement | null>, selectedClientId: string | undefined) {
    // FullCalendar Draggable
    useEffect(() => {
        if (!containerRef.current || !selectedClientId) return

        const drag = new Draggable(containerRef.current, {
            itemSelector: `[data-client-id="${selectedClientId}"]`,
        })

        return () => drag.destroy()
    }, [containerRef, selectedClientId])
}