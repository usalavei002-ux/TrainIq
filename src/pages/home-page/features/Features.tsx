import { FeatureItem } from "@/src/pages/home-page/features/FeatureItem"
import { FEATURES_CONSTANTS } from "./Features.constants"

export default function Features() {
    return (
        <section className="max-w-6xl mx-auto py-16 px-4 grid md:grid-cols-3 gap-8 text-center color-red">
            {FEATURES_CONSTANTS.map(i => <FeatureItem key={i.title} title={i.title} desc={i.desc} icon={i.icon}/>)}
        </section>
    )
}