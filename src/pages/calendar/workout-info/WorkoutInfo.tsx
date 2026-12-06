import { groupSets } from "@/src/entities/workout/utils/groupSets";
import { WorkoutInfoProps } from "./WorkoutInfo.types";
import { WORKOUT_INFO } from "./WorkoutInfo.constants";



export default function WorcoutInfo(data: WorkoutInfoProps) {
    return (
        <div 
            className="cursor-pointer rounded-lg py-1 px-0 transition-all duration-200 hover:bg-indigo-50 hover:border-2 hover:border-blue-500 hover:shadow-md hover:scale-[1.005]"
            onClick={() => data.setIsOpen('self')}
        >
            <div className="flex flex-col gap-1">
                <div>
                    <span>
                        {WORKOUT_INFO.title}
                    </span> 
                    {data.workout.title}
                </div>
                <div>
                    <span>
                        {WORKOUT_INFO.status}
                    </span>
                    {data.workout.status}
                </div>
            </div>
            <div>
            
                {data.workout.exercises.map((w) => {
                    const grouped = groupSets(w.sets)
        
                    return (
                        <div
                            key={w.id}
                            className="py-3 px-1 border-b rounded flex flex-col gap-2"
                        >
                            <div className="flex justify-between">
                                <span>{w.name}</span>
                            </div>
        
                            <div className="pl-4 flex flex-col gap-1">
                                {Object.values(grouped).map((set, i) => (
                                    <div key={i} className="flex justify-between text-sm">
                                        <span>
                                            {set.weight}kg - {set.reps} reps x {set.count} sets
                                        </span>
                                    </div>
                                ))}
                            </div>

                        </div>
                    )})}
            </div>

                <div>
                    <span>    
                        {new Date(data.workout.date).toLocaleTimeString("pl-PL", {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false,
                        })}
                    </span>
                </div>
        </div>
    )
}