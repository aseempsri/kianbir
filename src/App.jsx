import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Products from './components/Products'
import Stylists from './components/Stylists'
import Testimonials from './components/Testimonials'
import Booking from './components/Booking'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-hidden">
        <Hero />
        <Services />
        <Products />
        <Stylists />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </>
  )
}
