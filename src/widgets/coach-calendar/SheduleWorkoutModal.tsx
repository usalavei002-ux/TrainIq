import { Button } from "@/components/ui/button"
import { CoachClient } from "@/src/entities/coach-clients/api/clients.repo.types"
import { format } from "date-fns"
import { ClockIcon, X } from "lucide-react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { useState } from "react"

export type OnCreateAppointmentProps = {
    date: Date, 
    athleteId: string,
    duration: string,
}

export type SheduleWorkoutModalProps = {
    date: Date
    client: CoachClient
    onCloseModal: () => void
    onCreateAppointment: ({date, athleteId}: OnCreateAppointmentProps) => Promise<void>
}

export default function SheduleWorkoutModal({
    date,
    client,
    onCloseModal,
    onCreateAppointment,
}: SheduleWorkoutModalProps) {

    const [duration, setDuration] = useState<string>('60')

    async function handleConfirm() {
        await onCreateAppointment({
            athleteId: client.id,
            date,
            duration,
        })
    
        onCloseModal()
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
                
                <button
                    type="button"
                    onClick={() => onCloseModal()}
                    aria-label="Close modal"
                    className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 cursor-pointer"
                >
                    <X className="size-5" />
                </button>

                <h2 className="text-lg font-semibold text-gray-900">
                    Schedule workout
                </h2>

                <div className="flex flex-col pt-5">
                    <span>Are you sure you want to schedule this workout?</span>
                    <div className="flex flex-row gap-2">
                        <span className="font-bold">Day:</span> {format(date, "dd MMMM")}
                    </div>
                    <div className="flex flex-row gap-2">
                        <span className="font-bold">Time:</span> {date.getHours()}:{date.getMinutes().toString().padStart(2, '0')}
                    </div>
                    <div className="flex flex-row gap-2">
                        <span className="font-bold">Duration:</span>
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
                    </div>
                </div>

                <div className="flex items-center w-full justify-center pt-3">
                    <Button 
                        onClick={handleConfirm}
                        variant={'outline'} 
                        className='bg-blue-600 text-white text-sm px-4 py-2 rounded-md hover:bg-blue-700 cursor-pointer'>
                        Confirm
                    </Button>
                </div>


                
            </div>
        </div>
    )
}
