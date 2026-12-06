"use client"

import WorkoutsList from "./workouts-list/WorkoutsList"
import { useState, useEffect } from "react"
import { PeriodState } from "./utils/getRange.types"
import { getWorkouts } from "@/src/entities/workout/model/workout.repo"
import { DbWorkout } from '@/src/entities/workout/types'
import WorkoutsEmptyState from "./workouts-empty-state/WorkoutsEmptyState"
import WorkoutsPageSkeleton from "./workouts-list/ui/WorkoutsSkeleton"
import { WORKOUT_HISTORY } from "./WorkoutsHistory.constants"
import { StatusState } from "@/src/entities/workout/model"
import Loader from "@/src/shared/UI/Loader"
import { InputField } from "./ui/SearchExerciseInput"


export default function WorkoutsHistoryPage({userId}: {userId: string}) {

    const [period, setPeriod] = useState<PeriodState>('thisWeek')
    const [workouts, setWorkouts] = useState<DbWorkout[]>([])
    const [initialLoading, setInitialLoading] = useState<boolean>(true)
    const [showLoader, setShowLoader] = useState<boolean>(false)
    const [status, setStatus] = useState<'done' | 'planned' | ''>('')
    const [search, setSearch] = useState<string>('')

    useEffect(() => {
        const timeout = setTimeout(async () => {
          try {
            setShowLoader(true)
      
            const data = await getWorkouts({
            userId: userId,
              period,
              status,
              exerciseName: search,
            });
            console.log('workouts',data)
      
            setWorkouts(data);
          } finally {
            setShowLoader(false)
            setInitialLoading(false);
          }
        }, 1000);
      
        return () => clearTimeout(timeout);
      }, [search, period, status]);

    if (initialLoading) {
        return <div className="flex justify-center items-center h-screen page-bg">
            <WorkoutsPageSkeleton />
        </div>
        
    }
    
    return (
        <div className="flex justify-center items-center h-screen page-bg relative">
            <div className="flex flex-col rounded-2xl shadow-md w-[720px]">
                <div className="bg-white h-[50px] rounded-t-2xl"></div>
                <div className="p-6 backdrop-blur-md bg-white/30">

                    <div className="rounded-xl px-6 pb-6 text-center space-y-4">
                        <h1 className="text-xl font-semibold text-gray-800">
                            {WORKOUT_HISTORY.heder.hero}
                        </h1>

                        <p className="text-sm text-gray-500">
                            {WORKOUT_HISTORY.heder.paragraf}
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-1">
                        <div className="flex items-center gap-2 px-2 py-2 mb-3 border-b">
                            <div className="flex-1">
                                <InputField value={search} onChange={setSearch}/>
                            </div>

                            

                            <div className="flex flex-1 gap-1 items-center">
                                <p className="text-sm font-medium text-gray-800">
                                    {WORKOUT_HISTORY.range}
                                </p>

                                <select
                                        value={period}
                                        onChange={(e) => setPeriod(e.target.value as PeriodState)}
                                        className="w-full border rounded px-3 py-2 cursor-pointer"
                                    >
                                    <option value="" disabled>{WORKOUT_HISTORY.range_options.placeholder}</option>
                                    <option value="all">{WORKOUT_HISTORY.range_options.all}</option>
                                    <option value="thisWeek">{WORKOUT_HISTORY.range_options.this_week}</option>
                                    <option value="previousWeek">{WORKOUT_HISTORY.range_options.last_week}</option>
                                    <option value="previousTwoWeeks">{WORKOUT_HISTORY.range_options.last_two_week}</option>
                                    <option value="thisMonth">{WORKOUT_HISTORY.range_options.last_month}</option>
            
                                </select>
                            </div>

                            <div className="flex flex-1 gap-1 items-center"> 
                                <p className="text-sm font-medium text-gray-800">
                                    {WORKOUT_HISTORY.status}
                                </p>

                                <select
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value as StatusState)}
                                    className="w-full border rounded px-3 py-2 cursor-pointer"
                                >
                                    <option value='placeholder' disabled>{WORKOUT_HISTORY.status_option.placeholder}</option>
                                    <option value=''>{WORKOUT_HISTORY.status_option.all}</option>
                                    <option value='done'>{WORKOUT_HISTORY.status_option.done}</option>
                                    <option value='planned'>{WORKOUT_HISTORY.status_option.planned}</option>
                                </select>
                            </div>

                        </div>
                        <div className="h-[320px] overflow-hidden flex flex-col">
                            {!showLoader && (
                                workouts.length > 0 ? (
                                    <WorkoutsList workouts={workouts} />
                                ) : (
                                    <div className="flex-1 flex items-center justify-center">
                                        <WorkoutsEmptyState />
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {showLoader && <Loader />}
        </div>
        
    )
}
