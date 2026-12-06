'use client'

import { useEffect, useRef } from "react"

export interface UseInfiniteScroll{
    hasMore: boolean,
    isLoading: boolean,
    onLoad: () => Promise<void>,
    containerRef: React.RefObject<HTMLDivElement | null>,
    observerRef: React.RefObject<HTMLDivElement | null>,
}

export default function useInfiniteScroll({
    hasMore,
    isLoading,
    onLoad,
    containerRef,
    observerRef
}: UseInfiniteScroll) {

    const observerDataRef = useRef({
        hasMore,
        isLoading,
        onLoad,
    })

    useEffect(() => {
        observerDataRef.current = {
            hasMore,
            isLoading, 
            onLoad
        }
    }, [hasMore, isLoading, onLoad])

    const loadingRef = useRef(false)
    
    useEffect(() => {
        if (!containerRef.current || !observerRef.current) return

        const observer = new IntersectionObserver(
            async (entries) => {
                const [entry] = entries

                if (!entry.isIntersecting) return
                if (!observerDataRef.current.hasMore || observerDataRef.current.isLoading) return 
                if (loadingRef.current) return

                try {
                    loadingRef.current = true
                    await observerDataRef.current.onLoad()
                } finally {
                    loadingRef.current = false
                }
                
                
            },
            {
                root: containerRef.current,
                threshold: 0.1,
            }
        )

        observer.observe(observerRef.current)
        return () => observer.disconnect()
    }, [])
}

