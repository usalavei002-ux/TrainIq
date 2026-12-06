import ClientModalHeader from "@/src/widgets/client-modal/ClientModalHeader"
import { XIcon, Apple, BicepsFlexed, Clock, CookingPot, Calendar} from "lucide-react"
import { useClientModalContext } from "@/src/features/client-modal/model/ClientModalContext"
import ClientModalRecentWorkouts from "./RecentWorkouts"
import UpcomingWorkout from "./UpcomingWorkout"
import ModalSection from "@/src/features/client-modal/ui/ModalSection"
import DailyMealSummary from "@/src/shared/UI/macro-breakdown/DailyMealSummary"
import MacroDonut from "@/src/shared/UI/macro-breakdown/MacroDonut"
import MacroDonutLegend from "@/src/shared/UI/macro-breakdown/MacroDonutLegend"
import countTotal from "@/src/pages/meal-page/lib/countTotal"
import { useMacroChart } from "@/src/entities/meal/lib/useMarcoChart"
import groupMealsByType from "@/src/entities/meal/lib/groupMealsByType"
import { Button } from "@/components/ui/button"
import { format} from "date-fns"
import { Fragment } from "react/jsx-runtime"


export default function ClientModalContent() {
    const {client, onClose} = useClientModalContext()
    if (!client) return null

    const {user, profile, workout, recentWorkouts, meals} = client

    const total = countTotal(meals)

    const {
        radius,
        strokeWidth,
        circumference,
        calories,
        segments,
        accumulatedOffset,
    } = useMacroChart(total)

    const mealsByType = groupMealsByType(meals)

    return (
        <>
            <ClientModalHeader user={user} />
            <XIcon
                onClick={onClose}
                className="absolute right-1.5 top-1.5 cursor-pointer"
            />

            <div className="grid grid-cols-2 p-6 gap-6">
                <ModalSection title="Recent workouts" Icon={Clock}>
                    <div className="grid grid-cols-[1fr_1fr_1fr_max-content] bg-white rounded-b-xl p-5 gap-5">
                        {recentWorkouts.map((w) => (
                            <Fragment key={w.id}>
                                <span>{w.title}</span>
                                <span>{format(w.date, 'd MMMM, yyyy')}</span>
                                <span>{w.exercises.length}</span>
                                <span>{w.status}</span>
                            </Fragment>
                        ))}
                    </div>
                </ModalSection>
                
                <div className="grid grid-rows-2 gap-6">
                    <ModalSection title="Upcomming Workout" Icon={Calendar}>
                        <span>{workout?.title}</span>
                    </ModalSection>

                    <ModalSection title="Daily Meals" Icon={Apple}>
                        <span>{meals.length}</span>
                    </ModalSection>
                </div>

            </div>


        </>
    )
}