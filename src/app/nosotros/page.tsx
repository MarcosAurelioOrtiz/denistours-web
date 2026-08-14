'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import Image from 'next/image';
import { ShieldCheck, Map, HeartHandshake, Award } from 'lucide-react';
import styles from './nosotros.module.scss';

export default function NosotrosPage() {
  return (
    <>
      <Header />
      
      <main className={styles.aboutPage}>
        
        {/* Banner Superior */}
        <section className={styles.heroBanner}>
          <span className={styles.badge}></span>
          <h1>Conoce a DenisTours</h1>
          <p>
            No somos solo una agencia de viajes, somos tus anfitriones locales. 
            Apasionados por compartir la verdadera magia de Oaxaca con el mundo.
          </p>
        </section>

        <div className={styles.container}>
          
          {/* Sección: Nuestra Historia (Asimétrica) */}
          <section className={styles.storySection}>
            <div className={styles.textContent}>
              <h2 className={styles.title}>Nuestra Historia</h2>
              <div className={styles.divider}></div>
              <p>
                Todo comenzó con un amor profundo por nuestras raíces. DenisTours nació 
                con la firme convicción de que los turistas merecían conocer Oaxaca más allá 
                de lo comercial. Queríamos mostrarles los colores, los sabores y la calidez 
                humana que solo un verdadero oaxaqueño conoce.
              </p>
              <p>
                Hoy, después de años de experiencia, nos hemos consolidado como una agencia 
                certificada (RNT) conformada por guías expertos, conductores profesionales y 
                amantes de la cultura. Nuestro objetivo es simple: que llegues a Oaxaca como 
                turista, y te despidas como familia.
              </p>
              
              <div className={styles.stats}>
                <div className={styles.statItem}>
                  <strong>+5</strong>
                  <span>Años de Experiencia</span>
                </div>
                <div className={styles.statItem}>
                  <strong>100%</strong>
                  <span>Guías Locales</span>
                </div>
                <div className={styles.statItem}>
                  <strong>+5k</strong>
                  <span>Viajeros Felices</span>
                </div>
              </div>
            </div>

            <div className={styles.imageContent}>
              <div className={styles.imageWrapper}>
                <Image 
                  src="/NuestraHistoria.png" 
                  alt="Equipo de DenisTours Oaxaca" 
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={styles.storyImage}
                />
              </div>
              
              {/* Tarjeta flotante de RNT */}
              <div className={styles.floatingCard}>
                <Award size={32} className={styles.icon} />
                <div>
                  <strong>Agencia Certificada</strong>
                  <span>Registro Nacional de Turismo</span>
                </div>
              </div>
            </div>
          </section>

          {/* Sección: Valores (Grid de 3 - Rediseño Premium) */}
          <section className={styles.valuesSection}>
            <div className={styles.headerCentered}>
              <span className={styles.subtitle}>Nuestro ADN</span>
              <h2>Lo que nos define</h2>
              <p>Nuestros pilares para ofrecerte una experiencia de primera clase.</p>
            </div>

            <div className={styles.valuesGrid}>
              
              <div className={styles.valueCard}>
                <span className={styles.watermark}>01</span>
                <div className={styles.iconWrapper}>
                  <Map size={28} strokeWidth={2} />
                </div>
                <h3>Autenticidad</h3>
                <p>
                  Diseñamos rutas que te conectan con la verdadera esencia de Oaxaca, 
                  evitando las trampas para turistas y priorizando a los artesanos locales.
                </p>
              </div>

              <div className={styles.valueCard}>
                <span className={styles.watermark}>02</span>
                <div className={styles.iconWrapper}>
                  <ShieldCheck size={28} strokeWidth={2} />
                </div>
                <h3>Seguridad Total</h3>
                <p>
                  Unidades de transporte modernas, climatizadas y en constante mantenimiento, 
                  operadas por conductores capacitados y con seguros de viajero.
                </p>
              </div>

              <div className={styles.valueCard}>
                <span className={styles.watermark}>03</span>
                <div className={styles.iconWrapper}>
                  <HeartHandshake size={28} strokeWidth={2} />
                </div>
                <h3>Trato Humano</h3>
                <p>
                  Para nosotros no eres un número más. Nos distinguimos por un trato 
                  cálido, paciente y personalizado desde el primer mensaje hasta tu regreso.
                </p>
              </div>

            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}