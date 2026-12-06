import { Skeleton } from "@/src/widgets/skeleton";

const WEEKDAYS = 7;
const WEEKS = 6;

export default function MyCalendarSkeleton() {
  return (
    <div className="flex items-center justify-center min-h-screen page-bg">
      <div className="flex items-stretch bg-white rounded-xl shadow-lg p-3 gap-3 w-[700px]">
        {/* CALENDAR */}
        <div className="h-full flex-1 border-r pr-4">
          <div className="border-b mb-4">
            <Skeleton className="mx-auto h-7 w-24" />
          </div>

          {/* DayPicker: навигация по месяцу */}
          <div className="mb-2 flex items-center justify-between px-1">
            <Skeleton className="h-9 w-9 shrink-0 rounded-md" />
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-9 w-9 shrink-0 rounded-md" />
          </div>

          {/* Названия дней недели */}
          <div className="mb-1 grid grid-cols-7">
            {Array.from({ length: WEEKDAYS }).map((_, i) => (
              <Skeleton key={i} className="mx-auto h-4 w-6" />
            ))}
          </div>

          {/* Календарная сетка — 6 недель × 7 дней (fixedWeeks) */}
          <div className="grid grid-cols-7">
            {Array.from({ length: WEEKDAYS * WEEKS }).map((_, i) => (
              <div key={i} className="flex h-11 w-full items-center justify-center">
                <Skeleton className="h-[42px] w-[42px] rounded-full" />
              </div>
            ))}
          </div>
        </div>

        {/* INFO — empty state + нижний блок под контент тренировки */}
        <div className="flex flex-1 w-full flex-col">
          <Skeleton className="mb-4 h-7 w-44" />

          <div className="flex flex-col gap-4">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-10 w-full rounded-md" />
          </div>

          <Skeleton className="mt-6 min-h-52 w-full flex-1 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
