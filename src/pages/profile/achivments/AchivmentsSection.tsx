import { Medal, Trophy } from "lucide-react"

export default function AchivmentSection() {
    return (
        <div className="flex flex-row m-6 gap-5">
            <div className="flex flex-1 bg-white rounded-xl shadow-lg p-4 gap-3">
                <Medal />
                <span className="font-semibold">Personal bests</span>
            </div>
            <div className="flex flex-1 bg-white rounded-xl shadow-lg p-4 gap-3">
                <Trophy color="gold" />
                <span className="font-semibold ">Achivments</span>
            </div>
        </div>
    )
}