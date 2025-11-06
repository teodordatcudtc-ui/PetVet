'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Stethoscope, Syringe, Scissors, Camera, ScissorsIcon, Home, Pill, ShoppingBag, Car } from 'lucide-react'

const services = [
  {
    id: 'consultatii',
    icon: Stethoscope,
    title: 'Consultații',
    description: 'Consultații veterinare complete pentru diagnostic și tratament.',
  },
  {
    id: 'vaccinari',
    icon: Syringe,
    title: 'Vaccinări',
    description: 'Programe de vaccinare personalizate pentru sănătatea animalului tău.',
  },
  {
    id: 'chirurgie',
    icon: Scissors,
    title: 'Chirurgie',
    description: 'Intervenții chirurgicale efectuate cu echipament modern și experiență.',
  },
  {
    id: 'ecografii',
    icon: Camera,
    title: 'Ecografii',
    description: 'Ecografii de diagnostic pentru monitorizarea sănătății.',
  },
  {
    id: 'cosmetica',
    icon: ScissorsIcon,
    title: 'Cosmetica & Frizerie',
    description: 'Servicii profesionale de grooming pentru câini și pisici.',
  },
  {
    id: 'pensiune',
    icon: Home,
    title: 'Pensiune',
    description: 'Pensiune sigură și confortabilă pentru animalele tale.',
  },
  {
    id: 'farmacie',
    icon: Pill,
    title: 'Farmacie Veterinară',
    description: 'Medicamente și produse veterinare de calitate.',
  },
  {
    id: 'petshop',
    icon: ShoppingBag,
    title: 'Pet Shop',
    description: 'Produse și accesorii pentru animalele de companie.',
  },
  {
    id: 'deplasari',
    icon: Car,
    title: 'Deplasări la Domiciliu',
    description: 'Servicii veterinare la domiciliu pentru confortul tău.',
  },
]

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-secondary">
            Serviciile <span className="text-primary">noastre</span>
          </h2>
          <p className="text-secondary/70 text-lg max-w-2xl mx-auto">
            O gamă completă de servicii veterinare pentru sănătatea și bunăstarea animalelor tale
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group relative"
              >
                <div className="card-3d bg-secondary/5 border border-secondary/20 rounded-xl p-6 h-full hover:bg-primary/10 hover:border-primary/50 transition-all duration-300">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="p-4 bg-primary/10 rounded-full group-hover:bg-primary transition-colors duration-300">
                      <Icon size={32} className="text-accent group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-xl font-semibold text-secondary group-hover:text-primary">
                      {service.title}
                    </h3>
                    <p className="text-secondary/70 text-sm group-hover:text-secondary/90">
                      {service.description}
                    </p>
                    <Link
                      href="/servicii"
                      className="text-primary hover:text-accent font-medium text-sm transition-colors"
                    >
                      Află mai multe →
                    </Link>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            href="/servicii"
            className="inline-block px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/50"
          >
            Vezi toate serviciile
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

