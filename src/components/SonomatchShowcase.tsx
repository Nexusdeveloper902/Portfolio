'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Music, Waves, TrendingUp, ExternalLink } from 'lucide-react';
import styles from './SonomatchShowcase.module.css';

export default function SonomatchShowcase() {
  const { language } = useLanguage();
  const t = useTranslation(language);

  const steps = [
    { icon: <Music size={28} />, text: t.sonomatch.howItWorks.step1 },
    { icon: <Waves size={28} />, text: t.sonomatch.howItWorks.step2 },
    { icon: <TrendingUp size={28} />, text: t.sonomatch.howItWorks.step3 },
  ];

  const techPoints = [
    t.sonomatch.technology.embeddings,
    t.sonomatch.technology.clustering,
    t.sonomatch.technology.output,
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.header}>
            <h2 className={styles.title}>{t.sonomatch.title}</h2>
            <p className={styles.tagline}>{t.sonomatch.tagline}</p>
            <p className={styles.description}>{t.sonomatch.description}</p>
            <a 
              href="https://sonomatch.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.liveLink}
            >
              {t.projects.viewLive} <ExternalLink size={18} />
            </a>
          </div>

          <div className={styles.content}>
            <motion.div 
              className={styles.howItWorks}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className={styles.sectionTitle}>{t.sonomatch.howItWorks.title}</h3>
              <div className={styles.steps}>
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    className={styles.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <div className={styles.stepNumber}>{index + 1}</div>
                    <div className={styles.stepIcon}>{step.icon}</div>
                    <p className={styles.stepText}>{step.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className={styles.technology}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <h3 className={styles.sectionTitle}>{t.sonomatch.technology.title}</h3>
              <div className={styles.techList}>
                {techPoints.map((point, index) => (
                  <motion.div
                    key={index}
                    className={styles.techPoint}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <div className={styles.bullet}></div>
                    <p>{point}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
