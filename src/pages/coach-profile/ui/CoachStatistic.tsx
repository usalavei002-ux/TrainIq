import { mockCoachProfile } from "@/src/entities/coach-profile/mock/mock-coachprofile"

export default function CoachStatiscic() {

    const stats = mockCoachProfile.stats
    return (
        <div className="grid grid-cols-[120px_120px_120px] gap-4 mt-8">
            <div className="bg-gray-50 rounded-xl p-4">
                <span className="text-2xl font-bold">
                    {stats.clients}
                </span>
                <p className="text-sm text-gray-500">
                    Clients
                </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
                <span className="text-2xl font-bold">
                    {stats.workouts}
                </span>
                <p className="text-sm text-gray-500">
                    Workouts
                </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
                <span className="text-2xl font-bold">
                    {stats.achievements}
                </span>
                <p className="text-sm text-gray-500">
                    Achievements
                </p>
            </div>
        </div>
    )
}