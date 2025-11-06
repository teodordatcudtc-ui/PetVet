'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const galleryImages = [
  {
    id: 1,
    alt: 'Cabinet veterinar PETVET - Sala de consultații',
    category: 'Cabinet',
  },
  {
    id: 2,
    alt: 'Cabinet veterinar PETVET - Sala de operații',
    category: 'Cabinet',
  },
  {
    id: 3,
    alt: 'Cabinet veterinar PETVET - Echipament modern',
    category: 'Echipament',
  },
  {
    id: 4,
    alt: 'Cabinet veterinar PETVET - Servicii de grooming',
    category: 'Grooming',
  },
  {
    id: 5,
    alt: 'Cabinet veterinar PETVET - Pensiune pentru animale',
    category: 'Pensiune',
  },
  {
    id: 6,
    alt: 'Cabinet veterinar PETVET - Echipa medicală',
    category: 'Echipă',
  },
  {
    id: 7,
    alt: 'Cabinet veterinar PETVET - Consultație cu animal',
    category: 'Consultații',
  },
  {
    id: 8,
    alt: 'Cabinet veterinar PETVET - Pet Shop',
    category: 'Pet Shop',
  },
  {
    id: 9,
    alt: 'Cabinet veterinar PETVET - Farmacie veterinară',
    category: 'Farmacie',
  },
]

const categories = ['Toate', 'Cabinet', 'Echipament', 'Grooming', 'Pensiune', 'Echipă', 'Consultații', 'Pet Shop', 'Farmacie']

export default function GaleriePage() {
  const [selectedCategory, setSelectedCategory] = useState('Toate')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const filteredImages = selectedCategory === 'Toate'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory)

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Galerie <span className="text-primary">foto</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto">
            Descoperă cabinetul nostru, echipamentul modern și atmosfera primitoare în care ne ocupăm de animalele tale
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="relative group cursor-pointer overflow-hidden rounded-xl aspect-[4/3] bg-white flex items-center justify-center"
                onClick={() => setSelectedImage(image.id)}
              >
                <div className="text-secondary/30 text-4xl font-bold text-center px-4">
                  {image.alt}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-sm font-medium">{image.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-5xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-primary transition-colors"
                aria-label="Close"
              >
                <X size={32} />
              </button>
              <div className="relative w-full h-[80vh] rounded-lg overflow-hidden bg-white flex items-center justify-center">
                <div className="text-secondary/30 text-6xl font-bold text-center px-8">
                  {galleryImages.find(img => img.id === selectedImage)?.alt || ''}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

