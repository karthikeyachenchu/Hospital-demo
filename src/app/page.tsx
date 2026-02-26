import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Services } from '@/components/Services'
import { Doctors } from '@/components/Doctors'
import { About } from '@/components/About'
import { Testimonials } from '@/components/Testimonials'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Doctors />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
