import { Header } from '@/components/sections/Header'
import { Hero } from '@/components/sections/Hero'
import { Problem } from '@/components/sections/Problem'
import { Strengths } from '@/components/sections/Strengths'
import { Services } from '@/components/sections/Services'
import { Cases } from '@/components/sections/Cases'
import { Reviews } from '@/components/sections/Reviews'
import { MidCta } from '@/components/sections/MidCta'
import { Process } from '@/components/sections/Process'
import { Faq } from '@/components/sections/Faq'
import { FinalCta } from '@/components/sections/FinalCta'
import { Footer } from '@/components/sections/Footer'
import { MobileBar } from '@/components/sections/MobileBar'

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Strengths />
        <Services />
        <Cases />
        <Reviews />
        <MidCta />
        <Process />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
