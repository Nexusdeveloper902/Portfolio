'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Lightbulb, Sparkles, Brain, CheckCircle, ExternalLink } from 'lucide-react';
import styles from './LudexShowcase.module.css';

export default function LudexShowcase() {
  const { language } = useLanguage();
  const t = useTranslation(language);

  const features = [
    {
      icon: <Lightbulb size={32} />,
      title: t.ludex.features.creativeSpace.title,
      description: t.ludex.features.creativeSpace.description,
    },
    {
      icon: <Sparkles size={32} />,
      title: t.ludex.features.ideaParking.title,
      description: t.ludex.features.ideaParking.description,
      extras: [
        t.ludex.features.ideaParking.smartConvert,
        t.ludex.features.ideaParking.aiSpark,
      ],
    },
    {
      icon: <Brain size={32} />,
      title: t.ludex.features.aiHub.title,
      description: t.ludex.features.aiHub.description,
    },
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
            <h2 className={styles.title}>{t.ludex.title}</h2>
            <p className={styles.tagline}>{t.ludex.tagline}</p>
            <p className={styles.description}>{t.ludex.description}</p>
            <a 
              href="https://ludex-gamma.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.liveLink}
            >
              {t.projects.viewLive} <ExternalLink size={18} />
            </a>
          </div>

          <div className={styles.features}>
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className={styles.featureCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className={styles.iconWrapper}>{feature.icon}</div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDescription}>{feature.description}</p>
                {feature.extras && (
                  <ul className={styles.extrasList}>
                    {feature.extras.map((extra, i) => (
                      <li key={i}>
                        <CheckCircle size={16} />
                        <span>{extra}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            className={styles.taskSystem}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3 className={styles.taskSystemTitle}>{t.ludex.taskSystem.title}</h3>
            <p className={styles.taskSystemDescription}>{t.ludex.taskSystem.description}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
