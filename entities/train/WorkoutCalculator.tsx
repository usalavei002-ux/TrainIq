"use client"

import programm from '@/constants/programm.json';
import { useState } from "react";
import { TrainData, SetTrainingProps} from '@/entities/train/types';
import { Calculate } from "@/features/model/TrainingCounter";

export default function WorkoutCalculater({ setTraining }: SetTrainingProps) {
    const [squat, setSquat] = useState('')
    const [bench, setBench] = useState('')
    const [deadlift, setDeadlift] = useState('')
    const [week, setWeek] = useState('')
    const [day, setDay] = useState('')

    const weeks = programm.WEEKS

    const selectedWeek = weeks.find(
        w => w.week === Number(week)
    )

    const days = selectedWeek?.trainings ?? []

    function handler() {
        const trainData: TrainData = {
            week: Number(week),
            day,
            weight: {
                squat: Number(squat),
                bench: Number(bench),
                deadlift: Number(deadlift),
            }
        }

        const result = Calculate(trainData)
        setTraining(result)
    }
    
    return (
        <div className="flex flex-col flex-1 items-center justify-center">
            <h1>Hello World</h1>

            <div>
                <label htmlFor="squat">
                    Squat
                </label>
                <input 
                    id="squat"
                    type="text" 
                    placeholder="Введите вес..."
                    value={squat}
                    onChange={(e) => {
                        setSquat(e.target.value)
                    }}
                    className="border border-gray-300 rounded px-3 py-2"
                />
            </div>

            <div>
                <label htmlFor="bench">
                    Benchpress
                </label>
                <input 
                    id="bench"
                    type="text" 
                    placeholder="Введите вес..."
                    value={bench}
                    onChange={(e) => {
                        setBench(e.target.value)
                    }}
                    className="border border-gray-300 rounded px-3 py-2"
                />
            </div>

            <div>
                <label htmlFor="deadlift">
                    Deadlift
                </label>
                <input 
                    id="deadlift"
                    type="number" 
                    placeholder="Введите вес..."
                    value={deadlift}
                    onChange={(e) => {
                        setDeadlift(e.target.value)
                    }}
                    className="border border-gray-300 rounded px-3 py-2"
                />
            </div>

            <div>
                <label htmlFor="week" className="block mb-1">
                    Week
                </label>
                <select
                    id='week'
                    value={week}
                    onChange={(e) => setWeek(e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2"
                >
                    <option value="">Choise the week</option>
                    {weeks.map((w) => (
                        <option key={w.week} value={w.week}>
                            Week {w.week}
                        </option>
                    ))}
                </select>

                <label htmlFor="train" className="block mb-1">
                    Train
                </label>
                <select
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                    disabled={!week}
                    className="border rounded px-3 py-2"
                >
                    <option value="">Choise the day</option>
                        {days &&
                        days.map((d) => (
                            <option key={d.day} value={d.day}>
                                Day {d.day}
                            </option>
                        ))}

                </select>
            </div>

            <button 
                className="mt-2 bg-blue-500 text-white px-4 py-2 rounded" 
                onClick={handler}
            >
                Рассчитать
            </button>

        </div>
    )
}