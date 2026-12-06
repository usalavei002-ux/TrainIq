import { ClockIcon, X } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import getAvailableSlots from "../../request-appointment/action/getAvailableSlots"
import getAvailableWorkoutStart from "../../request-appointment/lib/getAvailableWorkoutStart"
import { CoachClientSlot } from "@/src/entities/coach-clients/types"
import { ModalType } from "@/src/pages/coach-calendar/CoachCalendarPage"
import { WeekPeacker } from "@/src/pages/meal-page"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Button } from "@/components/ui/button"
import { RescheduledAppointmentActionProps } from "../../reschedule-appointment/action/rescheduleAppointmentAction"
import AppointmentSlotPicker from "@/src/entities/appointments-requests/ui/AppointmentSlotPicker"
import type { Request } from "@/src/entities/appointments-requests/types/appointments-request,repo-types"

export type RescheduleAppointmentModalProps = {
    onCloseModal: React.Dispatch<React.SetStateAction<ModalType>>,
    req: Request | null,
    confirmEditHandler: (date: Date, duration: number, athleteId: string, requestId: string) => Promise<void>,
}



export default function RescheduleAppoinmentModal({onCloseModal, req, confirmEditHandler}: RescheduleAppointmentModalProps) {
    if (!req) return null

    const [newDate, setNewDate] = useState<Date>(req.date)
    const [selectedSlot, setSelectedSlot] = useState<number>( req.date.getHours() * 60 + req.date.getMinutes())
    const [durationValue, setDurationValue] = useState<number>(req.duration)
    const today = new Date()

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            onClick={() => onCloseModal(ModalType.None)}
        >
            <div 
                className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
                onClick={(e) => e.stopPropagation()} 
            >

                <AppointmentSlotPicker duration={durationValue} setSelectedSlot={setSelectedSlot} newDate={newDate} setNewDate={setNewDate} today={today} selectedSlot={selectedSlot}/>

                <Button
                    variant='outline'
                    onClick={() => confirmEditHandler(newDate, durationValue, req.athleteId, req.id)}
                >
                    Confirm
                </Button>

                <button
                    type="button"
                    onClick={() => onCloseModal(ModalType.None)}
                    aria-label="Close modal"
                    className="absolute -right-7 -top-7 flex size-8 items-center justify-center rounded-lg text-white transition hover:bg-white/20 cursor-pointer"
                >
                    <X className="size-5" />
                </button>
            </div>
        </div>
    )
}

