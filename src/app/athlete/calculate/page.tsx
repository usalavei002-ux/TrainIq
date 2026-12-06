"use client"

import { Training } from '@/src/features/calculate-workout/types/index';
import { useState } from "react";
import Workout from '@/src/features/calculate-workout/Workout';
import WorkoutCalculater from '@/src/pages/calculate-workout/WorkoutCalculator';

export default function CalculatePage() {
    const [training, setTraining] = useState<Training | null>(null)

    return (
        <div className='page-bg h-screen'>
            <div className='flex items-center justify-center h-full'>
                {training ? (
                    <Workout
                        training={training}
                    />
                ) : <WorkoutCalculater 
                        setTraining={setTraining}
                    />}
            </div>

        </div>
    );
}