'use client'

import { useRef } from "react"

export function useDebouncedCallback(
    callback: (value: string) => void,
    delay: number,
) {
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    return (value: string) => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
        }

        timeoutRef.current = setTimeout(() => {
            callback(value)
        }, delay)
    }
}