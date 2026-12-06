'use client'

import useClientModal from "../../clients-pagination/lib/useClientModal";
import { createContext, useContext } from "react";

export const ClientModalContext = createContext<ReturnType<typeof useClientModal> | null>(null)

export function ClientModalProvider ({
    children
} : {
    children: React.ReactNode
}) {
    const modal = useClientModal()

    return (
        <ClientModalContext.Provider value={modal}>
            {children}
        </ClientModalContext.Provider>
    )
}

export function useClientModalContext() {
    const context = useContext(ClientModalContext)

    if (!context) {
        throw new Error (
            'Error'
        )
    }
    return context
}