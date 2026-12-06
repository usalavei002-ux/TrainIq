'use client'

import { CoachClient } from "@/src/entities/coach-clients/api/clients.repo.types"
import { createContext, SetStateAction, useContext, useState } from "react"

type ClientContextType = {
    selectedClientId: string | null, 
    setSelectedClientId: (id: string | null) => void
    selectedClient: CoachClient | null,
    setSelectedClient: React.Dispatch<SetStateAction<CoachClient | null>>
}
const ClientContext = createContext<ClientContextType | null>(null)

export default function ClientsProvider({
    children
}: {
    children: React.ReactNode
}) {

    const [selectedClientId, setSelectedClientId] = useState<string | null>(null)
    const [selectedClient, setSelectedClient] = useState<CoachClient | null>(null)

    return (
        <ClientContext.Provider
            value={{
                selectedClientId,
                setSelectedClientId,
                selectedClient,
                setSelectedClient,
            }}
        >
            {children}
        </ClientContext.Provider>
    )
}

export function useClients()  {
    const context = useContext(ClientContext)

    if (!context) throw new Error('error')

    return context
}