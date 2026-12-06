"use client"

import generateWeekByDate from "@/src/pages/meal-page/week-peacker/lib/generateWeekByDate"
import { useState } from "react"
import { ChevronRight, ChevronLeft} from "lucide-react"
import { format, addDays} from 'date-fns'
import DayCard from "@/src/pages/meal-page/week-peacker/DayCard"
import { DayPicker } from "react-day-picker";
import { WeekPeackerProps } from "./WeekPeacker.types"
import {
    useFloating,
    offset,
    flip,
    shift,
    useDismiss,
    useInteractions,
  } from '@floating-ui/react'





export function WeekPeacker({
    currentWeekDate, 
    setCurrentWeekDate, 
    selectedDate, 
    setSelectedDate, 
    today
}: WeekPeackerProps) {
    
    const {week, weekEnd, weekStart} = generateWeekByDate(currentWeekDate)
    const [isCalendarOpen, setIsCalendarOpen] = useState(false)

    const { refs, floatingStyles, context } = useFloating({
        open: isCalendarOpen,
        onOpenChange: setIsCalendarOpen,
        placement: 'top-end',
        middleware: [
          offset(8),
          flip(),
          shift(),
        ],
      })

      const dismiss = useDismiss(context)

        const { getReferenceProps, getFloatingProps } = useInteractions([
            dismiss,
        ])

    return (
        <div className="bg-white rounded-xl shadow-lg p-3"> 
            <div className="flex mb-1"> 
                <div className="text-sm text-black flex flex-2 flex-row w-full justify-between items-center mr-5"> 
                    <ChevronLeft 
                        className="cursor-pointer hover:scale-110 transition-transform duration-300"
                        onClick={() => setCurrentWeekDate(addDays(weekStart, -7))}
                    /> 
                        {format(weekStart, 'd MMMM')} - {format(weekEnd, 'd MMMM')} 
                    <ChevronRight
                        className="cursor-pointer hover:scale-110 transition-transform duration-300"
                        onClick={() => setCurrentWeekDate(addDays(weekStart, 7))}
                    /> 
                </div>
                
                <div className="flex flex-1 gap-2"> 
                    <button 
                        className="flex-1 border cursor-pointer" 
                        onClick={() => { setSelectedDate(today), setCurrentWeekDate(today) }} 
                    > 
                        Today
                    </button> 
                    <div className="relative flex-1"> 
                        <button 
                            className="w-full border cursor-pointer" 
                            {...getReferenceProps({
                                onClick: () => setIsCalendarOpen(v => !v),
                            })}
                            ref={refs.setReference}
                        > 
                            Calendar 
                        </button> 
                        {isCalendarOpen && ( 
                            <div 
                                className="bg-white shadow-xl rounded-xl p-3 z-50"
                                ref={refs.setFloating}
                                style={floatingStyles}
                                {...getFloatingProps()}
                            > 
                                <DayPicker 
                                    mode="single" 
                                    selected={selectedDate} 
                                    onSelect={(date) => { 
                                        if (!date) return 
                                        setSelectedDate(date)
                                        setCurrentWeekDate(date) 
                                    }} 
                                    fixedWeeks 
                                    weekStartsOn={1} 
                                /> 
                            </div> 
                        )} 
                    </div> 
                </div> 
            </div> 

            <div className="flex flex-row w-full gap-2"> 
                {week.map((d) => <DayCard key={d.toISOString()} date={d} selectedDate={selectedDate} onSelect={() => setSelectedDate(d)}/>)} 
            </div> 
        </div> 
    )
}

