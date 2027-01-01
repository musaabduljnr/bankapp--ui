import Navbar from "@/components/landing/Navbar"
import Hero from "@/components/landing/Hero"
import FeaturesBento from "@/components/landing/FeaturesBento"
import LandingSections from "@/components/landing/LandingSections"
import Footer from "@/components/landing/Footer"

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white text-bank-navy">
      <Navbar />
      <Hero />
      <FeaturesBento />
      <LandingSections />
      <Footer />
    </main>
  )
}
