import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import ServicesPreview from '@/components/ServicesPreview'
import Testimonials from '@/components/Testimonials'
import QuickActions from '@/components/QuickActions'

export const metadata: Metadata = {
  title: 'Acasă',
  description: 'Cabinet veterinar PETVET din Ploiești. Consultații, vaccinări, chirurgie, ecografii, cosmetica & frizerie, pensiune, farmacie și pet shop. Program NON STOP pentru urgențe.',
  openGraph: {
    title: 'PETVET - Cabinet Veterinar Ploiești | Acasă',
    description: 'Cabinet veterinar PETVET din Ploiești. Grijă, dedicare și iubire pentru animalele tale.',
  },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <QuickActions />
      <Testimonials />
    </>
  )
}

