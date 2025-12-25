import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/contexts/LanguageContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Portfolio | Full-Stack Developer & AI Enthusiast',
  description: 'Portfolio showcasing innovative projects in AI, web development, and creative applications. Featured projects: Ludex (Project Planning Platform) and Sonomatch (AI Music Recommendations).',
  keywords: ['Full-Stack Developer', 'AI', 'Machine Learning', 'Web Development', 'Next.js', 'React', 'TypeScript'],
  authors: [{ name: 'Portfolio' }],
  openGraph: {
    type: 'website',
    title: 'Portfolio | Full-Stack Developer & AI Enthusiast',
    description: 'Innovative projects in AI and web development',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
