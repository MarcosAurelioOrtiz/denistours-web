// src/components/Reviews/Reviews.tsx
'use client';

import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, CalendarDays, MapPin } from 'lucide-react';
import styles from './Reviews.module.scss';

interface Review {
  id: number;
  name: string;
  origin: string;
  date: string;
  tour: string;
  comment: string;
  stars: number;
  initial: string;
}

const REVIEWS_DATA: Review[] = [
  {
    id: 1,
    name: 'Carlos Mendoza',
    origin: 'Ciudad de México',
    date: 'Hace 2 semanas',
    tour: 'Hierve el Agua y Mezcal',
    comment: 'Una experiencia increíble. Denis y su equipo nos trataron como familia, la camioneta súper cómoda y limpia. El tiempo en cada parada fue perfecto. Sin duda los mejores guías de Oaxaca.',
    stars: 5,
    initial: 'C',
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    origin: 'Austin, Texas',
    date: 'Mayo 2026',
    tour: 'Monte Albán Cultural',
    comment: 'Our tour to Monte Albán and the craft villages was perfection! Our guide was knowledgeable, bilingual, and so patient with our questions. Highly recommended!',
    stars: 5,
    initial: 'S',
  },
  {
    id: 3,
    name: 'Mariana & Luis',
    origin: 'Guadalajara',
    date: 'Abril 2026',
    tour: 'Sierra Juárez y Bosques',
    comment: 'Hicimos el tour privado y superó todas nuestras expectativas. Puntuales, atentos y con recomendaciones gastronómicas buenísimas en la sierra. ¡Volveremos pronto!',
    stars: 5,
    initial: 'M',
  },
  {
    id: 4,
    name: 'Roberto Gómez',
    origin: 'Monterrey',
    date: 'Enero 2026',
    tour: 'Tour Personalizado (3 días)',
    comment: 'Servicio de 10 estrellas. Nos armaron un itinerario a la medida por Oaxaca y todo salió perfecto. Te evitas las filas y el trato es súper cálido. Total confianza.',
    stars: 5,
    initial: 'R',
  },
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS_DATA.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS_DATA.length) % REVIEWS_DATA.length);
  };

  const currentReview = REVIEWS_DATA[currentIndex];

  return (
    <section className={styles.reviewsSection} id="opiniones">
      <div className={styles.container}>
        
        <div className={styles.header}>
          <span className={styles.subtitle}>Prueba Social</span>
          <h2>Lo que dicen nuestros viajeros</h2>

          <div className={styles.googleBadge}>
            <span className={styles.score}>4.9</span>
            <div className={styles.stars}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="#F59E0B" stroke="none" />
              ))}
            </div>
            <span className={styles.count}>+46 opiniones en Google</span>
          </div>
        </div>

        <div className={styles.carouselWrapper}>
          <div className={styles.carouselContent}>
            
            {/* NUEVA TARJETA ENRIQUECIDA */}
            <div className={styles.reviewCard}>
              {/* Marca de agua de fondo */}
              <Quote className={styles.watermark} />

              <div className={styles.cardHeader}>
                <div className={styles.author}>
                  <div className={styles.avatar}>{currentReview.initial}</div>
                  <div className={styles.info}>
                    <strong>{currentReview.name}</strong>
                    <span>{currentReview.origin}</span>
                  </div>
                </div>

                {/* Campo de Fecha */}
                <div className={styles.dateBadge}>
                  <CalendarDays size={14} />
                  <span>{currentReview.date}</span>
                </div>
              </div>

              {/* Etiqueta del Tour */}
              <div className={styles.tourTag}>
                <MapPin size={14} className={styles.icon} />
                <span>Evaluó: <strong>{currentReview.tour}</strong></span>
              </div>

              <div className={styles.starsRow}>
                {[...Array(currentReview.stars)].map((_, i) => (
                  <Star key={i} size={18} fill="#F59E0B" stroke="none" />
                ))}
                <span className={styles.verified}>Verificado</span>
              </div>

              <p className={styles.comment}>&ldquo;{currentReview.comment}&rdquo;</p>
              
              {/* Logo de Google simulado */}
              <div className={styles.footerLogo}>
                <span className={styles.gLogo}>G</span> Publicado en Google
              </div>
            </div>

          </div>

          <div className={styles.controls}>
            <button className={styles.navBtn} onClick={prevReview}>
              <ChevronLeft size={22} />
            </button>

            <div className={styles.dots}>
              {REVIEWS_DATA.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dot} ${index === currentIndex ? styles.active : ''}`}
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </div>

            <button className={styles.navBtn} onClick={nextReview}>
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}