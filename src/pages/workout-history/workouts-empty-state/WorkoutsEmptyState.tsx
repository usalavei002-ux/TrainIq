import { redirect } from "next/navigation";
import { WORKOUT_EMPTYSTATE } from "./WorkoutsEmptyState.constants";

export default function WorkoutsEmptyState() {

    return (
        <div className="flex flex-col items-center justify-center py-10 text-center text-gray-500">
            <p className="text-lg font-medium">
                {WORKOUT_EMPTYSTATE.header.hero}
            </p>
            <p className="text-sm mt-2">
                {WORKOUT_EMPTYSTATE.header.paragraf}
            </p>
        
            <button 
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 my-3 rounded-md shadow-sm transition cursor-pointer"
                onClick={() => redirect('/athlete/calendar')}
            >
                {WORKOUT_EMPTYSTATE.button}
            </button>
        </div>
    );
}