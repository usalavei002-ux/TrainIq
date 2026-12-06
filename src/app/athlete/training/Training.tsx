"use client"


import Workout from '@/src/features/calculate-workout/Workout';
import { Training } from '@/src/features/calculate-workout/types/index';
import { useState } from "react";
import WorkoutCalculater from '@/src/pages/calculate-workout/WorkoutCalculator';

export default function Home() {
    const [training, setTraining] = useState<Training | null>(null)

    return (
        training ? (
            <Workout
                training={training}
            />
        ) : <WorkoutCalculater 
                setTraining={setTraining}
                training={training}
            />
        
    );
}