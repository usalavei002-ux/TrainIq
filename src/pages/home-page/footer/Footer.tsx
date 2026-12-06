import { MiniCard } from "./MiniCard"
import { MiniCardsInfo } from "./Footer.constants"
import { FOOTER_CONSTANTS } from "./Footer.constants"

export default function Footer() {
    return (
        <section className="py-20 px-4 text-center">
            <h2 className="text-3xl font-bold mb-2">{FOOTER_CONSTANTS.header}</h2>
            <p className="text-gray-600 mb-10">
                {FOOTER_CONSTANTS.paragraf}
            </p>

            <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
                {MiniCardsInfo.map(i => 
                    <MiniCard key={i.id} text={i.text}/>
                )}
            </div>
      </section>
    )
}