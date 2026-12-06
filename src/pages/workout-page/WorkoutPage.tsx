import { WorkoutPageProps } from "./WorkoutPage.types";
import { getWorkoutById } from "@/src/entities/workout/model/workout.repo";
import { WorkoutView } from "./WorkoutView";
import { notFound } from "next/navigation";

export default async function WorkoutPage({ params }: WorkoutPageProps) {
  const { id } = await params;

  const workout = await getWorkoutById(id);

  if (!workout) {
    notFound();
  }

  return <WorkoutView workout={workout} />;
}