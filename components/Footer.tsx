import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { href: '/', label: 'Acasă' },
    { href: '/servicii', label: 'Servicii' },
    { href: '/echipa', label: 'Echipă' },
    { href: '/galerie', label: 'Galerie' },
    { href: '/contact', label: 'Contact' },
  ]

  const services = [
    { href: '/servicii#consultatii', label: 'Consultații' },
    { href: '/servicii#vaccinari', label: 'Vaccinări' },
    { href: '/servicii#chirurgie', label: 'Chirurgie' },
    { href: '/servicii#ecografii', label: 'Ecografii' },
    { href: '/servicii#cosmetica', label: 'Cosmetica & Frizerie' },
    { href: '/servicii#pensiune', label: 'Pensiune' },
  ]

  return (
    <footer className="bg-secondary border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo și Descriere */}
          <div className="space-y-4">
            <div className="text-2xl font-bold text-primary">
              PET<span className="text-accent">VET</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Grijă, dedicare și iubire pentru animalele tale. Cabinet veterinar de încredere în Ploiești.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/petvetploiesti"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/petvetploiesti"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Link-uri Rapide */}
          <div>
            <h3 className="text-white font-semibold mb-4">Link-uri Rapide</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Servicii */}
          <div>
            <h3 className="text-white font-semibold mb-4">Servicii</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-white/70 hover:text-primary text-sm transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-accent mt-1 flex-shrink-0" />
                <span className="text-white/70 text-sm">
                  Str. Gheorghe Grigore Cantacuzino 207, Bl. 156F, Ploiești
                </span>
              </li>
              <li>
                <a
                  href="tel:0244529371"
                  className="flex items-center space-x-3 text-white/70 hover:text-primary text-sm transition-colors"
                >
                  <Phone size={18} className="text-accent flex-shrink-0" />
                  <span>0244 529 371</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:0744656779"
                  className="flex items-center space-x-3 text-white/70 hover:text-primary text-sm transition-colors"
                >
                  <Phone size={18} className="text-accent flex-shrink-0" />
                  <span>0744 656 779 (Urgențe)</span>
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Clock size={18} className="text-accent mt-1 flex-shrink-0" />
                <div className="text-white/70 text-sm">
                  <p>Luni–Vineri: 08:00–19:00</p>
                  <p>Sâmbătă: 08:00–16:00</p>
                  <p>Duminică: 08:00–12:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-white/50 text-sm">
            © {currentYear} PETVET. Toate drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  )
}

