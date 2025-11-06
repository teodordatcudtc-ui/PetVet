import type { Metadata } from 'next'
import './globals.css'
import TopBar from '@/components/TopBar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingContactButton from '@/components/FloatingContactButton'

export const metadata: Metadata = {
  title: {
    default: 'PETVET - Cabinet Veterinar Ploiești | Grijă, Dedicare și Iubire',
    template: '%s | PETVET Ploiești'
  },
  description: 'Cabinet veterinar PETVET din Ploiești. Consultații, vaccinări, chirurgie, ecografii, cosmetica & frizerie, pensiune, farmacie și pet shop. Program NON STOP pentru urgențe. Dr. Ioana Manea & Dr. Cristi Manea.',
  keywords: ['cabinet veterinar Ploiești', 'veterinar Ploiești', 'PETVET', 'consultații veterinare', 'vaccinări animale', 'chirurgie veterinară', 'ecografii animale', 'frizerie câini', 'pensiune animale', 'farmacie veterinară'],
  authors: [{ name: 'PETVET' }],
  creator: 'PETVET',
  publisher: 'PETVET',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://petvet-ploiesti.ro'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    url: 'https://petvet-ploiesti.ro',
    siteName: 'PETVET - Cabinet Veterinar Ploiești',
    title: 'PETVET - Cabinet Veterinar Ploiești | Grijă, Dedicare și Iubire',
    description: 'Cabinet veterinar PETVET din Ploiești. Consultații, vaccinări, chirurgie, ecografii, cosmetica & frizerie, pensiune, farmacie și pet shop.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'PETVET - Cabinet Veterinar Ploiești',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PETVET - Cabinet Veterinar Ploiești',
    description: 'Cabinet veterinar PETVET din Ploiești. Grijă, dedicare și iubire pentru animalele tale.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#292a2c" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "VeterinaryCare",
              "name": "PETVET",
              "image": "https://petvet-ploiesti.ro/og-image.jpg",
              "@id": "https://petvet-ploiesti.ro",
              "url": "https://petvet-ploiesti.ro",
              "telephone": "+40244529371",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Str. Gheorghe Grigore Cantacuzino 207, Bl. 156F",
                "addressLocality": "Ploiești",
                "addressCountry": "RO"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 44.95078019325825,
                "longitude": 25.97375044982474
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "08:00",
                  "closes": "19:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "08:00",
                  "closes": "16:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Sunday",
                  "opens": "08:00",
                  "closes": "12:00"
                }
              ],
              "sameAs": [
                "https://www.facebook.com/petvetploiesti",
                "https://www.instagram.com/petvetploiesti"
              ]
            })
          }}
        />
      </head>
      <body>
        <TopBar />
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <FloatingContactButton />
      </body>
    </html>
  )
}

