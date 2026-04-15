import { Training } from "./types"
import { WorkoutCard } from "./WorkoutCard"

export default function Workout({training}: {training: Training}) {

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center p-6">
            <div className="text-center">
                <h1 className="text-3xl font-semibold text-gray-800">Сегодня</h1>
                <p className="text-gray-500">13 апреля, понедельник</p>
        
                <div className="max-w-md mx-auto space-y-4 p-4">
                    <WorkoutCard 
                        training={training.squat}
                        exercise='Squat'   
                    />
        
                    <WorkoutCard 
                        training={training.bench}
                        exercise='Bench press'
                    />
        
                    <WorkoutCard 
                        training={training.deadlift}
                        exercise='Deadlift'
                    />
                </div>
            </div>
        </div>
    )
}