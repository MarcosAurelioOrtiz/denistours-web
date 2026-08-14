// src/components/Tours/Tours.tsx
'use client';

import { Clock } from 'lucide-react';
import styles from './Tours.module.scss';

interface Tour {
  id: string;
  title: string;
  description: string;
  duration: string;
  image: string;
}

const TOURS_DATA: Tour[] = [
  {
    id: 'hierve-el-agua',
    title: 'Hierve el Agua y Mezcal',
    description: 'Cascadas petrificadas, caminata por senderos naturales y degustación artesanal de mezcal tradicional.',
    duration: 'Full Day (8 hrs)',
    image: '/HierveAgua.png',
  },
  {
    id: 'monte-alban',
    title: 'Monte Albán Cultural',
    description: 'Explora la antigua capital zapoteca, sus pirámides milenarias y descubre el arte de los Alebrijes en Arrazola.',
    duration: 'Medio Día (5 hrs)',
    image: '/MonteAlban.png',
  },
  {
    id: 'sierra-juarez',
    title: 'Sierra Juárez y Bosques',
    description: 'Ecoturismo puro, miradores entre las nubes, tirolesa y gastronomía de montaña en Capulálpam.',
    duration: 'Full Day (9 hrs)',
    image: '/SierraJuarez.png',
  },
  {
    id: 'las-grutas',
    title: 'Las Grutas de San Sebastián',
    description: 'Aventura subterránea en espectaculares cavernas de piedra caliza con ríos de agua cristalina.',
    duration: 'Full Day (7 hrs)',
    image: '/GrutasSanSebastian.png',
  },
];

export default function Tours() {
  const handleQuoteTour = (tourName: string) => {
    const phoneNumber = '529511547682';
    const mensaje = `Hola DenisTours, me gustaría recibir más información y cotizar el tour: *${tourName}*.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(mensaje)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className={styles.toursSection} id="tours">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.subtitle}>Experiencias Inolvidables</span>
          <h2>Nuestros Tours Principales</h2>
        </div>

        <div className={styles.grid}>
          {TOURS_DATA.map((tour) => (
            <article key={tour.id} className={styles.card}>
              
              {/* Fondo de la Tarjeta (Imagen al 100%) */}
              <div className={styles.cardBg}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={tour.image} alt={tour.title} />
                <div className={styles.overlay}></div>
              </div>

              {/* Contenido Flotante */}
              <div className={styles.cardContent}>
                <div className={styles.badge}>
                  <Clock size={14} />
                  <span>{tour.duration}</span>
                </div>
                
                <h3>{tour.title}</h3>
                <p>{tour.description}</p>
                
                <button 
                  className={styles.btnQuote}
                  onClick={() => handleQuoteTour(tour.title)}
                >
                  Cotizar tour
                </button>
              </div>

            </article>
          ))}
        </div>
      </div>
    </section>
  );
}