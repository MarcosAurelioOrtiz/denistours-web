// src/components/Info/Info.tsx
'use client';

import { MapPin, Clock, Globe, ArrowRight, CalendarDays, PhoneCall } from 'lucide-react';
import styles from './Info.module.scss';

export default function Info() {
  return (
    <section className={styles.infoSection} id="informacion">
      <div className={styles.container}>
        
        <div className={styles.header}>
          <span className={styles.subtitle}>Logística y Cobertura</span>
          <h2>Siempre listos para tu viaje</h2>
        </div>

        {/* Diseño tipo Bento Box (Asimétrico y moderno) */}
        <div className={styles.bentoGrid}>
          
          {/* Tarjeta Gigante: Ubicación (Ocupa todo el alto en PC) */}
          <div className={styles.locationCard}>
            <div className={styles.bgImage}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/BaseCentral.png" alt="Oficina DenisTours" />
              <div className={styles.overlay}></div>
            </div>
            
            <div className={styles.content}>
              <div className={styles.iconBox}>
                <MapPin size={36} strokeWidth={1.5} />
              </div>
              <div>
                <h3>Nuestra Base Central</h3>
                <p>
                  Santa María Atzompa,<br/>
                  Oaxaca de Juárez, Oax.<br/>
                  A solo 15 minutos del centro histórico.
                </p>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className={styles.mapBtn}
                >
                  Abrir en Google Maps <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Tarjeta Apilada 1: Horarios */}
          <div className={styles.hoursCard}>
            <div className={styles.cardHeader}>
              <Clock size={24} className={styles.icon} />
              <h3>Horarios de Atención</h3>
            </div>
            <div className={styles.scheduleList}>
              <div className={styles.row}>
                <CalendarDays size={18} className={styles.mutedIcon}/>
                <span>Lunes a Domingo</span>
                <strong>08:00 AM - 08:00 PM</strong>
              </div>
              <div className={styles.row}>
                <PhoneCall size={18} className={styles.mutedIcon}/>
                <span>Soporte a viajeros</span>
                <strong className={styles.highlight}>24/7 en Tour</strong>
              </div>
            </div>
          </div>

          {/* Tarjeta Apilada 2: Cobertura */}
          <div className={styles.coverageCard}>
            <div className={styles.cardHeader}>
              <Globe size={24} className={styles.icon} />
              <h3>Rutas de Cobertura</h3>
            </div>
            <p>Operamos logística completa en los siguientes estados del sur:</p>
            <div className={styles.badges}>
              <span className={styles.badgeActive}>Oaxaca</span>
              <span>Chiapas</span>
              <span>Puebla</span>
              <span>Guerrero</span>
              <span>Veracruz</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}