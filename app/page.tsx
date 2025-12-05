// app/page.tsx
import HeroSection  from '@/components/homepage/1.HeroSection'
import ServicePillarsSection  from '@/components/homepage/2.ServicePillarsSection'
import CoreValuesSection  from '@/components/homepage/3.CoreValuesSection'
import CTASection  from '@/components/homepage/4.CTASection'


export const metadata = {
  title: 'Comac Services Limited — Smart Infrastructure & Consulting',
  description: 'Comac Services Limited — procurement, design, real estate, compliance, and end-to-end consultancy that helps organisations operate smarter.',
  keywords: ['Comac Services', 'procurement', 'architectural design', 'consultancy', 'Uganda', 'infrastructure'],
}
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <HeroSection />
      <ServicePillarsSection />
      <CoreValuesSection />
      <CTASection />
    </div>
  )
}
