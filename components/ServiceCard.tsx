'use client'

import { motion } from 'framer-motion'
import { iconMap } from '@/components/IconMap'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ServiceCardProps {
  service: {
    id: string
    iconName: string
    title: string
    description: string
    features: string[]
  }
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.iconName]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group relative"
    >
      <div className="card-3d bg-white border border-secondary/20 rounded-xl p-6 md:p-8 h-full hover:bg-primary/5 hover:border-primary/50 transition-all duration-300 flex flex-col">
        <div className="flex items-start space-x-4 mb-4 flex-1">
          <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary transition-colors duration-300 flex-shrink-0">
            <Icon size={28} className="text-accent group-hover:text-white transition-colors duration-300" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-secondary mb-2 group-hover:text-primary">
              {service.title}
            </h3>
            <p className="text-secondary/70 text-sm md:text-base mb-4 group-hover:text-secondary/90">
              {service.description}
            </p>
            <ul className="space-y-2">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm text-secondary/80 group-hover:text-secondary/90">
                  <span className="text-primary mt-1">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Link
          href={`/servicii/${service.id}`}
          className="mt-6 flex items-center justify-center space-x-2 text-primary hover:text-accent font-semibold transition-colors duration-300 group/link"
        >
          <span>Află detalii</span>
          <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>
    </motion.div>
  )
}
