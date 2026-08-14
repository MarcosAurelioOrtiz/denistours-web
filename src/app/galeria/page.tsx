'use client';

import { useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { Camera, MapPin } from 'lucide-react';
import styles from './galeria.module.scss';

// Catálogo de fotos para la Galería
const GALLERY_DATA = [
  { id: 1, src: '/SierraJuarez.png', location: 'Hierve el Agua', category: 'Naturaleza', span: 'large' },
  { id: 2, src: '/SierraJuarez.png', location: 'Monte Albán', category: 'Cultura', span: 'tall' },
  { id: 3, src: '/SierraJuarez.png', location: 'Sierra Juárez', category: 'Aventura', span: 'normal' },
  { id: 4, src: '/SierraJuarez.png', location: 'Mitla', category: 'Cultura', span: 'normal' },
  { id: 5, src: '/SierraJuarez.png', location: 'Puerto Escondido', category: 'Playas', span: 'wide' },
  { id: 6, src: '/SierraJuarez.png', location: 'Mercado 20 de Noviembre', category: 'Gastronomía', span: 'normal' },
  { id: 7, src: '/SierraJuarez.png', location: 'Grutas de San Sebastián', category: 'Aventura', span: 'tall' },
  { id: 8, src: '/SierraJuarez.png', location: 'San Bartolo Coyotepec', category: 'Cultura', span: 'wide' },
];

const CATEGORIES = ['Todas', 'Naturaleza', 'Cultura', 'Aventura', 'Gastronomía', 'Playas'];

export default function GaleriaPage() {
  const [activeFilter, setActiveFilter] = useState('Todas');

  const filteredImages = activeFilter === 'Todas' 
    ? GALLERY_DATA 
    : GALLERY_DATA.filter(img => img.category === activeFilter);

  return (
    <>
      <Header />
      
      <main className={styles.galleryPage}>
        
        {/* Banner Superior */}
        <section className={styles.heroBanner}>
          <div className={styles.iconBox}>
            
          </div>
          <h1>Momentos Inolvidables</h1>
          <p>
            Un vistazo a las experiencias, paisajes y sonrisas de nuestros viajeros 
            recorriendo la magia de Oaxaca.
          </p>
        </section>

        <div className={styles.container}>
          
          {/* Filtros */}
          <div className={styles.filters}>
            {CATEGORIES.map(category => (
              <button 
                key={category}
                type="button"
                className={activeFilter === category ? styles.active : ''}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Mosaico de Imágenes */}
          <div className={styles.masonryGrid}>
            {filteredImages.length > 0 ? (
              filteredImages.map((img) => (
                <div key={img.id} className={`${styles.galleryItem} ${styles[img.span]}`}>
                  <Image 
                    src={img.src} 
                    alt={img.location}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 300px"
                    className={styles.galleryImage}
                  />
                  
                  <div className={styles.overlay}>
                    <div className={styles.overlayContent}>
                      <span className={styles.categoryBadge}>{img.category}</span>
                      <h3>
                        <MapPin size={18} />
                        {img.location}
                      </h3>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className={styles.emptyState}>
                <p>Próximamente más fotos en esta categoría.</p>
              </div>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}