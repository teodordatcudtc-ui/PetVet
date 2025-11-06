import type { Metadata } from 'next'
import { Calendar } from 'lucide-react'
import ServiceCard from '@/components/ServiceCard'
import { iconMap } from '@/components/IconMap'

export const metadata: Metadata = {
  title: 'Servicii',
  description: 'Servicii complete veterinare PETVET: consultații, vaccinări, chirurgie, ecografii, cosmetica & frizerie, pensiune, farmacie veterinară, pet shop și deplasări la domiciliu.',
  openGraph: {
    title: 'Servicii Veterinare | PETVET Ploiești',
    description: 'Servicii complete veterinare pentru câini și pisici în Ploiești.',
  },
}

const services = [
  {
    id: 'consultatii',
    iconName: 'Stethoscope',
    title: 'Consultații',
    description: 'Oferim consultații veterinare complete pentru diagnosticarea și tratarea problemelor de sănătate ale animalelor tale. Echipa noastră de medici veterinari cu experiență examinează atent fiecare animal și oferă recomandări personalizate pentru îngrijirea optimă.',
    features: [
      'Consultații generale și specializate',
      'Diagnostic clinic complet',
      'Planuri de tratament personalizate',
      'Consiliere pentru îngrijirea animalelor',
    ],
  },
  {
    id: 'vaccinari',
    iconName: 'Syringe',
    title: 'Vaccinări',
    description: 'Programe de vaccinare personalizate pentru protejarea animalelor tale împotriva bolilor comune. Respectăm calendarul de vaccinare recomandat și adaptăm programul în funcție de nevoile specifice ale fiecărui animal.',
    features: [
      'Programe de vaccinare personalizate',
      'Vaccinuri de calitate',
      'Conservarea corectă a vaccinurilor',
      'Documentație completă',
    ],
  },
  {
    id: 'chirurgie',
    iconName: 'Scissors',
    title: 'Chirurgie',
    description: 'Intervenții chirurgicale efectuate cu echipament modern și tehnici avansate. Sala noastră de operații este dotată cu tehnologie de ultimă generație pentru a asigura cele mai bune rezultate.',
    features: [
      'Chirurgie generală și specializată',
      'Echipament modern și steril',
      'Anestezie sigură',
      'Monitorizare post-operatorie',
    ],
  },
  {
    id: 'ecografii',
    iconName: 'Camera',
    title: 'Ecografii',
    description: 'Ecografii de diagnostic pentru monitorizarea sănătății animalelor tale. Tehnologia modernă ne permite să identificăm probleme de sănătate în stadiile incipiente.',
    features: [
      'Ecografii de diagnostic',
      'Monitorizare sarcină',
      'Evaluare organe interne',
      'Rapoarte detaliate',
    ],
  },
  {
    id: 'cosmetica',
    iconName: 'ScissorsIcon',
    title: 'Cosmetica & Frizerie',
    description: 'Servicii profesionale de grooming pentru câini și pisici. Echipa noastră de frizeri veterinari oferă servicii complete de îngrijire, inclusiv tuns, spălare, tăiere gheare și curățare urechi.',
    features: [
      'Tuns și styling',
      'Spălare și uscare profesională',
      'Tăiere gheare',
      'Curățare urechi și dinți',
    ],
  },
  {
    id: 'pensiune',
    iconName: 'Home',
    title: 'Pensiune',
    description: 'Pensiune sigură și confortabilă pentru animalele tale când ești în vacanță sau plecat. Oferim un mediu curat, sigur și plin de atenție pentru animalele tale.',
    features: [
      'Spații confortabile și curate',
      'Supraveghere 24/7',
      'Alimentație personalizată',
      'Jocuri și activități',
    ],
  },
  {
    id: 'farmacie',
    iconName: 'Pill',
    title: 'Farmacie Veterinară',
    description: 'Medicamente și produse veterinare de calitate pentru tratarea și îngrijirea animalelor tale. Păstrăm un stoc variat de medicamente și suplimente nutritionale.',
    features: [
      'Medicamente veterinare autorizate',
      'Suplimente nutritionale',
      'Produse de îngrijire',
      'Consiliere farmaceutică',
    ],
  },
  {
    id: 'petshop',
    iconName: 'ShoppingBag',
    title: 'Pet Shop',
    description: 'Produse și accesorii de calitate pentru animalele de companie. De la hrană premium la jucării și accesorii, găsești tot ce ai nevoie pentru animalul tău.',
    features: [
      'Hrană premium pentru câini și pisici',
      'Jucării și accesorii',
      'Produse de îngrijire',
      'Consiliere pentru alegerea produselor',
    ],
  },
  {
    id: 'deplasari',
    iconName: 'Car',
    title: 'Deplasări la Domiciliu',
    description: 'Servicii veterinare la domiciliu pentru confortul tău și al animalului tău. Oferim consultații, vaccinări și alte servicii la domiciliu.',
    features: [
      'Consultații la domiciliu',
      'Vaccinări la domiciliu',
      'Tratamente la domiciliu',
      'Programări flexibile',
    ],
  },
]

export default function ServiciiPage() {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-gradient-to-b from-white via-white to-secondary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-secondary">
            Serviciile <span className="text-primary">noastre</span>
          </h1>
          <p className="text-secondary/70 text-lg md:text-xl max-w-3xl mx-auto">
            Oferim o gamă completă de servicii veterinare pentru sănătatea și bunăstarea animalelor tale. 
            Fiecare serviciu este oferit cu profesionalism, grijă și dedicare.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 bg-white border border-secondary/20 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-secondary">
            Ai nevoie de un serviciu?
          </h2>
          <p className="text-secondary/70 text-lg mb-8 max-w-2xl mx-auto">
            Programează o consultație sau contactează-ne pentru mai multe informații despre serviciile noastre.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:0244529371"
              className="flex items-center space-x-2 px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/50"
            >
              <Calendar size={20} />
              <span>Programează acum</span>
            </a>
            <a
              href="/contact"
              className="flex items-center space-x-2 px-8 py-4 bg-secondary/5 hover:bg-secondary/10 text-secondary font-semibold rounded-lg text-lg border border-secondary/20 transition-all duration-300"
            >
              <span>Contactează-ne</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

