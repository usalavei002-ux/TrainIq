"use client";

import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { useState, useEffect, useMemo } from "react";
import { format } from "date-fns";

import { getWorkoutsForCalendar, getWorkoutByDate } from "@/src/entities/workout/model/workout.repo";

import PlaneWorkoutModal from "./modal/PlaneWorkoutModal";
import WorkoutInfoEmptyState from "./workout-empty-state/WorkoutInfoEmptyState";
import WorcoutInfo from "./workout-info/WorkoutInfo";

import { Calendar } from "@/src/pages/meal-page/week-peacker/WeekPeacker.constants";

import MyCalendarSkeleton from "./CalendarSkeleton";
import { DbWorkout, WorkoutForCalendar } from "@/src/entities/workout/types/db";
import PlaneAppointmentModal from "./modal/PlaneAppointmentModal";
import requestAppointmentAction from "@/src/features/request-appointment/action/requestAppointmentAction";
import { getAppointmentTimeByWorkoutId } from "@/src/entities/appointments/api/appointments.client.repo";

export type ModalTypes = 'self' | 'coach' | null

export default function MyCalendar({userId}: {userId: string}) {  

const [initialLoading, setInitialLoading] = useState<boolean>(true)

  const [date, setDate] = useState<Date | undefined>(new Date());
  const [workouts, setWorkouts] = useState<WorkoutForCalendar[]>([]);
  const [modal, setModal] = useState<ModalTypes>(null);
  const [selectedWorkout, setSelectedWorkout] = useState<DbWorkout | null>(null)
  console.log('selectedWorkout', selectedWorkout)

  const safeDate = date ?? new Date();
  const dateKey = format(safeDate, "yyyy-MM-dd");


  // ---------------------------
  // 1. загрузка всех тренировок
  // ---------------------------
  const fetchWorkouts = async () => {
    
    const data = await getWorkoutsForCalendar(userId);
    setWorkouts(data)
  };

  const fetchSelectedWorkout = async () => {
    const workout = await getWorkoutByDate({
        userId,
        date: dateKey,
    });

    setSelectedWorkout(workout);
};

  const refreshWorkoutData = async () => {
    await Promise.all([
      fetchWorkouts(),
      fetchSelectedWorkout(),
    ]);
  };

  useEffect(() => {
    const load = async () => {
      try {
        await fetchWorkouts();
      } finally {
        setInitialLoading(false);
      }
    };
  
    load();
  }, []);

  useEffect(() => {
    if (!date) {
      setSelectedWorkout(null);
      return;
    }
  
    fetchSelectedWorkout();
  }, [date, userId]);

  // ---------------------------
  // 2. Map для O(1) доступа
  // ---------------------------
  const workoutsMap = useMemo(() => {
    const map = new Map<string, WorkoutForCalendar>();

    for (const w of workouts) {
      map.set(w.date, w);
    }

    return map;
  }, [workouts]);

  const workoutFromDb = workoutsMap.get(dateKey) ?? null;

  // ---------------------------
  // 3. модификаторы календаря
  // ---------------------------
  const modifiers = useMemo(() => {
    const done: Date[] = [];
    const planned: Date[] = [];
    const requested: Date[] = [];

    for (const w of workouts) {
      const d = new Date(w.date);

      if (w.status === "done") done.push(d);
      else if (w.status === "planned") planned.push(d);
      else if(w.status === 'requested') requested.push(d)
    }

    return { done, planned, requested};
  }, [workouts])

  async function requestAppointmentHandler(date: Date | null, duration: string,) {

    const requestedWorkout = await requestAppointmentAction(date, duration)
    setWorkouts((prev) => [
      ...prev,
      requestedWorkout,
  ])
    setModal(null)
  }

  if (initialLoading) return <MyCalendarSkeleton />

  return (
    <div className="flex items-center justify-center min-h-screen page-bg">
      <div className="flex bg-white rounded-xl shadow-lg p-3 gap-3 w-[700px]">

        {/* CALENDAR */}
        <div className="h-full flex-1 border-r pr-4">
          <div className="border-b mb-4">
            <h2 className="text-lg font-semibold text-center">
              {Calendar.calendar}
            </h2>
          </div>

          <DayPicker
            mode="single"
            selected={date}
            onSelect={setDate}
            fixedWeeks
            weekStartsOn={1}
            modifiers={modifiers}
            modifiersClassNames={{
                done: "relative bg-green-100 text-green-700 rounded-full shadow-sm hover:shadow-md hover:scale-105 transition",
                planned: "relative bg-orange-100 text-orange-700 rounded-full shadow-sm hover:shadow-md hover:scale-105 transition",
                requested: "relative bg-blue-100 text-orange-700 rounded-full shadow-sm hover:shadow-md hover:scale-105 transition",
                missed: "relative bg-red-100 text-red-700 rounded-full shadow-sm hover:shadow-md hover:scale-105 transition",
              }}
          />
        </div>

        {/* INFO */}
        <div className="w-full flex-1">
          <h2 className="text-lg font-semibold mb-4">
            {format(safeDate, "d MMMM yyyy")}
          </h2>
          

          {selectedWorkout ? (
            <WorcoutInfo
              workout={selectedWorkout}
              setIsOpen={setModal}
            />
          ) : (
            <WorkoutInfoEmptyState setIsOpen={setModal} />
            //продумать логику отображения requestedWorkout после запроса тренеру
          )}
        </div>
      </div>

      {/* MODAL */}
      {modal === 'self' && (
        <PlaneWorkoutModal
          userId={userId}
          setIsOpen={setModal}
          date={safeDate}
          workout={selectedWorkout}
          setWorkoutFromDb={() => refreshWorkoutData()}
        //   onSaved={fetchWorkouts}
        />
      )}

      {modal === 'coach' && (
        <PlaneAppointmentModal modalSetter={setModal} today={date ?? new Date()} setToday={setDate} requestAppointmentCallback={requestAppointmentHandler}/>
      )}
    </div>
  );
}