import { Card } from "./Card"
import { INFO_CONSTANTS } from "./Info.constants"
import { CARD_INFO } from "./Info.constants"

export default function Info() {
    return (
        <section className="bg-gradient-to-b from-blue-50 to-white py-20 px-4 text-center">
            <h2 className="text-3xl font-bold mb-2">{INFO_CONSTANTS.header}</h2>
            <p className="text-gray-600 mb-10">
                {INFO_CONSTANTS.paragraf}
            </p>

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
                {CARD_INFO.map(i => <Card key={i.id} title={i.title} desc={i.desc}/>)}
            </div>
        </section>
    )
}