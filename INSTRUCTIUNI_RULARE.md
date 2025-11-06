# 📋 Instrucțiuni de Rulare - PETVET Website

## 🚀 Pași pentru a porni site-ul

### 1. Instalează dependențele

Deschide terminalul în directorul proiectului și rulează:

```bash
npm install
```

Această comandă va instala toate dependențele necesare:
- Next.js 14
- React 18
- TypeScript
- TailwindCSS
- Framer Motion (pentru animații)
- Lucide React (pentru iconițe)

### 2. Rulează serverul de dezvoltare

După ce dependențele sunt instalate, rulează:

```bash
npm run dev
```

Site-ul va fi disponibil la adresa: **http://localhost:3000**

### 3. Build pentru producție (opțional)

Pentru a crea o versiune optimizată pentru producție:

```bash
npm run build
npm start
```

## 📁 Structura Proiectului

```
petvet/
├── app/                    # Paginile principale (Next.js App Router)
│   ├── page.tsx           # Pagina Home
│   ├── servicii/          # Pagina Servicii
│   ├── echipa/            # Pagina Echipă
│   ├── galerie/           # Pagina Galerie
│   ├── contact/            # Pagina Contact
│   ├── layout.tsx          # Layout principal cu SEO
│   └── globals.css         # Stiluri globale
├── components/             # Componente reutilizabile
│   ├── Navbar.tsx         # Bara de navigare
│   ├── Footer.tsx         # Footer
│   ├── Hero.tsx           # Hero section
│   ├── ServicesPreview.tsx
│   ├── QuickActions.tsx
│   ├── Testimonials.tsx
│   ├── ServiceCard.tsx
│   └── TeamMemberCard.tsx
├── public/                 # Fișiere statice
│   ├── favicon.ico
│   └── site.webmanifest
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## 🎨 Caracteristici Implementate

✅ **Design Premium & Profesional**
- Culori: #a21b1e (roșu), #292a2c (gri închis), #9d9050 (auriu)
- Font modern (Poppins/Inter)
- Animații subtile cu Framer Motion

✅ **Paginile Site-ului**
- **Home**: Hero section impresionantă, preview servicii, acțiuni rapide, testimoniale
- **Servicii**: 9 servicii prezentate cu carduri 3D interactive
- **Echipă**: Flip cards pentru medici (Dr. Ioana Manea & Dr. Cristi Manea)
- **Galerie**: Grid modern cu lightbox și filtre pe categorii
- **Contact**: Formular, informații contact, hartă Google Maps

✅ **SEO Optimizat**
- Meta tags complete pentru fiecare pagină
- Open Graph tags
- Structured Data (JSON-LD)
- Sitemap-ready
- Optimizat pentru Google

✅ **Responsive Design**
- Complet optimizat pentru mobile, tablet și desktop
- Navbar adaptiv cu meniu mobil
- Grid-uri responsive
- Imagini optimizate cu next/image

✅ **Funcționalități Speciale**
- Hero section cu background blurat
- Carduri 3D pentru servicii
- Flip cards pentru echipă
- Testimoniale cu slider automat
- Galerie cu lightbox
- Formular de contact cu validare
- Butoane click-to-call pentru telefon
- Navbar animat la scroll

## 📝 Note Importante

1. **Imagini**: Imaginile din galerie folosesc placeholder-uri de la Unsplash. În producție, înlocuiește-le cu imagini reale ale cabinetului.

2. **Video Hero**: Secțiunea Hero este configurată să folosească o imagine de background. Dacă ai un video, de-comentează secțiunea video din `components/Hero.tsx` și adaugă fișierul `public/hero-video.mp4`.

3. **Formular Contact**: Formularul de contact simulează trimiterea. Pentru funcționalitate reală, conectează-l la un serviciu de email (ex: EmailJS, SendGrid, API route Next.js).

4. **Social Media**: Link-urile către Facebook și Instagram sunt placeholder-uri. Actualizează-le cu link-urile reale.

5. **Google Verification**: În `app/layout.tsx`, actualizează codul de verificare Google dacă este necesar.

## 🔧 Comenzi Disponibile

- `npm install` - Instalează dependențele
- `npm run dev` - Rulează serverul de dezvoltare
- `npm run build` - Creează build pentru producție
- `npm start` - Rulează build-ul de producție
- `npm run lint` - Rulează linter-ul

## 📞 Informații Contact

**PETVET**
- Adresă: Str. Gheorghe Grigore Cantacuzino 207, Bl. 156F, Ploiești
- Telefon programări: 0244 529 371
- Telefon urgențe NON STOP: 0744 656 779
- Program: Luni–Vineri: 08:00–19:00 | Sâmbătă: 08:00–16:00 | Duminică: 08:00–12:00

## ✨ Gata de Folosit!

După ce rulezi `npm install` și `npm run dev`, site-ul este complet funcțional și gata de utilizare!

