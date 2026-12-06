import Image from "next/image"

export default function EmptyUpcommingWorkout() {
    return (
        <div className="flex flex-col gap-2 items-center">
            <Image
                src="/static/empty-upcomming-workout.svg"
                alt="Select a Client"
                width={200}
                height={200}
            />

            <span className="text-m font-semibold text-slate-700">
                No upcoming workout
            </span>

            <span className="max-w-full text-xm leading-relaxed text-slate-400 text-center leading-snug">
                This client doesn't have any workouts scheduled yet.
            </span>
        </div>
    )
}