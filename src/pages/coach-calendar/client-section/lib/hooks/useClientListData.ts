'use client'

import getClientsAction from "@/src/entities/coach-clients/action/getClientsAction"
import type { ClientQueryResult, CoachClient } from "@/src/entities/coach-clients/api/clients.repo.types"
import { useEffect, useRef, useState } from "react"

export default function useClientListData(initialResult: ClientQueryResult) {
    const [search, setSearch] = useState('')
    const [debouncedSearch, setDebouncedSearch] = useState('')
    const [clientList, setClientList] = useState<CoachClient[]>(
        initialResult.clients
    )
    const previousSearchRef = useRef('')
    const loadingRef = useRef(false)
    const [totalCount, setTotalCount] = useState(initialResult.count)
    const [page, setPage] = useState(1)
    const [isLoading, setIsLoading] = useState(false)
    const hasMore = clientList.length < totalCount
    const requestIdRef = useRef(0)

        // Debounce search
        useEffect(() => {
            const timeout = setTimeout(() => {
                setDebouncedSearch(search.trim())
            }, 500)
    
            return () => clearTimeout(timeout)
        }, [search])

            // Fetch first page when search changes
    useEffect(() => {
        if (previousSearchRef.current === debouncedSearch) return

        previousSearchRef.current = debouncedSearch

        const requestId = ++requestIdRef.current

        const fetchClients = async () => {
            loadingRef.current = true
            setIsLoading(true)

            // Reset previous search results
            setClientList([])
            setTotalCount(0)
            setPage(1)

            try {
                const result = await getClientsAction(
                    debouncedSearch,
                    1
                )

                if (requestId !== requestIdRef.current) return

                setClientList(result.clients)
                setTotalCount(result.count)
            } catch (error) {
                console.error('Failed to fetch clients:', error)
            } finally {
                if (requestId === requestIdRef.current) {
                    loadingRef.current = false
                    setIsLoading(false)
                }
            }
        }

        fetchClients()
    }, [debouncedSearch])

        // Infinite scroll
        async function loadMore() {
            if (search.trim() !== debouncedSearch) return
            if (loadingRef.current) return
            if (!hasMore) return

            const nextPage = page + 1
            const requestId = ++requestIdRef.current

            try {
                loadingRef.current = true
                setIsLoading(true)
                const result = await getClientsAction(debouncedSearch, nextPage)
    
                if (requestId !== requestIdRef.current) return
    
                setClientList((prev) => [
                    ...prev,
                    ...result.clients,
                ])
                setPage(nextPage)
                setTotalCount(result.count)
            } catch (e){
                //обработка ошибки
                console.log(e)
            }finally {
                if (requestId === requestIdRef.current) {
                    loadingRef.current = false
                    setIsLoading(false)
                }
            }
        }

        return {
            hasMore,
            isLoading,
            loadMore,
            totalCount,
            setSearch,
            clientList,
            search,
        }
}