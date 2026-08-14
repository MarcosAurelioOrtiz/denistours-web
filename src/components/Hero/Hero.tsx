'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './Hero.module.scss';

export default function Hero() {
  const [destination, setDestination] = useState('');
  const [people, setPeople] = useState('');
  const [date, setDate] = useState('');

  const handleSearch = () => {
    console.log('Search payload:', { destination, people, date });
  };

  return (
    <section className={styles.hero} id="inicio">
      
      {/* Background image optimized for LCP (Largest Contentful Paint) */}
      <Image
        src="/HeroSection.PNG"
        alt="Oaxaca Tours Background"
        fill
        priority 
        className={styles.backgroundImage}
      />
      
      {/* Gradient overlay for text readability */}
      <div className={styles.overlay} />

      <div className={styles.content}>
        <h1>
          Explora las maravillas de <span className={styles.highlight}>Oaxaca</span> a tu ritmo
        </h1>
        <p>Tours guiados, transporte seguro y experiencias a la medida con expertos 100% locales.</p>

        <div className={styles.widget}>
          <div className={styles.inputGroup}>
            <label>Destino</label>
            <select value={destination} onChange={(e) => setDestination(e.target.value)}>
              <option value="" disabled>¿A dónde quieres ir?</option>
              <option value="Naturaleza">Naturaleza</option>
              <option value="Cultura">Cultura</option>
              <option value="Aventura">Aventura</option>
              <option value="Playas">Playas</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label>Viajeros</label>
            <input 
              type="number" 
              min="1" 
              placeholder="¿Cuántos son?" 
              value={people} 
              onChange={(e) => setPeople(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Fecha estimada</label>
            <input 
              type="date" 
              value={date} 
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <button type="button" className={styles.submitBtn} onClick={handleSearch}>
            Buscar experiencias
          </button>
        </div>
      </div>
    </section>
  );
}