'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './Navigation.module.css';

export default function Navigation() {
  const { language, toggleLanguage } = useLanguage();
  const t = useTranslation(language);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      className={styles.nav}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoText}>Portfolio</span>
        </div>
        
        <div className={styles.links}>
          <button onClick={() => scrollToSection('projects')} className={styles.link}>
            {t.nav.projects}
          </button>
          <button onClick={() => scrollToSection('lightning')} className={styles.link}>
            {t.nav.lightning}
          </button>
          
          <button onClick={toggleLanguage} className={styles.langToggle}>
            <Globe size={18} />
            <span>{language === 'en' ? 'ES' : 'EN'}</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
