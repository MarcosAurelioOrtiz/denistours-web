'use client';

import Image from 'next/image';
import styles from './Gallery.module.scss';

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
              
              <Image 
                src={img.src} 
                alt={`Experiencia DenisTours en ${img.location}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={styles.galleryImage}
              />
              
              <div className={styles.overlay}>
                <span>{img.location}</span>
              </div>
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}