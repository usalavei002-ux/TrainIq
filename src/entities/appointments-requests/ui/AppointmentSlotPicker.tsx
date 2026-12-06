'use client'

import getAvailableWorkoutStart from "@/src/features/request-appointment/lib/getAvailableWorkoutStart"
import { WeekPeacker } from "@/src/pages/meal-page"
import { useEffect, useMemo, useState } from "react"
import { CoachClientSlot } from "../../coach-clients/types"
import getAvailableSlots from "@/src/features/request-appointment/action/getAvailableSlots"

export type AppointmentSlotPickerProps = {
    duration: number,
    setSelectedSlot: React.Dispatch<React.SetStateAction<number>>,
    setNewDate: React.Dispatch<React.SetStateAction<Date>>,
    newDate: Date,
    selectedSlot: number,
    today: Date,
}

export default function AppointmentSlotPicker({duration, setSelectedSlot, newDate, today, selectedSlot, setNewDate}: AppointmentSlotPickerProps) {

    
    const [selectedDate, setSelectedDate] = useState(newDate)
    const [busySlots, setBusySlots] = useState<CoachClientSlot[]>([])

    useEffect(() => {
        async function load() {
    
            const slots = await getAvailableSlots(selectedDate, duration)
    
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
        <div>
            <div className="flex flex-col w-full justify-between px-6 py-4 border-b">
                <WeekPeacker
                    currentWeekDate={newDate}
                    setCurrentWeekDate={setNewDate}
                    selectedDate={selectedDate}
                    setSelectedDate={setSelectedDate}
                    today={today}
                />
            </div>

            <div className="bg-white rounded-xl shadow-lg p-3">
                {Object.entries(groupedSlots).map(([hour, slots]) => (
                    <div key={hour} className="flex items-center gap-4 py-2">
                        <div className="w-10 font-medium">
                            {hour}:
                        </div>

                        <div className="flex gap-2">
                            {slots.map((slot) => (
                                <button
                                    key={slot.toISOString()}
                                    onClick={() =>
                                        setSelectedSlot(slot.getHours() * 60 + slot.getMinutes())
                                    }
                                    className={`
                                        rounded-md border px-3 py-2
                                        ${selectedSlot === slot.getHours() * 60 + slot.getMinutes()
                                            ? 'bg-black text-white'
                                            : 'hover:bg-gray-100'
                                        }
                                    `}
                                >
                                    {slot.toLocaleTimeString([], {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                    })}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}