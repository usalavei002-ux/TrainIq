'use client'

import { useClients } from "@/src/pages/coach-calendar/model/ClientProvider"
import { useState, useEffect, SetStateAction } from "react"
import type { ClientDetails } from "@/src/entities/client/types/client.types"
import getClientDetails from "@/src/pages/coach-profile/client-section/client-modal/action/getClientDetails"
import { format } from 'date-fns'
import Loader from "@/src/shared/UI/Loader"
import { Button } from "@/components/ui/button"
import { Request } from "@/src/entities/appointments-requests/types/appointments-request,repo-types"
import { ModalType, SelectedRange } from "@/src/pages/coach-calendar/CoachCalendarPage"
import { CalendarDays } from "lucide-react"
import { Appointment } from "@/src/entities/appointments/types/types"
import { FreeSlot } from "@/src/features/manual-revervation-slots/buildFreeSlots"
import CoachAppointmentsRequestsEmptyState from "./CoachAppointmentsRequestsEmptyState"

export type ClientOverviewProps = {
    handleReserv: () => void,
    handleUnreserv: () => void,
    requests: Request[],
    aproveRequest: (request: Request) => void,
    declineAppoinmetn: (requestId: string) => void,
    rescheduleAppoiment: ( type: ModalType, request: Request) => void
    selectedRange: SelectedRange,
    hasReservedOverlap: boolean,
    selectedDate: Date,
    dayAppointments: Appointment[]
    freeSlots: FreeSlot[]
}



export default function ClientOverview({handleReserv, handleUnreserv, requests, aproveRequest, declineAppoinmetn, rescheduleAppoiment, selectedRange, hasReservedOverlap, selectedDate, dayAppointments, freeSlots}: ClientOverviewProps) {
    const {selectedClientId} = useClients()

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [client, setClient] = useState<ClientDetails | null>(null)

    const workoingHours = '06:00 - 23:00'
    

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
        return <div><Loader /></div>
    }

    const now = new Date();

    const nextAppointment = dayAppointments.find(
        (appointment) => new Date(appointment.start) > now
    );

    

    return (
        <div className="h-full w-full flex gap-6">
            <div className="flex flex-col flex-1 gap-2 bg-white rounded-xl p-4">  
                <div className="flex flex-row gap-4">
                    <div className="flex flex-2 gap-4 items-center">
                        <CalendarDays />
                        <div className="flex flex-col">
                            {format(selectedDate, "EEEE, d MMMM yyyy")}
                            <span>Your shedule at a glance</span>
                        </div>

                    </div>
                        
                    <div className="flex flex-1 items-center justify-around">
                        <Button
                            onClick={() => handleReserv()}
                            disabled={!selectedRange || hasReservedOverlap}
                        >
                            Make reserv
                        </Button>

                        <Button
                            onClick={() => handleUnreserv()}
                            disabled={!selectedRange || !hasReservedOverlap}
                        >
                            Make unreserv
                        </Button>   
                    </div>
                </div>

                <div className="grid flex-1 min-h-0 grid-cols-2 grid-rows-2 gap-4">
                    <div className="rounded-xl border p-4">
                        <span>Appointments today: {dayAppointments.length}</span>
                    </div>

                    <div className="rounded-xl border p-4">
                        {nextAppointment ? (
                            <span>Next Appoinment: {format(new Date(nextAppointment.start), "HH:mm")}</span>
                            
                        ) : (
                            <span>No appointments yet...</span>
                        )}
                    </div>

                    <div className="rounded-xl border p-4">
                        <span>Working hours: {workoingHours}</span>
                    </div>

                    <div className="rounded-xl border p-4">
                        <span>Free slots today: </span>
                        <div className="flex flex-col gap-1">
                            {freeSlots.map( slot => (
                                
                                    <span key={String(slot.start)}>{format(slot.start, "HH:mm")} - {format(slot.end, "HH:mm")}</span>
                                
                            )) }
                        </div>
                        

                    </div>
                </div>
            </div>
            
            <div className="flex flex-1 flex-col gap-3 bg-white rounded-xl p-4 overflow-y-auto">
                {requests.length === 0 ? (
                    <CoachAppointmentsRequestsEmptyState />
                ) : (
                    requests.map((req) => (
                        <div
                            key={req.id}
                            className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 transition hover:border-gray-300 hover:shadow-sm"
                        >
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-600">
                                </div>

                                <div>
                                    <div className="font-semibold text-gray-900">
                                        {req.athleteFirstname} {req.athleteLastname}
                                    </div>

                                    <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                                        <span>
                                            {format(req.date, "d MMMM, HH:mm")}
                                        </span>

                                        <span className="text-gray-300">•</span>

                                        <span>{req.duration} min</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-white"
                                    onClick={() => declineAppoinmetn(req.id)}
                                >
                                    Decline
                                </button>

                                <button
                                    className="rounded-lg bg-black px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
                                    onClick={() => aproveRequest(req)}
                                >
                                    Confirm
                                </button>

                                <button
                                    className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-white"
                                    onClick={() =>
                                        rescheduleAppoiment(
                                            ModalType.ResheduleAppoinment,
                                            req
                                        )
                                    }
                                >
                                    Edit
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}