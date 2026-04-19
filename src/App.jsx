import { useState } from 'react'
import Navbar from './components/layout/Navbar'
import StickyButton from './components/layout/StickyButton'
import Footer from './components/layout/Footer'
import BookingModal from './components/modals/BookingModal'
import Hero from './components/sections/Hero'
import Services from './components/sections/Services'
import Technology from './components/sections/Technology'
import Team from './components/sections/Team'
import Guarantees from './components/sections/Guarantees'
import Location from './components/sections/Location'
import Reviews from './components/sections/Reviews'

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const openBooking = () => setBookingOpen(true)

  return (
    <div className="min-h-screen bg-bg text-white">
      <Navbar onBooking={openBooking} />

      <main>
        <Hero onBooking={openBooking} />
        <Services onBook={openBooking} />
        <Technology />
        <Team onBook={openBooking} />
        <Guarantees onBook={openBooking} />
        <Reviews onBook={openBooking} />
        <Location />
      </main>

      <Footer onBook={openBooking} />

      <StickyButton onBooking={openBooking} />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  )
}
