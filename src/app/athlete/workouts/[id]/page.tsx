import { WorkoutPageProps } from "@/src/pages/workout-page/WorkoutPage.types";
import { getWorkoutById } from "@/src/entities/workout/model/workout.repo";
import { notFound } from "next/navigation";
import { WorkoutView } from "@/src/pages/workout-page/WorkoutView";

export default async function WorcoutPage({ params }: WorkoutPageProps) {
    const { id } = await params;

    const workout = await getWorkoutById(id)
  
    if (!workout) notFound()
  
    return <WorkoutView workout={workout} />
  }

