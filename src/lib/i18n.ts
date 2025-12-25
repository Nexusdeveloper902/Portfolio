export type Language = 'en' | 'es';

export interface Translations {
  nav: {
    projects: string;
    lightning: string;
    contact: string;
  };
  hero: {
    greeting: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  projects: {
    featured: string;
    viewLive: string;
    technologies: string;
  };
  ludex: {
    title: string;
    tagline: string;
    description: string;
    features: {
      creativeSpace: {
        title: string;
        description: string;
      };
      ideaParking: {
        title: string;
        description: string;
        smartConvert: string;
        aiSpark: string;
      };
      aiHub: {
        title: string;
        description: string;
      };
    };
    taskSystem: {
      title: string;
      description: string;
    };
  };
  sonomatch: {
    title: string;
    tagline: string;
    description: string;
    howItWorks: {
      title: string;
      step1: string;
      step2: string;
      step3: string;
    };
    technology: {
      title: string;
      embeddings: string;
      clustering: string;
      output: string;
    };
  };
  lightning: {
    title: string;
    subtitle: string;
    unity: {
      shooter: {
        title: string;
        description: string;
      };
      rpg: {
        title: string;
        description: string;
      };
    };
    ml: {
      sectionTitle: string;
    };
  };
  mlProjects: {
    imageClassifier: {
      title: string;
      description: string;
      tech: string[];
    };
    sentimentAnalysis: {
      title: string;
      description: string;
      tech: string[];
    };
    timeSeries: {
      title: string;
      description: string;
      tech: string[];
    };
    recommender: {
      title: string;
      description: string;
      tech: string[];
    };
    objectDetection: {
      title: string;
      description: string;
      tech: string[];
    };
  };
  footer: {
    rights: string;
    builtWith: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      projects: 'Projects',
      lightning: 'More',
      contact: 'Contact',
    },
    hero: {
      greeting: 'Hi, I\'m',
      title: 'Full-Stack Developer & AI Enthusiast',
      subtitle: 'Building intelligent applications that solve real problems',
      cta: 'View Projects',
    },
    projects: {
      featured: 'Featured Projects',
      viewLive: 'View Live',
      technologies: 'Technologies',
    },
    ludex: {
      title: 'Ludex',
      tagline: 'Project Planning & Creativity Platform',
      description: 'A comprehensive project planning application designed for creative workflows, combining structured task management with free-form ideation.',
      features: {
        creativeSpace: {
          title: 'Creative Space',
          description: 'Infinite canvas for visual thinking. Create and connect nodes (text, images, videos) with conceptual links like "inspire", "tension", and "similar" to map ideas freely.',
        },
        ideaParking: {
          title: 'Idea Parking Lot',
          description: 'Store raw, unstructured ideas that aren\'t ready for implementation yet.',
          smartConvert: 'Smart Convert: Transform one idea into ~5 structured tasks automatically',
          aiSpark: 'AI Spark Engine: Generate new ideas using all project context',
        },
        aiHub: {
          title: 'AI Hub',
          description: 'Describe what you want to create, and the system uses project context to automatically generate tasks, notes, and ideas. Example: "I want to make a game inspired by The Hunger Games with survival mechanics"',
        },
      },
      taskSystem: {
        title: 'Smart Task Management',
        description: 'Tasks with priority and energy levels, linkable to milestones. Milestones can have specific dates and connect to multiple tasks.',
      },
    },
    sonomatch: {
      title: 'Sonomatch',
      tagline: 'AI Music Recommendation System',
      description: 'An AI-powered music discovery tool that finds semantically similar songs using vector embeddings and machine learning.',
      howItWorks: {
        title: 'How It Works',
        step1: 'Input any song',
        step2: 'Extract genre and 30-second audio preview',
        step3: 'Convert to vector embeddings for semantic similarity',
      },
      technology: {
        title: 'Technology',
        embeddings: 'Vector embeddings represent semantic similarity between songs',
        clustering: 'CatBoost classifier clusters songs into byte-based genre clusters (e.g., "Dreamer Rock")',
        output: 'Returns Top 10 most similar songs based on semantic meaning, not just genre tags',
      },
    },
    lightning: {
      title: 'Lightning Projects',
      subtitle: 'Quick experiments and learning projects',
      unity: {
        shooter: {
          title: 'Top-Down Shooter',
          description: 'Fast-paced action game built in Unity with enemy AI and power-up systems',
        },
        rpg: {
          title: 'Spell-Based RPG',
          description: 'Turn-based RPG featuring a dynamic spell-casting system and elemental mechanics',
        },
      },
      ml: {
        sectionTitle: 'Machine Learning Experiments',
      },
    },
    mlProjects: {
      imageClassifier: {
        title: 'Image Classification CNN',
        description: 'Convolutional neural network for multi-class image classification using transfer learning with ResNet50',
        tech: ['TensorFlow', 'Keras', 'OpenCV', 'NumPy'],
      },
      sentimentAnalysis: {
        title: 'Sentiment Analysis NLP',
        description: 'Natural language processing model for sentiment classification using BERT embeddings and fine-tuning',
        tech: ['PyTorch', 'Transformers', 'NLTK', 'Pandas'],
      },
      timeSeries: {
        title: 'Time Series Forecasting',
        description: 'LSTM-based model for predicting stock prices and analyzing temporal patterns',
        tech: ['TensorFlow', 'Scikit-learn', 'Matplotlib', 'Pandas'],
      },
      recommender: {
        title: 'Collaborative Filtering',
        description: 'Movie recommendation system using matrix factorization and user-item interactions',
        tech: ['Scikit-learn', 'Surprise', 'NumPy', 'Pandas'],
      },
      objectDetection: {
        title: 'Object Detection YOLO',
        description: 'Real-time object detection system using YOLOv5 for identifying multiple objects in video streams',
        tech: ['PyTorch', 'YOLOv5', 'OpenCV', 'Albumentations'],
      },
    },
    footer: {
      rights: 'All rights reserved',
      builtWith: 'Built with Next.js',
    },
  },
  es: {
    nav: {
      projects: 'Proyectos',
      lightning: 'Más',
      contact: 'Contacto',
    },
    hero: {
      greeting: 'Hola, soy',
      title: 'Desarrollador Full-Stack y Entusiasta de IA',
      subtitle: 'Construyendo aplicaciones inteligentes que resuelven problemas reales',
      cta: 'Ver Proyectos',
    },
    projects: {
      featured: 'Proyectos Destacados',
      viewLive: 'Ver en Vivo',
      technologies: 'Tecnologías',
    },
    ludex: {
      title: 'Ludex',
      tagline: 'Plataforma de Planificación y Creatividad',
      description: 'Una aplicación integral de planificación de proyectos diseñada para flujos de trabajo creativos, combinando gestión estructurada de tareas con ideación de forma libre.',
      features: {
        creativeSpace: {
          title: 'Espacio Creativo',
          description: 'Lienzo infinito para pensamiento visual. Crea y conecta nodos (texto, imágenes, videos) con enlaces conceptuales como "inspirar", "tensión" y "similar" para mapear ideas libremente.',
        },
        ideaParking: {
          title: 'Estacionamiento de Ideas',
          description: 'Almacena ideas crudas y no estructuradas que aún no están listas para implementarse.',
          smartConvert: 'Conversión Inteligente: Transforma una idea en ~5 tareas estructuradas automáticamente',
          aiSpark: 'Motor AI Spark: Genera nuevas ideas usando todo el contexto del proyecto',
        },
        aiHub: {
          title: 'Centro de IA',
          description: 'Describe lo que quieres crear y el sistema usa el contexto del proyecto para generar automáticamente tareas, notas e ideas. Ejemplo: "Quiero hacer un juego inspirado en Los Juegos del Hambre con mecánicas de supervivencia"',
        },
      },
      taskSystem: {
        title: 'Gestión Inteligente de Tareas',
        description: 'Tareas con prioridad y niveles de energía, vinculables a hitos. Los hitos pueden tener fechas específicas y conectarse a múltiples tareas.',
      },
    },
    sonomatch: {
      title: 'Sonomatch',
      tagline: 'Sistema de Recomendación Musical con IA',
      description: 'Una herramienta de descubrimiento musical impulsada por IA que encuentra canciones semánticamente similares usando embeddings vectoriales y aprendizaje automático.',
      howItWorks: {
        title: 'Cómo Funciona',
        step1: 'Ingresa cualquier canción',
        step2: 'Extrae género y vista previa de audio de 30 segundos',
        step3: 'Convierte a embeddings vectoriales para similitud semántica',
      },
      technology: {
        title: 'Tecnología',
        embeddings: 'Los embeddings vectoriales representan similitud semántica entre canciones',
        clustering: 'El clasificador CatBoost agrupa canciones en clusters de género basados en bytes (ej. "Dreamer Rock")',
        output: 'Devuelve las 10 canciones más similares basadas en significado semántico, no solo etiquetas de género',
      },
    },
    lightning: {
      title: 'Proyectos Relámpago',
      subtitle: 'Experimentos rápidos y proyectos de aprendizaje',
      unity: {
        shooter: {
          title: 'Shooter Top-Down',
          description: 'Juego de acción de ritmo rápido construido en Unity con IA de enemigos y sistemas de power-ups',
        },
        rpg: {
          title: 'RPG Basado en Hechizos',
          description: 'RPG por turnos con un sistema dinámico de lanzamiento de hechizos y mecánicas elementales',
        },
      },
      ml: {
        sectionTitle: 'Experimentos de Aprendizaje Automático',
      },
    },
    mlProjects: {
      imageClassifier: {
        title: 'CNN de Clasificación de Imágenes',
        description: 'Red neuronal convolucional para clasificación de imágenes multi-clase usando transfer learning con ResNet50',
        tech: ['TensorFlow', 'Keras', 'OpenCV', 'NumPy'],
      },
      sentimentAnalysis: {
        title: 'Análisis de Sentimientos NLP',
        description: 'Modelo de procesamiento de lenguaje natural para clasificación de sentimientos usando embeddings BERT y fine-tuning',
        tech: ['PyTorch', 'Transformers', 'NLTK', 'Pandas'],
      },
      timeSeries: {
        title: 'Pronóstico de Series Temporales',
        description: 'Modelo basado en LSTM para predecir precios de acciones y analizar patrones temporales',
        tech: ['TensorFlow', 'Scikit-learn', 'Matplotlib', 'Pandas'],
      },
      recommender: {
        title: 'Filtrado Colaborativo',
        description: 'Sistema de recomendación de películas usando factorización matricial e interacciones usuario-ítem',
        tech: ['Scikit-learn', 'Surprise', 'NumPy', 'Pandas'],
      },
      objectDetection: {
        title: 'Detección de Objetos YOLO',
        description: 'Sistema de detección de objetos en tiempo real usando YOLOv5 para identificar múltiples objetos en streams de video',
        tech: ['PyTorch', 'YOLOv5', 'OpenCV', 'Albumentations'],
      },
    },
    footer: {
      rights: 'Todos los derechos reservados',
      builtWith: 'Construido con Next.js',
    },
  },
};

export function useTranslation(lang: Language): Translations {
  return translations[lang];
}
