'use client';

import { CheckCircle2, Award } from 'lucide-react';
import Image from 'next/image';
import styles from './About.module.scss';

export default function About() {
  return (
    <section className={styles.aboutSection} id="nosotros">
      <div className={styles.container}>

        <div className={styles.imageContainer}>
          <div className={styles.imageBox}>
            <Image 
              src="/NuestraHistoria.png" 
              alt="Guía experto de DenisTours en Oaxaca"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className={styles.aboutImage}
            />
          </div>
          
          <div className={styles.badgeRNT}>
            <div className={styles.icon}>
              <Award size={32} strokeWidth={2.5} />
            </div>
            <div className={styles.text}>
              <strong>RNT Oficial</strong>
              <span>Agencia Certificada</span>
            </div>
          </div>
        </div>

        <div className={styles.content}>
          <span className={styles.subtitle}>Nuestra Historia</span>
          <h2>Compartimos la magia de Oaxaca con el mundo</h2>

          <p>
            Somos una agencia de viajes 100% oaxaqueña, apasionada por mostrar
            la riqueza cultural, gastronómica y natural de nuestro estado.
            Nos alejamos de los tours masivos y genéricos para ofrecerte
            experiencias auténticas, guiadas por expertos locales que conocen
            cada rincón, historia y secreto de Oaxaca.
          </p>

          <ul className={styles.featuresList}>
            <li>
              <CheckCircle2 size={24} />
              Guías locales 100% certificados
            </li>
            <li>
              <CheckCircle2 size={24} />
              Transporte seguro con aire acondicionado
            </li>
            <li>
              <CheckCircle2 size={24} />
              Experiencias a la medida (Privado y Grupal)
            </li>
            <li>
              <CheckCircle2 size={24} />
              Garantía de calidad y servicio al cliente
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}