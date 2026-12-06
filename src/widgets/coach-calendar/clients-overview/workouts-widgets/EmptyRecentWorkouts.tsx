import Image from "next/image"

export default function EmptyRecentWorkouts() {
    return (
        <div className="h-full w-full flex flex-col gap-6 items-center rounded-2xl border border-border/50 bg-muted/20">
            <Image
                src="/static/empty-state-recent-workouts.svg"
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