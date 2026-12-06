import { HERO_CONSTANTS } from "./Hero.constants"

export default function Hero() {
    return (
        <section className="text-center py-20 px-4 page-bg">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {HERO_CONSTANTS.header}
            </h1>

            <p className="text-gray-600 text-lg mb-8">
                {HERO_CONSTANTS.paragraf}
            </p>

            <div className="flex justify-center gap-4">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700 transition">
                    {HERO_CONSTANTS.button_create}
                </button>

                <button className="border px-6 py-3 rounded-xl hover:bg-gray-100 transition">
                    {HERO_CONSTANTS.button_explore}
                </button>
            </div>

            <div className="mt-12 flex justify-center">
                <div className="w-full max-w-4xl h-64 bg-gray-200 rounded-2xl shadow-inner flex items-center justify-center">
                    <span className="text-gray-500">{HERO_CONSTANTS.previre}</span>
                </div>
            </div>
      </section>
    )
}