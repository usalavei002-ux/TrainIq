import type { AthleteProfile } from "@/src/entities/athlete-profile/athlete-profile.types"
import DataCard from "./ui/DataCard"

export default function ProfileData({profile}: {profile: AthleteProfile}) {


    return (
        <div className="px-8 py-6">
            <div className="grid grid-cols-[1fr_1fr_1.2fr] gap-8">
                
                <DataCard title="Physical">
                    <div className="flex items-center justify-around h-full">
                        <div>
                            <p className="text-xl font-semibold tracking-tight">
                                {profile.height ?? "—"}
                                <span className="ml-1 text-xs font-normal text-gray-400">
                                    cm
                                </span>
                            </p>
                            <p className="text-xs text-gray-400">Height</p>
                        </div>

                        <div>
                            <p className="text-xl font-semibold tracking-tight">
                                {profile.weight ?? "—"}
                                <span className="ml-1 text-xs font-normal text-gray-400">
                                    kg
                                </span>
                            </p>
                            <p className="text-xs text-gray-400">Weight</p>
                        </div>

                        <div>
                            <p className="text-xl font-semibold tracking-tight">
                                {profile.bodyFat ?? "—"}
                                <span className="ml-1 text-xs font-normal text-gray-400">
                                    %
                                </span>
                            </p>
                            <p className="text-xs text-gray-400">Body fat</p>
                        </div>
                    </div>
                </DataCard>

                <DataCard title="Training">
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-3">
                        <div>
                            <p className="text-xs text-gray-400">Experience</p>
                            <p className="text-sm font-medium">
                                {profile.experience ?? "—"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-400">Goal</p>
                            <p className="text-sm font-medium">
                                {profile.goal ?? "—"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-400">Focus</p>
                            <p className="text-sm font-medium">
                                {profile.focus ?? "—"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-400">Frequency</p>
                            <p className="text-sm font-medium">
                                {profile.workoutFrequency ?? "—"}
                            </p>
                        </div>
                    </div>
                </DataCard>

                <DataCard title="Bio">
                    <p className="text-sm leading-5 text-gray-500 line-clamp-4 mt-3">
                        {profile.bio || "No bio provided yet."}
                    </p>
                </DataCard>

            </div>
        </div>
    )
}