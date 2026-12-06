'use client'

import { useState, useRef } from "react"
import { getClientsPage } from "../action/getClientsPage"
import type { CoachClient } from "@/src/entities/coach-clients/api/clients.repo.types"
import useClientSearch from "./useClientSearch"

type UseClientPaginationParams = {
    clients: CoachClient[],
    count: number, 
    coachId: string,
}

export default function useClientsPagination ({
    clients,
    count,
    coachId,
}: UseClientPaginationParams) {
    const PAGE_SIZE = 6

    const [page, setPage] = useState(1)
    const [currentClients, setCurrentClients] = useState<CoachClient[]>(clients)
    const [clientCount, setClientCount] = useState<number>(count)
    const totalPages = Math.ceil(clientCount / PAGE_SIZE)
    const requestId = useRef(0)
    
    const [currentSearch, setCurrentSearch] = useState<string>('')

    const searchHandler = async (value: string) => {

        setCurrentSearch(value)

        const id = ++requestId.current

        const result = await getClientsPage({
            search: value,
            coachId,
            page: 1,
        })

        if (id !== requestId.current) return 
    
        setCurrentClients(result.clients)
        setClientCount(result.count)
        setPage(1)
    }

    const {search, handleSearch} = useClientSearch({onSearch: searchHandler})



    const handleNext = async () => { 
       
        const nextPage = page + 1
        const result = await getClientsPage({
            coachId, 
            page: nextPage,
            search: currentSearch,
        })

        setCurrentClients(result.clients)
        setPage(nextPage)

    }

    const handlePrev = async () => {
        const prevPage = page - 1
        const result = await getClientsPage({
            coachId, 
            page: prevPage,
            search: currentSearch,
        })

        setCurrentClients(result.clients)
        setPage(prevPage)
    }

    return {
        search, 
        handleSearch,

        clientCount,
        currentClients,
        page,
        handleNext,
        handlePrev,
        totalPages,
    }
}