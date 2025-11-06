'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Maria Popescu',
    pet: 'Max (Golden Retriever)',
    text: 'Echipa PETVET este excepțională! Au tratat cu multă grijă și profesionalism problema de sănătate a lui Max. Recomand cu căldură!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Ion Georgescu',
    pet: 'Luna (pisică)',
    text: 'Servicii de top și prețuri corecte. Dr. Manea este foarte atentă și explică totul în detaliu. Cabinetul este modern și curat.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ana Ionescu',
    pet: 'Rex (Cocker Spaniel)',
    text: 'Am folosit serviciile de pensiune și am fost foarte mulțumită. Rex a fost bine îngrijit și am primit update-uri zilnice.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Cristian Radu',
    pet: 'Mimi (pisică)',
    text: 'Serviciul de deplasare la domiciliu este minunat! Nu trebuie să stresăm animalul cu transportul. Mulțumim echipei!',
    rating: 5,
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 bg-gradient-to-b from-secondary to-secondary/95 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1920&q=80')] bg-cover bg-center opacity-10 blur-2xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Ce spun <span className="text-primary">clienții</span> noștri
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Părerile celor care ne-au ales pentru îngrijirea animalelor lor
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 md:p-12"
          >
            <Quote size={48} className="text-primary mb-6" />
            <p className="text-white text-lg md:text-xl mb-6 leading-relaxed">
              "{testimonials[currentIndex].text}"
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-semibold text-lg">
                  {testimonials[currentIndex].name}
                </p>
                <p className="text-white/70 text-sm">
                  {testimonials[currentIndex].pet}
                </p>
              </div>
              <div className="flex space-x-1">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <span key={i} className="text-accent text-xl">★</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-primary w-8'
                    : 'bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

