import DataCard from "../../profile/profile-header/profile-data/ui/DataCard";
type CoacgDataProps = {
    education: string[],
    specializations: string[],
    bio: string,
}

export default function CoachData({education, specializations, bio}: CoacgDataProps) {

    return (
        <div className="px-8 py-6">
            <div className="grid grid-cols-[1fr_1fr_1.2fr] gap-8">
                <DataCard title="Certifications & Education">
                    <ul className="flex flex-col gap-2 mt-3">
                        {education.map((e) => (
                            <li key={e}>
                                - {e}
                            </li>
                        ))}
                    </ul>
                </DataCard>

                <DataCard title="Specializations">
                    <ul className="grid grid-cols-2 gap-y-3 mt-3">
                        {specializations.map(s => (
                            <li key={s}>
                                - {s}
                            </li>
                        ))}
                    </ul>
                </DataCard>

                <DataCard title="About Me">
                    <p className="mt-3">{bio}</p>
                </DataCard>
            </div>
        </div>
    )
}