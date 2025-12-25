# Portfolio Web Application

A modern, bilingual portfolio showcasing technical projects with a focus on AI and web development.

## Features

- 🌐 **Bilingual Support**: Full Spanish and English translations with language toggle
- 🎨 **Modern Design**: Clean, professional aesthetic with smooth animations
- 📱 **Responsive**: Mobile-first design that works on all devices
- ⚡ **Fast**: Optimized for performance with Next.js 14
- 🔍 **SEO Optimized**: Comprehensive meta tags and sitemap

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd Portfolio
```

2. Install dependencies

```bash
npm install
```

3. Run the development server

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

```bash
npm run build
npm start
```

## Deployment to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

Alternatively, use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Project Structure

```
Portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout with metadata
│   │   ├── page.tsx         # Main page
│   │   └── globals.css      # Global styles
│   ├── components/
│   │   ├── Navigation.tsx   # Navigation bar
│   │   ├── Hero.tsx         # Hero section
│   │   ├── LudexShowcase.tsx
│   │   ├── SonomatchShowcase.tsx
│   │   ├── LightningProjects.tsx
│   │   └── Footer.tsx
│   ├── contexts/
│   │   └── LanguageContext.tsx  # Language state management
│   └── lib/
│       └── i18n.ts          # Translation system
├── public/
│   ├── robots.txt
│   └── sitemap.xml
└── package.json
```

## Featured Projects

### Ludex

A comprehensive project planning platform for creative workflows, featuring:

- Creative Space: Infinite canvas for visual thinking
- Idea Parking Lot: Store and convert raw ideas
- AI Hub: Context-aware AI assistance

### Sonomatch

AI-powered music recommendation system using:

- Vector embeddings for semantic similarity
- CatBoost classifier for genre clustering
- Top 10 similar song recommendations

## Customization

### Update Personal Information

1. Edit social links in `src/components/Footer.tsx`
2. Update metadata in `src/app/layout.tsx`
3. Modify translations in `src/lib/i18n.ts`

### Add More Projects

Add project data to the translation files in `src/lib/i18n.ts` and create corresponding components.

## License

All rights reserved.
