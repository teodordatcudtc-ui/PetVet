import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Galerie',
  description: 'Galerie foto cabinet veterinar PETVET Ploiești. Descoperă cabinetul nostru, echipamentul modern, serviciile de grooming, pensiunea și echipa noastră.',
  openGraph: {
    title: 'Galerie Foto | PETVET Ploiești',
    description: 'Galerie foto cabinet veterinar PETVET - cabinet, echipament, servicii și echipă.',
  },
}

export default function GalerieLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

