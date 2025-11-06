'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Clock } from 'lucide-react'

const topBarItems = [
  {
    id: 1,
    icon: MapPin,
    text: 'Str. Gheorghe Grigore Cantacuzino 207, Bl. 156F, Ploiești',
  },
  {
    id: 2,
    icon: Phone,
    text: 'Programări: 0244 529 371 | Urgențe: 0744 656 779',
  },
  {
    id: 3,
    icon: Clock,
    text: 'Luni–Vineri: 08:00–19:00 | Sâmbătă: 08:00–16:00 | Duminică: 08:00–12:00',
  },
]

export default function TopBar() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % topBarItems.length)
    }, 7000)
    return () => clearInterval(interval)
  }, [])

  const currentItem = topBarItems[currentIndex]
  const Icon = currentItem.icon

  return (
    <div className="bg-secondary py-2 fixed top-0 left-0 right-0 z-40 h-[41px] flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-2 text-white/90 text-sm"
            >
              <Icon size={16} className="text-accent flex-shrink-0" />
              <span className="text-center">{currentItem.text}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

