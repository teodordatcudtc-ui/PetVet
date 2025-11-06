'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface TeamMember {
  id: number
  name: string
  role: string
  image: string
  specialization: string
  experience: string
  description: string
  education: string
  interests: string[]
}

interface TeamMemberCardProps {
  member: TeamMember
}

export default function TeamMemberCard({ member }: TeamMemberCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative h-[500px]"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div
        className="relative w-full h-full"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          transition: 'transform 0.7s',
        }}
      >
        {/* Front of card */}
        <div
          className="absolute inset-0 rounded-xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(0deg)',
          }}
        >
          <div className="relative h-full flex flex-col">
            <div className="relative h-64 bg-white flex items-center justify-center">
              <div className="text-secondary/30 text-6xl font-bold">
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
            <div className="flex-1 p-6 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
              <p className="text-accent font-semibold mb-4">{member.role}</p>
              <p className="text-white/70 text-sm">{member.specialization}</p>
              <p className="text-white/60 text-xs mt-2">{member.experience}</p>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div
          className="absolute inset-0 rounded-xl overflow-hidden bg-primary/20 backdrop-blur-sm border border-primary/50 p-6 flex flex-col justify-center"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <h3 className="text-2xl font-bold text-white mb-4">{member.name}</h3>
          <p className="text-white/90 mb-4">{member.description}</p>
          <div className="mb-4">
            <p className="text-white/80 text-sm mb-2">
              <strong className="text-white">Educație:</strong> {member.education}
            </p>
            <p className="text-white/80 text-sm">
              <strong className="text-white">Experiență:</strong> {member.experience}
            </p>
          </div>
          <div>
            <p className="text-white font-semibold mb-2 text-sm">Interese:</p>
            <div className="flex flex-wrap gap-2">
              {member.interests.map((interest, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-white/10 rounded-full text-white/90 text-xs"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

    </motion.div>
  )
}

