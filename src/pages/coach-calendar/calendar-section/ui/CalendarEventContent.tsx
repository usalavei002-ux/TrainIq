import type { EventDisplayInfo } from "@fullcalendar/react" 
import { Dumbbell } from "lucide-react"

export default function CalendarEventContent({info}:{info: EventDisplayInfo}) {
    if (info.isMirror) {
        return (
            <div className="h-full rounded-lg border-2 border-dashed border-indigo-400 bg-indigo-100/70 p-2">
                <span className="text-sm font-medium text-indigo-700">
                    Schedule workout
                </span>
            </div>
        )
    }

    if (info.view.type === 'dayGridMonth') {
        return (
            <div className='cursor-pointer'>
                {info.event.title}
            </div>
        )
    }

    return (
        <div className="h-full w-full overflow-hidden rounded-lg bg-white shadow-sm">
            <div className="flex flex-col gap-1 px-2">
                <span className="cursor-pointer truncate text-sm font-medium text-slate-800">
                    {info.event.title}
                </span>
    
                {Number(info.event.extendedProps.duration) > 15 && (
                    <div className="flex items-center gap-2 text-slate-400">
                        <Dumbbell className="size-5 text-indigo-500" />
                        <span className="text-[12px]">
                            {info.event.extendedProps.duration} mins
                        </span>
                    </div>
                )}
    
                {Number(info.event.extendedProps.duration) > 30 && (
                    <div className="mt-0.5 flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                            {!info.event.extendedProps.workoutId ? (
                                <span className="text-[10px] leading-tight text-gray-500">
                                    Training plan not created yet. Create one here...
                                </span>
                            ) : (
                                <div className="flex flex-col gap-1">
                                    <span className="truncate text-[10px] text-slate-500">
                                        {info.event.extendedProps.workoutTitle}
                                    </span>

                                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                                        {info.event.extendedProps.status}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}