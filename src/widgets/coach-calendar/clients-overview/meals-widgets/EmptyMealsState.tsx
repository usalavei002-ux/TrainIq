import Image from "next/image"

export default function EmptyMealsState () {
    return (
        <div className="flex flex-col gap-1 items-center">
            <Image
                src="/static/client-selection-empty-meals.svg"
                alt="Select a Client"
                width={280}
                height={280}
            />
            
            <div className="flex flex-col text-center gap-1">
                <span className="text-m font-semibold text-slate-700">
                    No upcoming workout
                </span>

                <span className="max-w-full text-xm leading-relaxed text-slate-400 text-center leading-snug">
                    This client doesn't have any workouts scheduled yet.
                </span>
            </div>
        </div>
    )
}