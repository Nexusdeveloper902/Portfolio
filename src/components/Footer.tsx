'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { Github, Mail } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  const { language } = useLanguage();
  const t = useTranslation(language);
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.links}>
            <a href="https://github.com/Nexusdeveloper902" target="_blank" rel="noopener noreferrer" className={styles.link}>
              <Github size={24} />
            </a>
            <a href="mailto:jeroperez2011@gmail.com" className={styles.link}>
              <Mail size={24} />
            </a>
          </div>
          
          <div className={styles.info}>
            <p className={styles.copyright}>
              © {currentYear} Portfolio. {t.footer.rights}
            </p>
            <p className={styles.built}>
              {t.footer.builtWith}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
