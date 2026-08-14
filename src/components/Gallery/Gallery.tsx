// src/components/Gallery/Gallery.tsx
'use client';

import styles from './Gallery.module.scss';

// Arreglo optimizado para un mosaico perfecto sin espacios en blanco
// ¡Ahora con etiquetas de ubicación dinámicas!
const GALLERY_IMAGES = [
  { id: 1, src: '/SierraJuarez.png', type: 'large', location: 'Hierve el Agua' },
  { id: 2, src: '/SierraJuarez.png', type: 'tall', location: 'Monte Albán' },
  { id: 3, src: '/SierraJuarez.png', type: 'normal', location: 'Mitla' },
  { id: 4, src: '/SierraJuarez.png', type: 'normal', location: 'Centro de Oaxaca' },
  { id: 5, src: '/SierraJuarez.png', type: 'wide', location: 'Sierra Juárez' },
  { id: 6, src: '/SierraJuarez.png', type: 'wide', location: 'Las Grutas de San Sebastián' },
];

export default function Gallery() {
  return (
    <section className={styles.gallerySection} id="galeria">
      <div className={styles.container}>
        
        <div className={styles.header}>
          <span className={styles.subtitle}>Momentos DenisTours</span>
          <h2>Turistas en acción</h2>
        </div>

        <div className={styles.grid}>
          {GALLERY_IMAGES.map((img) => (
            <div key={img.id} className={`${styles.item} ${img.type ? styles[img.type] : ''}`}>
              
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={`Experiencia DenisTours en ${img.location}`} />
              
              <div className={styles.overlay}>
                {/* Aquí inyectamos la ubicación dinámica de cada foto */}
                <span>{img.location}</span>
              </div>
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}