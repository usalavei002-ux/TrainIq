import { Training } from "./types/index"
import { TrainCard } from "./TrainCard"
import { useState } from "react"
import { format } from 'date-fns'

export default function Workout({training}: {training: Training}) {
    const [date] = useState<Date>(new Date())
    
    return (
        <div className="min-h-screen flex justify-center p-6">
            <div className="text-center justify-center align-center">
                <h1 className="text-3xl font-semibold text-gray-800">Today:</h1>
                <p className="text-gray-500">{format(date, 'dd MMMM, EEEE')}</p>
        
                <div className="max-w-md mx-auto space-y-4 p-4">
                    <div>
                    <TrainCard
                        training={training.squat}
                        exercise='Squat'
                    />
                    </div>

        
                    <TrainCard
                        training={training.bench}
                        exercise='Bench press'
                    />
        
                    <TrainCard 
                        training={training.deadlift}
                        exercise='Deadlift'
                    />
                </div>
            </div>
        </div>
    )
}