import { AuroraBackground } from '@/components/aurora-background'
import { CustomCursor } from '@/components/custom-cursor'
import { PageLoader } from '@/components/page-loader'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Skills } from '@/components/skills'
import { Services } from '@/components/services'
import { Portfolio } from '@/components/portfolio'
import { WhyMe } from '@/components/why-me'
import { Testimonials } from '@/components/testimonials'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { BackToTop } from '@/components/back-to-top'

export default function Page() {
  return (
    <>
      <PageLoader />
      <AuroraBackground />
      <CustomCursor />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Portfolio />
        <WhyMe />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
