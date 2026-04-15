"use client"


import Workout from '@/entities/train/Workout';
import { Training } from '@/entities/train/types';
import { useState } from "react";
import WorkoutCalculater from '@/entities/train/WorkoutCalculator';

export default function Home() {
    const [training, setTraining] = useState<Training | null>(null)

    return (
        training ? (
            <Workout
                training={training}
            />
        ) : <WorkoutCalculater 
                setTraining={setTraining}
            />
        
    );
}