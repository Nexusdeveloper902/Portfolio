'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Gamepad2, Wand2, Code2 } from 'lucide-react';
import styles from './LightningProjects.module.css';

export default function LightningProjects() {
  const { language } = useLanguage();
  const t = useTranslation(language);

  const unityProjects = [
    {
      icon: <Gamepad2 size={28} />,
      title: t.lightning.unity.shooter.title,
      description: t.lightning.unity.shooter.description,
      tech: ['Unity', 'C#', 'AI'],
    },
    {
      icon: <Wand2 size={28} />,
      title: t.lightning.unity.rpg.title,
      description: t.lightning.unity.rpg.description,
      tech: ['Unity', 'C#', 'Game Design'],
    },
  ];

  const mlProjects = [
    {
      ...t.mlProjects.imageClassifier,
      icon: <Code2 size={24} />,
    },
    {
      ...t.mlProjects.sentimentAnalysis,
      icon: <Code2 size={24} />,
    },
    {
      ...t.mlProjects.timeSeries,
      icon: <Code2 size={24} />,
    },
    {
      ...t.mlProjects.recommender,
      icon: <Code2 size={24} />,
    },
    {
      ...t.mlProjects.objectDetection,
      icon: <Code2 size={24} />,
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
            <h2 className={styles.title}>{t.lightning.title}</h2>
            <p className={styles.subtitle}>{t.lightning.subtitle}</p>
          </div>

          {/* Unity Projects */}
          <div className={styles.unityProjects}>
            {unityProjects.map((project, index) => (
              <motion.div
                key={index}
                className={styles.projectCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className={styles.cardIcon}>{project.icon}</div>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDescription}>{project.description}</p>
                <div className={styles.techTags}>
                  {project.tech.map((tech, i) => (
                    <span key={i} className={styles.tag}>{tech}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* ML Projects */}
          <div className={styles.mlSection}>
            <h3 className={styles.mlTitle}>{t.lightning.ml.sectionTitle}</h3>
            <div className={styles.mlGrid}>
              {mlProjects.map((project, index) => (
                <motion.div
                  key={index}
                  className={styles.mlCard}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className={styles.mlCardHeader}>
                    <div className={styles.mlIcon}>{project.icon}</div>
                    <h4 className={styles.mlCardTitle}>{project.title}</h4>
                  </div>
                  <p className={styles.mlCardDescription}>{project.description}</p>
                  <div className={styles.techTags}>
                    {project.tech.map((tech, i) => (
                      <span key={i} className={styles.tagSmall}>{tech}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
