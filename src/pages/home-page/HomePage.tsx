import Features from "./features/Features";
import Hero from "./hero/Hero";
import Info from "./info/Info";
import Footer from "./footer/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
        <Hero />
        <Features />
        <Info />
        <Footer />
    </main>
  )
}