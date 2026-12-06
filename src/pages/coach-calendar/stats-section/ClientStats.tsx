'use client'

import { useClients } from "../model/ClientProvider"
import { useEffect, useState } from "react"
import type { ClientDetails } from "@/src/entities/client/types/client.types"
import getClientDetails from "../../coach-profile/client-section/client-modal/action/getClientDetails"
import RecentWorkouts from "../../coach-profile/client-section/client-modal/ui/RecentWorkouts"
import DailyMealSummary from "@/src/shared/UI/macro-breakdown/DailyMealSummary"
 import MacroDonut from "@/src/shared/UI/macro-breakdown/MacroDonut"
 import UpcomingWorkout from "../../coach-profile/client-section/client-modal/ui/UpcomingWorkout"

export default function ClientsStats() {
    const {selectedClientId} = useClients()

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [client, setClient] = useState<ClientDetails | null>(null)

    useEffect(() => {
        async function loadClient() {
            if (!selectedClientId) {
                setClient(null)
                return
            }
    
            setIsLoading(true)
    
            try {
                const data = await getClientDetails(selectedClientId)
                setClient(data)
            } finally {
                setIsLoading(false)
            }
        }
    
        loadClient()
    }, [selectedClientId])
   
    if (isLoading) {
        return <div>Loading...</div>
    }

    if (!client) {
        return <div>Select client</div>
    }
    
    return (
        <div className="grid grid-cold-4">
            {/* <RecentWorkouts recentWorkouts={client.recentWorkouts}/> */}
            <UpcomingWorkout workout={client.workout} />
            {/* <DailyMealSummary /> */}

        </div>
    )
}