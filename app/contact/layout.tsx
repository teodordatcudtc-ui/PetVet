import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contactează cabinetul veterinar PETVET din Ploiești. Programări: 0244 529 371. Urgențe NON STOP: 0744 656 779. Adresă: Str. Gheorghe Grigore Cantacuzino 207, Bl. 156F, Ploiești.',
  openGraph: {
    title: 'Contact | PETVET Ploiești',
    description: 'Contactează cabinetul veterinar PETVET. Programări, urgențe, adresă și formular de contact.',
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

