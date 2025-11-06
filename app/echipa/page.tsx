import type { Metadata } from 'next'
import TeamMemberCard from '@/components/TeamMemberCard'

export const metadata: Metadata = {
  title: 'Echipă',
  description: 'Cunoaște echipa PETVET: Dr. Ioana Manea și Dr. Cristi Manea. Medici veterinari cu experiență, dedicați sănătății animalelor tale.',
  openGraph: {
    title: 'Echipa Noastră | PETVET Ploiești',
    description: 'Cunoaște medicii veterinari PETVET: Dr. Ioana Manea și Dr. Cristi Manea.',
  },
}

const teamMembers = [
  {
    id: 1,
    name: 'Dr. Ioana Manea',
    role: 'Medic Veterinar',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&q=80',
    specialization: 'Medicină generală veterinară',
    experience: 'Peste 10 ani de experiență în domeniul veterinar',
    description: 'Dr. Ioana Manea este dedicată sănătății animalelor și oferă consultații complete cu multă grijă și profesionalism.',
    education: 'Doctorat în Medicină Veterinară',
    interests: ['Chirurgie veterinară', 'Ecografii', 'Medicină preventivă'],
  },
  {
    id: 2,
    name: 'Dr. Cristi Manea',
    role: 'Medic Veterinar',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&q=80',
    specialization: 'Chirurgie veterinară',
    experience: 'Peste 12 ani de experiență în chirurgie veterinară',
    description: 'Dr. Cristi Manea este specializat în intervenții chirurgicale complexe și oferă tratamente de cea mai înaltă calitate.',
    education: 'Doctorat în Medicină Veterinară',
    interests: ['Chirurgie avansată', 'Traumatologie', 'Oncologie veterinară'],
  },
]

export default function EchipaPage() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Echipă <span className="text-primary">noastră</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto">
            Cunoaște medicii veterinari dedicați care lucrează zilnic pentru sănătatea și bunăstarea animalelor tale. 
            Experiență, profesionalism și multă iubire pentru animale.
          </p>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {teamMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>

        {/* Values Section */}
        <div className="mt-16 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            Valorile <span className="text-primary">noastre</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-4">💚</div>
              <h3 className="text-xl font-semibold mb-2">Grijă</h3>
              <p className="text-white/70">
                Tratăm fiecare animal cu multă grijă și atenție la detalii
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold mb-2">Profesionalism</h3>
              <p className="text-white/70">
                Experiență și cunoștințe actualizate în domeniul veterinar
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="text-xl font-semibold mb-2">Iubire</h3>
              <p className="text-white/70">
                Pasiune autentică pentru animale și pentru munca noastră
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

