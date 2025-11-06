'use client'

import { motion } from 'framer-motion'
import { Calendar, Phone } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden pt-[41px]">
      {/* Background with Blur */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-secondary/85 z-10" />
        {/* Background image with blur effect */}
        <div
          className="absolute inset-0 bg-cover bg-center blur-sm scale-110"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1920&q=80')",
          }}
        />
        {/* Optional: Add video if available */}
        {/* <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover blur-sm scale-110"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video> */}
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight"
          >
            Grijă, dedicare și{' '}
            <span className="text-primary">iubire</span> pentru{' '}
            <span className="text-accent">animalele tale</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto"
          >
            Cabinet veterinar de încredere în Ploiești. Servicii complete pentru câini și pisici.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/contact"
              className="group relative px-8 py-4 bg-primary text-white font-semibold rounded-lg text-lg overflow-hidden transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/50"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <Calendar size={20} />
                <span>Programează o consultație</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 animate-glow opacity-0 group-hover:opacity-100" />
            </Link>

            <a
              href="tel:0244529371"
              className="flex items-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <Phone size={20} />
              <span>Sună acum</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

