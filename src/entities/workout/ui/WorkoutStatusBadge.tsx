import { StatusState } from "@/src/entities/workout/model";
import { SquareCheckBig, CalendarClock} from "lucide-react";

export default function WorkoutStatusBadge({status}: {status: StatusState} ) {
    switch (status) {
        case 'done': 
            return (
                <div className="flex flex-row bg-emerald-100 gap-1 rounded-xl items-center px-1">
                    <p className="text-emerald-700">Complited</p>
                    <SquareCheckBig color="green"/>
                </div> 
            );
        
        case 'planned':
            return (
                <div className="flex flex-row bg-amber-100 gap-1 rounded-xl items-center px-1">
                    <p className="text-yellow-700">Planned</p>
                    <CalendarClock />
                </div>
            )
    }
}

