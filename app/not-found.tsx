import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-secondary to-secondary/95 pt-[41px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Pagina nu a fost găsită
          </h2>
          <p className="text-white/70 text-lg md:text-xl mb-8">
            Ne pare rău, pagina pe care o căutați nu există sau a fost mutată.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="flex items-center space-x-2 px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/50"
            >
              <Home size={20} />
              <span>Acasă</span>
            </Link>
            <Link
              href="/servicii"
              className="flex items-center space-x-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg text-lg border border-white/20 transition-all duration-300"
            >
              <ArrowLeft size={20} />
              <span>Servicii</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

