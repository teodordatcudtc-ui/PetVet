'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, Users, Phone, MapPin } from 'lucide-react'

const actions = [
  {
    icon: Calendar,
    title: 'Programează o consultație',
    description: 'Rezervă o programare online sau telefonic',
    href: '/contact',
    color: 'primary',
  },
  {
    icon: Users,
    title: 'Cunoaște echipa',
    description: 'Întâlnește medicii noștri veterinari',
    href: '/echipa',
    color: 'accent',
  },
  {
    icon: Phone,
    title: 'Urgențe NON STOP',
    description: 'Sună la 0744 656 779 pentru urgențe',
    href: 'tel:0744656779',
    color: 'primary',
  },
  {
    icon: MapPin,
    title: 'Vizitează-ne',
    description: 'Str. Gheorghe Grigore Cantacuzino 207, Bl. 156F',
    href: '/contact',
    color: 'accent',
  },
]

export default function QuickActions() {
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
            Acțiuni <span className="text-primary">rapide</span>
          </h2>
          <p className="text-secondary/70 text-lg max-w-2xl mx-auto">
            Găsește rapid ceea ce cauți
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {actions.map((action, index) => {
            const Icon = action.icon
            const isExternal = action.href.startsWith('tel:')
            const Component = isExternal ? 'a' : Link
            const props = isExternal
              ? { href: action.href }
              : { href: action.href }

            return (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Component
                  {...props}
                  className="group block bg-secondary/5 border border-secondary/20 rounded-xl p-6 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 h-full"
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className={`p-4 rounded-full transition-colors duration-300 ${
                      action.color === 'primary' 
                        ? 'bg-primary/10 group-hover:bg-primary' 
                        : 'bg-accent/10 group-hover:bg-accent'
                    }`}>
                      <Icon size={32} className={`transition-colors duration-300 ${
                        action.color === 'primary'
                          ? 'text-primary group-hover:text-white'
                          : 'text-accent group-hover:text-white'
                      }`} />
                    </div>
                    <h3 className="text-lg font-semibold text-secondary group-hover:text-primary">
                      {action.title}
                    </h3>
                    <p className="text-secondary/70 text-sm group-hover:text-secondary/90">
                      {action.description}
                    </p>
                  </div>
                </Component>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

