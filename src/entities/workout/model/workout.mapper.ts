import { DbWorkout, DbWorkoutRow } from "../types";

export function mapWorkout(row: DbWorkoutRow): DbWorkout {
    return {
      id: row.id,
      date: new Date(row.date),
      title: row.title,
      status: row.status,
      exercises: row.workout_exercises.map(ex => ({
        id: ex.id,
        name: ex.name,
        order: ex.order,
        sets: ex.sets,
      })),
    };
  }