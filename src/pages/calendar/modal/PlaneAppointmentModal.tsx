'use client'

import getAvailableSlots from "@/src/features/request-appointment/action/getAvailableSlots"
import { WeekPeacker } from "../../meal-page"
import { ModalTypes } from "../Calendar"
import { useEffect, useMemo, useState } from "react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { ClockIcon } from "lucide-react"
import getAvailableWorkoutStart from "@/src/features/request-appointment/lib/getAvailableWorkoutStart"
import { CoachClientSlot } from "@/src/entities/coach-clients/types"
import { Button } from "@/components/ui/button"
import AppointmentSlotPicker from "@/src/entities/appointments-requests/ui/AppointmentSlotPicker"


export type PlaneAppointmentModalProps = {
    modalSetter: React.Dispatch<React.SetStateAction<ModalTypes>>,
    today: Date,
    setToday: React.Dispatch<React.SetStateAction<Date | undefined>>
    requestAppointmentCallback: (date: Date | null, duration: string) => void,
}

export default function PlaneAppointmentModal({modalSetter, today, setToday, requestAppointmentCallback}: PlaneAppointmentModalProps) {

    const [busySlots, setBusySlots] = useState<CoachClientSlot[]>([])
    const [selectedDate, setSelectedDate] = useState<Date>(today)
    const [duration, setDuration] = useState<string>('60')

    const [selectedSlot, setSelectedSlot] = useState<number>(today.getHours() * 60 + today.getMinutes())
    const slotDate = new Date(selectedDate)

    slotDate.setHours(
        Math.floor(selectedSlot / 60),
        selectedSlot % 60,
        0,
        0
    )

    useEffect(() => {
        async function load() {
    
            const slots = await getAvailableSlots(selectedDate, Number(duration))
    
            setBusySlots(slots)
        }
    
        load()
    }, [selectedDate])

    const availableSlots = useMemo(() => {
        return getAvailableWorkoutStart({
            busySlots,
            date: selectedDate,
            duration: Number(duration),
        })
    }, [busySlots, selectedDate, duration])
    

    const groupedSlots = availableSlots.reduce<Record<number, Date[]>>(
        (groups, slot) => {
            const hour = slot.getHours()
    
            if (!groups[hour]) {
                groups[hour] = []
            }
    
            groups[hour].push(slot)
    
            return groups
        },
        {}
    )

    return (
        <div 
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center"
            onClick={() => modalSetter(null)}
        >
            <div 
                className="bg-white w-[900px] max-h-[90vh] rounded-xl shadow-lg overflow-y-auto"
                onClick={(e) => e.stopPropagation()}  
            >

                <AppointmentSlotPicker duration={Number(duration)} today={today} newDate={selectedDate} setNewDate={setSelectedDate} selectedSlot={selectedSlot} setSelectedSlot={setSelectedSlot}/>
                

                <InputGroup>
                    <InputGroupInput
                        id="duration"
                        type="number"
                        placeholder="Workout's duration"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                    />
                    <InputGroupAddon>
                        <ClockIcon />
                    </InputGroupAddon>
                </InputGroup>


                <div>
                    <Button
                        variant='ghost'
                        onClick={() => modalSetter(null)}
                    >
                        Cancel
                    </Button>

                    <Button
                        onClick={() => requestAppointmentCallback(slotDate, duration)}
                    >
                        Save
                    </Button>
                </div>

            </div>

            <button
                onClick={() => modalSetter(null)}
                className="
                    h-8 w-8
                    flex items-center justify-center
                    rounded-md
                    text-gray-400
                    hover:bg-gray-100
                    hover:text-black
                    transition-colors
                "
            >
                ✕
            </button>

        </div>
    )
}