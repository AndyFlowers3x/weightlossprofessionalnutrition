import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

// Lazy-load sections below the fold
const ProblemSection = lazy(() => import('./components/ProblemSection'))
const SolutionSection = lazy(() => import('./components/SolutionSection'))
const HowItWorks = lazy(() => import('./components/HowItWorks'))
const Benefits = lazy(() => import('./components/Benefits'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const NutritionistProfile = lazy(() => import('./components/NutritionistProfile'))
const Results = lazy(() => import('./components/Results'))
const CTA = lazy(() => import('./components/CTA'))
const Footer = lazy(() => import('./components/Footer'))

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="w-10 h-10 rounded-full border-4 border-green-200 border-t-green-600 animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      {/* SEO meta is best in index.html; Navbar + Hero are above-the-fold */}
      <Navbar />
      <Hero />

      {/* Below-the-fold sections with lazy loading */}
      <Suspense fallback={<SectionLoader />}>
        <ProblemSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <SolutionSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <HowItWorks />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Benefits />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Testimonials />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <NutritionistProfile />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Results />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <CTA />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Footer />
      </Suspense>
    </div>
  )
}