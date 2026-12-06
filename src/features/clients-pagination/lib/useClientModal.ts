"use client"

import { useState } from "react"

import type { ClientDetails } from "@/src/entities/client/types/client.types"
import getClientDetails from "@/src/pages/coach-profile/client-section/client-modal/action/getClientDetails"

export default function useClientModal() {
    const [client, setClient] = useState<ClientDetails | null>(null)
    const [isOpen, setIsOpen] = useState<boolean>(false)

    const onOpen = async (clientId: string) => {
        try {
            setIsOpen(true)
            setClient(null)

            const data = await getClientDetails(clientId)

            setClient(data)
        } catch (error) {
            console.error(error)
        } 
    }

    const onClose = () => {
        setClient(null)
        setIsOpen(false)
    }

    return {
        onOpen,
        onClose,
        client,
        isOpen,
    }
}