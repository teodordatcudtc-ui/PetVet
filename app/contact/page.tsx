'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, Calendar } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', phone: '', message: '' })
      
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    }, 1000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Contactează<span className="text-primary">-ne</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto">
            Suntem aici pentru tine și pentru animalele tale. Contactează-ne pentru programări, întrebări sau urgențe.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Informații <span className="text-primary">contact</span>
              </h2>
              
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <MapPin className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Adresă</h3>
                    <p className="text-white/70">
                      Str. Gheorghe Grigore Cantacuzino 207, Bl. 156F<br />
                      Ploiești, România
                    </p>
                  </div>
                </div>

                {/* Phone - Programări */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Phone className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Telefon Programări</h3>
                    <a
                      href="tel:0244529371"
                      className="text-primary hover:text-accent transition-colors text-lg font-medium"
                    >
                      0244 529 371
                    </a>
                  </div>
                </div>

                {/* Phone - Urgențe */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Phone className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Urgențe NON STOP</h3>
                    <a
                      href="tel:0744656779"
                      className="text-primary hover:text-accent transition-colors text-lg font-medium"
                    >
                      0744 656 779
                    </a>
                    <p className="text-white/60 text-sm mt-1">Disponibil 24/7</p>
                  </div>
                </div>

                {/* Program */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Clock className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">Program</h3>
                    <div className="text-white/70 space-y-1 text-sm">
                      <p><strong className="text-white">Luni–Vineri:</strong> 08:00–19:00</p>
                      <p><strong className="text-white">Sâmbătă:</strong> 08:00–16:00</p>
                      <p><strong className="text-white">Duminică:</strong> 08:00–12:00</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6"
            >
              <h3 className="text-xl font-semibold mb-4">Acțiuni rapide</h3>
              <div className="space-y-3">
                <a
                  href="tel:0244529371"
                  className="flex items-center space-x-3 w-full bg-primary hover:bg-primary/90 text-white px-4 py-3 rounded-lg transition-all duration-300"
                >
                  <Calendar size={20} />
                  <span>Programează o consultație</span>
                </a>
                <a
                  href="tel:0744656779"
                  className="flex items-center space-x-3 w-full bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-lg border border-white/20 transition-all duration-300"
                >
                  <Phone size={20} />
                  <span>Sună pentru urgențe</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 md:p-8"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              Trimite un <span className="text-primary">mesaj</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-medium mb-2">
                  Nume complet *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Introdu numele tău"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="email@exemplu.ro"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-white font-medium mb-2">
                  Telefon
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="07XX XXX XXX"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  Mesaj *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                  placeholder="Scrie mesajul tău aici..."
                />
              </div>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400">
                  Mesajul tău a fost trimis cu succes! Vom reveni în cel mai scurt timp.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400">
                  A apărut o eroare. Te rugăm să încerci din nou sau să ne suni direct.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-4 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <Send size={20} />
                <span>{isSubmitting ? 'Se trimite...' : 'Trimite mesajul'}</span>
              </button>
            </form>
          </motion.div>
        </div>

        {/* Google Maps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="rounded-xl overflow-hidden border border-white/10"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d93007.41447310541!2d25.97375044982474!3d44.95078019325825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b2499d1a4ce9e9%3A0x4bdc24df1a20d45b!2sPETVET!5e0!3m2!1sen!2sro!4v1762426658708!5m2!1sen!2sro"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
            title="Locația cabinetului veterinar PETVET"
          />
        </motion.div>
      </div>
    </div>
  )
}

