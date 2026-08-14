// src/app/tours/page.tsx
'use client';

import { useState } from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { Star, CalendarDays, Clock } from 'lucide-react'; // Nuevos íconos
import styles from './tours.module.scss';

// Catálogo enriquecido con calificaciones, fechas y horarios
const ALL_TOURS = [
  {
    id: 1,
    title: 'Hierve el Agua y Ruta del Mezcal',
    category: 'Naturaleza',
    rating: 4.9,
    reviews: 128,
    dates: 'Lun a Dom',
    time: '08:00 AM',
    description: 'Explora las impresionantes cascadas petrificadas, conoce el árbol del Tule, Mitla y termina con una cata en un palenque tradicional de mezcal.',
    duration: 'Full Day',
    price: '$850 MXN',
    image: '/HierveAgua.png'
  },
  {
    id: 2,
    title: 'Monte Albán y Artesanías',
    category: 'Cultura',
    rating: 4.8,
    reviews: 95,
    dates: 'Mar a Dom',
    time: '09:00 AM',
    description: 'Recorre la zona arqueológica más importante de Oaxaca. Después visita Arrazola (Alebrijes) y San Bartolo Coyotepec (Barro Negro).',
    duration: 'Medio Día',
    price: '$650 MXN',
    image: '/MonteAlban.png'
  },
  {
    id: 3,
    title: 'Aventura en la Sierra Juárez',
    category: 'Aventura',
    rating: 5.0,
    reviews: 64,
    dates: 'Jue a Dom',
    time: '07:00 AM',
    description: 'Ideal para amantes de la naturaleza. Senderismo entre las nubes en Capulálpam, miradores espectaculares de cristal y gastronomía serrana.',
    duration: 'Full Day',
    price: '$950 MXN',
    image: '/SierraJuarez.png'
  },
  {
    id: 4,
    title: 'Las Grutas de San Sebastián',
    category: 'Aventura',
    rating: 4.7,
    reviews: 42,
    dates: 'Sáb y Dom',
    time: '08:30 AM',
    description: 'Adéntrate en el sistema de cavernas más grande de la región. Ríos subterráneos, formaciones de piedra caliza y mucha adrenalina.',
    duration: 'Full Day',
    price: '$750 MXN',
    image: '/GrutasSanSebastian.png'
  },
  {
    id: 5,
    title: 'Ruta de la Costa Oaxaqueña',
    category: 'Playas',
    rating: 4.9,
    reviews: 88,
    dates: 'Salidas Viernes',
    time: '06:00 AM',
    description: 'Tour especial de 2 días. Conoce Puerto Escondido, Mazunte (Pueblo Mágico) y vive la liberación de tortugas al atardecer.',
    duration: '2 Días',
    price: 'Cotizar',
    image: '/PuertoEscondido.png'
  },
  {
    id: 6,
    title: 'Tour Gastronómico de Mercados',
    category: 'Cultura',
    rating: 4.8,
    reviews: 156,
    dates: 'Lun a Dom',
    time: '10:00 AM',
    description: 'Caminata por el Mercado 20 de Noviembre y Benito Juárez. Degustación de 7 moles, tasajo, chapulines y tejate tradicional.',
    duration: 'Medio Día',
    price: '$500 MXN',
    image: '/SierraJuarez.png'
  }
];

const CATEGORIES = ['Todos', 'Naturaleza', 'Cultura', 'Aventura', 'Playas'];

export default function ToursPage() {
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filteredTours = activeFilter === 'Todos' 
    ? ALL_TOURS 
    : ALL_TOURS.filter(tour => tour.category === activeFilter);

  return (
    <>
      <Header />
      
      <main className={styles.toursPage}>
        <section className={styles.heroBanner}>
          <span className={styles.badge}></span>
          <h1>Explora Oaxaca</h1>
          <p>
            Descubre todos nuestros recorridos guiados. Desde zonas arqueológicas milenarias 
            hasta aventuras extremas en la montaña.
          </p>
        </section>

        <div className={styles.container}>
          <div className={styles.filters}>
            {CATEGORIES.map(category => (
              <button 
                key={category}
                className={activeFilter === category ? styles.active : ''}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            {filteredTours.map(tour => (
              <article key={tour.id} className={styles.card}>
                <div className={styles.imageBox}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tour.image} alt={tour.title} />
                  <span className={styles.durationBadge}>{tour.duration}</span>
                </div>
                
                <div className={styles.content}>
                  
                  {/* Fila 1: Categoría y Estrellas */}
                  <div className={styles.headerRow}>
                    <span className={styles.category}>{tour.category}</span>
                    <div className={styles.rating}>
                      <Star size={14} fill="#F59E0B" stroke="none" />
                      <strong>{tour.rating}</strong>
                      <span>({tour.reviews})</span>
                    </div>
                  </div>

                  {/* Título */}
                  <h3>{tour.title}</h3>

                  {/* Fila 2: Logística (Días y Horas) */}
                  <div className={styles.infoRow}>
                    <div className={styles.infoItem}>
                      <CalendarDays size={14} />
                      <span>{tour.dates}</span>
                    </div>
                    <div className={styles.infoItem}>
                      <Clock size={14} />
                      <span>{tour.time}</span>
                    </div>
                  </div>

                  {/* Descripción corta */}
                  <p>{tour.description}</p>
                  
                  {/* Footer de tarjeta (Precio y Botón) */}
                  <div className={styles.footer}>
                    <div className={styles.price}>
                      <span>Desde</span>
                      <strong>{tour.price}</strong>
                    </div>
                    <a 
                      href={`https://wa.me/529511547682?text=Hola, quiero información sobre el tour: ${tour.title}`}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.btn}
                    >
                      Reservar
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}