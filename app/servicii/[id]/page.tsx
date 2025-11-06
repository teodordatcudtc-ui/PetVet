import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { iconMap } from '@/components/IconMap'
import Link from 'next/link'
import { ArrowLeft, Calendar } from 'lucide-react'

const servicesData: Record<string, {
  id: string
  iconName: string
  title: string
  description: string
  fullDescription: string
  features: string[]
  additionalInfo?: string[]
}> = {
  consultatii: {
    id: 'consultatii',
    iconName: 'Stethoscope',
    title: 'Consultații',
    description: 'Consultații veterinare complete pentru diagnostic și tratament.',
    fullDescription: 'Oferim consultații veterinare complete și profesionale pentru diagnosticarea și tratarea problemelor de sănătate ale animalelor tale. Echipa noastră de medici veterinari cu experiență examinează atent fiecare animal și oferă recomandări personalizate pentru îngrijirea optimă.',
    features: [
      'Consultații generale și specializate',
      'Diagnostic clinic complet',
      'Planuri de tratament personalizate',
      'Consiliere pentru îngrijirea animalelor',
    ],
    additionalInfo: [
      'Consultațiile includ examinare fizică completă',
      'Evaluare comportamentală',
      'Recomandări pentru dieta optimă',
      'Planuri de urmărire pentru monitorizarea progresului',
    ],
  },
  vaccinari: {
    id: 'vaccinari',
    iconName: 'Syringe',
    title: 'Vaccinări',
    description: 'Programe de vaccinare personalizate pentru sănătatea animalului tău.',
    fullDescription: 'Programe de vaccinare personalizate pentru protejarea animalelor tale împotriva bolilor comune. Respectăm calendarul de vaccinare recomandat și adaptăm programul în funcție de nevoile specifice ale fiecărui animal, vârsta și stilul de viață.',
    features: [
      'Programe de vaccinare personalizate',
      'Vaccinuri de calitate',
      'Conservarea corectă a vaccinurilor',
      'Documentație completă',
    ],
    additionalInfo: [
      'Vaccinări pentru câini și pisici',
      'Calendar personalizat de vaccinare',
      'Carnet de vaccinare digital',
      'Consiliere pentru protecție optimă',
    ],
  },
  chirurgie: {
    id: 'chirurgie',
    iconName: 'Scissors',
    title: 'Chirurgie',
    description: 'Intervenții chirurgicale efectuate cu echipament modern și experiență.',
    fullDescription: 'Intervenții chirurgicale efectuate cu echipament modern și tehnici avansate. Sala noastră de operații este dotată cu tehnologie de ultimă generație pentru a asigura cele mai bune rezultate. Oferim intervenții chirurgicale generale și specializate, cu monitorizare constantă și îngrijire post-operatorie completă.',
    features: [
      'Chirurgie generală și specializată',
      'Echipament modern și steril',
      'Anestezie sigură',
      'Monitorizare post-operatorie',
    ],
    additionalInfo: [
      'Sterilizare și castrare',
      'Chirurgie dentară',
      'Chirurgie de urgență',
      'Reabilitare post-operatorie',
    ],
  },
  ecografii: {
    id: 'ecografii',
    iconName: 'Camera',
    title: 'Ecografii',
    description: 'Ecografii de diagnostic pentru monitorizarea sănătății.',
    fullDescription: 'Ecografii de diagnostic pentru monitorizarea sănătății animalelor tale. Tehnologia modernă ne permite să identificăm probleme de sănătate în stadiile incipiente, să monitorizăm sarcinile și să evaluăm organele interne cu precizie maximă.',
    features: [
      'Ecografii de diagnostic',
      'Monitorizare sarcină',
      'Evaluare organe interne',
      'Rapoarte detaliate',
    ],
    additionalInfo: [
      'Ecografii abdominale',
      'Ecografii cardiace',
      'Monitorizare sarcină',
      'Rapoarte imagistice detaliate',
    ],
  },
  cosmetica: {
    id: 'cosmetica',
    iconName: 'ScissorsIcon',
    title: 'Cosmetica & Frizerie',
    description: 'Servicii profesionale de grooming pentru câini și pisici.',
    fullDescription: 'Servicii profesionale de grooming pentru câini și pisici. Echipa noastră de frizeri veterinari oferă servicii complete de îngrijire, inclusiv tuns, spălare, tăiere gheare și curățare urechi. Folosim produse de calitate și tehnici profesionale pentru a asigura că animalul tău arată și se simte excelent.',
    features: [
      'Tuns și styling',
      'Spălare și uscare profesională',
      'Tăiere gheare',
      'Curățare urechi și dinți',
    ],
    additionalInfo: [
      'Tunsuri personalizate după rasă',
      'Produse premium pentru îngrijire',
      'Servicii de spa pentru animale',
      'Consiliere pentru îngrijirea zilnică',
    ],
  },
  pensiune: {
    id: 'pensiune',
    iconName: 'Home',
    title: 'Pensiune',
    description: 'Pensiune sigură și confortabilă pentru animalele tale.',
    fullDescription: 'Pensiune sigură și confortabilă pentru animalele tale când ești în vacanță sau plecat. Oferim un mediu curat, sigur și plin de atenție pentru animalele tale. Fiecare animal primește îngrijire personalizată, alimentație corespunzătoare și activități potrivite pentru nevoile sale.',
    features: [
      'Spații confortabile și curate',
      'Supraveghere 24/7',
      'Alimentație personalizată',
      'Jocuri și activități',
    ],
    additionalInfo: [
      'Spații separate pentru câini și pisici',
      'Curte exterioară pentru exerciții',
      'Update-uri zilnice pentru proprietari',
      'Servicii medicale disponibile',
    ],
  },
  farmacie: {
    id: 'farmacie',
    iconName: 'Pill',
    title: 'Farmacie Veterinară',
    description: 'Medicamente și produse veterinare de calitate.',
    fullDescription: 'Medicamente și produse veterinare de calitate pentru tratarea și îngrijirea animalelor tale. Păstrăm un stoc variat de medicamente și suplimente nutritionale, toate autorizate și de cea mai bună calitate. Oferim consiliere farmaceutică pentru a te ajuta să alegi produsele potrivite.',
    features: [
      'Medicamente veterinare autorizate',
      'Suplimente nutritionale',
      'Produse de îngrijire',
      'Consiliere farmaceutică',
    ],
    additionalInfo: [
      'Medicamente pe prescripție',
      'Suplimente pentru sănătate',
      'Produse antiparazitare',
      'Consiliere pentru administrare',
    ],
  },
  petshop: {
    id: 'petshop',
    iconName: 'ShoppingBag',
    title: 'Pet Shop',
    description: 'Produse și accesorii pentru animalele de companie.',
    fullDescription: 'Produse și accesorii de calitate pentru animalele de companie. De la hrană premium la jucării și accesorii, găsești tot ce ai nevoie pentru animalul tău. Oferim consiliere pentru alegerea produselor potrivite și avem o gamă variată de produse de la branduri de încredere.',
    features: [
      'Hrană premium pentru câini și pisici',
      'Jucării și accesorii',
      'Produse de îngrijire',
      'Consiliere pentru alegerea produselor',
    ],
    additionalInfo: [
      'Hrană uscată și umedă premium',
      'Jucării interactive',
      'Accesorii pentru plimbare',
      'Produse de igienă și îngrijire',
    ],
  },
  deplasari: {
    id: 'deplasari',
    iconName: 'Car',
    title: 'Deplasări la Domiciliu',
    description: 'Servicii veterinare la domiciliu pentru confortul tău.',
    fullDescription: 'Servicii veterinare la domiciliu pentru confortul tău și al animalului tău. Oferim consultații, vaccinări și alte servicii la domiciliu, permițându-ți să eviți stresul transportului și să oferi animalului tău un mediu familiar și relaxat pentru consultații.',
    features: [
      'Consultații la domiciliu',
      'Vaccinări la domiciliu',
      'Tratamente la domiciliu',
      'Programări flexibile',
    ],
    additionalInfo: [
      'Servicii complete la domiciliu',
      'Echipament portabil modern',
      'Programări flexibile',
      'Ideal pentru animale stresate sau imobile',
    ],
  },
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const service = servicesData[params.id]
  
  if (!service) {
    return {
      title: 'Serviciu negăsit',
    }
  }

  return {
    title: service.title,
    description: service.fullDescription,
  }
}

export default function ServiceDetailPage({ params }: { params: { id: string } }) {
  const service = servicesData[params.id]

  if (!service) {
    notFound()
  }

  const Icon = iconMap[service.iconName]

  return (
    <div className="pt-32 pb-20 min-h-screen bg-gradient-to-b from-white via-white to-secondary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/servicii"
          className="inline-flex items-center space-x-2 text-secondary/70 hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Înapoi la servicii</span>
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center space-x-4 mb-6">
            <div className="p-4 bg-primary/10 rounded-lg">
              <Icon size={40} className="text-accent" />
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-secondary mb-2">
                {service.title}
              </h1>
            </div>
          </div>
          <p className="text-lg md:text-xl text-secondary/70 max-w-3xl">
            {service.fullDescription}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border border-secondary/20 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-secondary mb-4">Caracteristici principale</h2>
            <ul className="space-y-3">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-primary mt-1">✓</span>
                  <span className="text-secondary/80">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {service.additionalInfo && (
            <div className="bg-white border border-secondary/20 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-secondary mb-4">Informații suplimentare</h2>
              <ul className="space-y-3">
                {service.additionalInfo.map((info, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="text-accent mt-1">•</span>
                    <span className="text-secondary/80">{info}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="bg-primary/10 border border-primary/20 rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-secondary">
            Ai nevoie de acest serviciu?
          </h2>
          <p className="text-secondary/70 text-lg mb-8 max-w-2xl mx-auto">
            Programează o consultație sau contactează-ne pentru mai multe informații.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:0244529371"
              className="flex items-center space-x-2 px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/50"
            >
              <Calendar size={20} />
              <span>Programează acum</span>
            </a>
            <Link
              href="/contact"
              className="flex items-center space-x-2 px-8 py-4 bg-white hover:bg-secondary/5 text-secondary font-semibold rounded-lg text-lg border border-secondary/20 transition-all duration-300"
            >
              <span>Contactează-ne</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

