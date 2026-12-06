import ClientModalHeader from "@/src/widgets/client-modal/ClientModalHeader"
import { redirect } from "next/navigation"
import getClientDetails from "@/src/pages/coach-profile/client-section/client-modal/action/getClientDetails"
import UpcomingWorkout from "@/src/pages/coach-profile/client-section/client-modal/ui/UpcomingWorkout"
import RecentWorkouts from "@/src/pages/coach-profile/client-section/client-modal/ui/RecentWorkouts"
import DailyMealSummary from "@/src/shared/UI/macro-breakdown/DailyMealSummary"
import groupMealsByType from "@/src/entities/meal/lib/groupMealsByType"
import MacroDonut from "@/src/shared/UI/macro-breakdown/MacroDonut"
import countTotal from "@/src/pages/meal-page/lib/countTotal"
import { useMacroChart } from "@/src/entities/meal/lib/useMarcoChart"


export default async function ClientPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    
    const { id } = await params
    const data = await getClientDetails(id)

    const { user, profile, workout, recentWorkouts, meals } = data

    if (!user) redirect('/coach/clients')

    const mealsByType = groupMealsByType(meals)

    const total = countTotal(meals)

    const {
        radius,
        strokeWidth,
        circumference,
        calories,
        segments,
        accumulatedOffset,
    } = useMacroChart(total)

    return (
        <div>
            <ClientModalHeader user={user} />

            <div className="grid grid-cols-2 mx-6 gap-6">
                <RecentWorkouts recentWorkouts={recentWorkouts}/>
                <DailyMealSummary mealsByType={mealsByType}/>
            </div>
            
            <div  className="grid grid-cols-2 mx-6 gap-6">
                <UpcomingWorkout workout={workout}/>
                <MacroDonut
                    radius={radius}
                    strokeWidth={strokeWidth}
                    calories={calories}
                    circumference={circumference}
                    accumulatedOffset={accumulatedOffset}
                    segments={segments}
                />
            </div>
        </div>
    )
}