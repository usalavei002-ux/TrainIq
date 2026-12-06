import { HEADER_CONSTS } from "./Header.constants";


export default async function Header() {
    
    return (
    <header className="w-full border-b">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
            <div className="text-xl font-bold">🏋️ Workout Planner</div>

            <nav className="flex gap-6 text-sm font-medium">
                <a href="#" className="text-blue-600">{HEADER_CONSTS.home}</a>
                <a href="#">{HEADER_CONSTS.features}</a>
                <a href="#">{HEADER_CONSTS.about}</a>
                <a href="#">{HEADER_CONSTS.contact}</a>
            </nav>
        </div>
    </header>
    )
}