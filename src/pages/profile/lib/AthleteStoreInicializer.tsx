'use client'

import { useRef } from "react";
import type { ProfileInizializerProps } from "./ProfileInizializer.types";
import { usePhotoStore } from "@/src/entities/photos/model/store/photo.store";
// import { useWorkoutStore } from "@/src/entities/workout/model/workout.store";
// import { useAchievementStore } from "@/src/entities/achievement/model/achievement.store";



export default function AthleteStoreInitializer({
    photos,
    // workouts,
    // achievements,
}: ProfileInizializerProps) {

    const initialized = useRef(false);

    if (!initialized.current) {

        usePhotoStore.setState({
            photos,
        });

        // useWorkoutStore.setState({
        //     workouts,
        // });

        // useAchievementStore.setState({
        //     achievements,
        // });

        initialized.current = true;
    }


    return null;
}