import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import BetterTogether from './components/BetterTogether'
import Matchmaker from './components/Matchmaker'
import BoardGameBliss from './components/BoardGameBliss'
import PS5Arena from './components/PS5Arena'
import FuelForFun from './components/FuelForFun'
import ReservationForm from './components/ReservationForm'
import Footer from './components/Footer'
import BottomNav from './components/BottomNav'
import SectionDivider from './components/SectionDivider'
import MenuModal from './components/MenuModal'

export default function App() {
  const [showTop, setShowTop] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openMenu = () => setMenuOpen(true)

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F8FF' }}>
      <Header onOpenMenu={openMenu} />

      <main className="pb-24 md:pb-0">
        <div className="fade-up">
          <Hero onOpenMenu={openMenu} />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="fade-up-1"><BetterTogether /></div>
            <div className="fade-up-1"><Matchmaker /></div>
          </div>
        </div>

        <SectionDivider color="#004AAD" label="Play Zones" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="fade-up-2"><BoardGameBliss /></div>
            <div className="fade-up-2"><PS5Arena /></div>
          </div>
        </div>

        <SectionDivider color="#E8404D" label="Eats & Sips" />

        <div className="fade-up-3"><FuelForFun onOpenMenu={openMenu} /></div>

        <SectionDivider color="#E8404D" label="Book Now" />

        <div className="fade-up-3"><ReservationForm /></div>
      </main>

      <Footer />
      <BottomNav />

      <MenuModal open={menuOpen} onClose={() => setMenuOpen(false)} />

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className={`scroll-top-btn${showTop ? '' : ' hidden'}`}
      >
        ↑
      </button>
    </div>
  )
}