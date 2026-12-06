import { supabaseClient } from "@/src/shared/lib/supabase/supabase-client"
import { DbWorkout, WorkoutForClientModal} from "../types"
import { CreatePlannedWorkoutProps, Filters, GetWorkoutByDateProps, StatusState } from "./workout.repo.types"
import { getPeriodRange } from "@/src/pages/workout-history/utils/period.service"
import { mapWorkout } from "./workout.mapper"
import { format } from "date-fns"

// export async function getWorkoutByDate({date, userId}: GetWorkoutByDateProps): Promise<DbWorkout| null> {
//     const { data, error } = await supabaseClient
//     .from('workouts')
//         .select(`
//             id,
//             status, 
//             title, 
//             coach_appointments (
//               start_at
//             ),
//             workout_exercises ( 
//                 id,
//                 name,
//                 order,
//                 sets (
//                     id,
//                     reps,
//                     weight,
//                     order
//                 )    
//             )
//         `)
//         .eq('date', date)
//         .eq('user_id', userId)
//         .order('order', {referencedTable: 'workout_exercises'})
//         .maybeSingle()

//     if (error) {
//         throw new Error(error.message)
//     }

//     if (!data) return null

//     const workout: DbWorkout = {
//         id: data.id,
//         date: data.coach_appointments.start_at,
//         status: data.status,
//         title: data.title,
//         exercises: data.workout_exercises
//     }

    

//     return workout
// }

export async function getWorkoutByDate({
  date,
  userId,
}: GetWorkoutByDateProps): Promise<DbWorkout | null> {
  const { data, error } = await supabaseClient
      .from("workouts")
      .select(`
          id,
          status,
          title,
          coach_appointments (
              start_at
          ),
          workout_exercises (
              id,
              name,
              order,
              sets (
                  id,
                  reps,
                  weight,
                  order
              )
          )
      `)
      .eq("date", date)
      .eq("user_id", userId)
      .order("order", { referencedTable: "workout_exercises" })
      .maybeSingle();

  if (error) {
      throw new Error(`Failed to get workout: ${error.message}`);
  }

  if (!data) return null;

  const appointment = Array.isArray(data.coach_appointments)
      ? data.coach_appointments[0]
      : data.coach_appointments;

      console.log("Workout data:", data);
console.log("Appointments:", data?.coach_appointments);

  return {
      id: data.id,
      date: appointment?.start_at,
      status: data.status,
      title: data.title,
      exercises: data.workout_exercises ?? [],
  };
}

export async function getWorkoutsForCalendar(userId: string) {
    const { data, error } = await supabaseClient
    .from('workouts')
    .select(`
        id,
        date,
        status
    `)
    .eq('user_id', userId)

    if (error) throw error

    return data
}

export async function getWorkouts({userId, status, exerciseName, period}: Filters) {
  const { from, to } = getPeriodRange(period);
  const payload = {
    p_user_id: userId,
    p_from: from ?? null,
    p_to: to ?? null,
    p_status: status || null,
    p_exercise_name: exerciseName?.trim() || null,
  };
    
  const { data, error } = await supabaseClient.rpc(
    "get_workouts",
    payload
  );
      
      if (error) throw error;

      return data.map(mapWorkout);
}



export async function planeRequestedWorkout(athleteId: string, date: Date, status: StatusState, title: string): Promise<string> {
  console.log('🔥 planeRequestedWorkout CALLED')
  const { data, error } = await supabaseClient
    .from('workouts')
    .insert({
      user_id: athleteId,
      date,
      status,
      title,
    })
    .select('id')
    .single()

    console.log('Supabase data:', data)
console.log('Supabase error:', error)

  if (error) {
    throw new Error(error.message)
  }


    return data.id
}

export async function createPlannedWorkout({userId, date, status, title}: CreatePlannedWorkoutProps ) {
    const { data, error } = await supabaseClient
        .from('workouts')
        .insert({
            user_id: userId,
            date,
            status,
            title,
        })
        .select('id')
        .single()

    if (error) {
        throw new Error(error.message)
        }

    return data.id
} 


export async function createWorkout(trainData: DbWorkout, userId: string): Promise<void> {

  const payload = {
    p_id: crypto.randomUUID(),
    p_user_id: userId,
    p_date: trainData.date,
    p_title: trainData.title,
    p_status: trainData.status,
    p_exercises: trainData.exercises.map(ex => ({
        id: ex.id,
        name: ex.name,
        order: ex.order,
        sets: ex.sets.map(set => ({
            id: crypto.randomUUID(),
            reps: set.reps,
            weight: set.weight,
            order: set.order
        }))
    }))
  }

  const { error } = await supabaseClient.rpc('create_workout', payload)

  if (error) {
    throw new Error(error.message)
  }
}

export async function updateWorkout(trainData: DbWorkout): Promise<void> {
  const payload = {
    p_id: trainData.id, 
    p_date: trainData.date,
    p_title: trainData.title,
    p_status: trainData.status,
    p_exercises: trainData.exercises.map(ex => ({
      id: ex.id,
      name: ex.name,
      order: ex.order,
      sets: ex.sets.map(set => ({
        id: crypto.randomUUID(),
        reps: set.reps,
        weight: set.weight,
        order: set.order,
      })),
    })),
  }

  const { error } = await supabaseClient.rpc(
    'update_workout',
    payload
  )

  if (error) {
    console.error(error)
    throw new Error(error.message)
  }
}

export async function getWorkoutById(id: string): Promise<DbWorkout| null> {
  const { data, error } = await supabaseClient
  .from('workouts')
      .select(`
          id,
          date,
          status, 
          title, 
          workout_exercises ( 
              id,
              name,
              order,
              sets (
                  id,
                  reps,
                  weight,
                  order
              )    
          )
      `)
      .eq('id', id)
      .order('order', {referencedTable: 'workout_exercises'})
      .maybeSingle()

  if (error) {
      throw new Error(error.message)
  }

  if (!data) return null

  const workout: DbWorkout = {
      id: data.id,
      date: data.date,
      status: data.status,
      title: data.title,
      exercises: data.workout_exercises
  }

  return workout
}

export async function getUpcomingWorkoutByUserId(
  userId: string,
  date: Date,
): Promise<DbWorkout | null> {

  const { data, error } = await supabaseClient
      .from("workouts")
      .select(`
          id,
          date,
          status,
          title,
          workout_exercises (
              id,
              name,
              order,
              sets (
                  id,
                  reps,
                  weight,
                  order
              )
          )
      `)
      .eq("user_id", userId)
      .eq("status", "planned")
      .gte("date", format(date, 'yyyy-MM-dd'))
      .order("date", { ascending: true })
      .order("order", {
          referencedTable: "workout_exercises",
          ascending: true,
      })
      .limit(1)
      .maybeSingle()

  if (error) {
      throw new Error(error.message)
  }

  if (!data) return null

  return {
      id: data.id,
      date: data.date,
      status: data.status,
      title: data.title,
      exercises: data.workout_exercises,
  }
}

export async function getRecentWorkouts(
    id: string,
    limit: number,
): Promise<WorkoutForClientModal[]> {
    const today = format(new Date(), "yyyy-MM-dd")
    const { data, error } = await supabaseClient
        .from('workouts')
        .select(`
          id, 
          date, 
          status, 
          title,
          workout_exercises (
            id,
            name
          )`
        )
        .eq('user_id', id)
        .lt("date", today)
        .order("date", { ascending: false })
        .limit(limit)

    if (error) {
        throw new Error(error.message)
    }
    
    return data.map(workout => ({
      ...workout,
      exercises: workout.workout_exercises,
  }))
}
