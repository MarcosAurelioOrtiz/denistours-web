// src/components/Contact/Contact.tsx
'use client';

import { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import styles from './Contact.module.scss';

export default function Contact() {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el correo (API, Formspree, etc.)
    setIsSent(true);
    
    // Regresa el botón a la normalidad después de 3 segundos
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <section className={styles.contactSection} id="contacto">
      <div className={styles.container}>
        
        <div className={styles.splitCard}>
          
          {/* Panel Izquierdo: Mensaje */}
          <div className={styles.leftPanel}>
            <div>
              <h3>¿Planeando tu viaje a Oaxaca?</h3>
              <p>
                Déjanos tus datos y nos pondremos en contacto contigo en menos de 24 horas para armar la experiencia perfecta. ¡Será un placer ser tus guías!
              </p>
            </div>

            <div className={styles.contactInfo}>
              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <Mail size={20} />
                </div>
                <span>reservas@denistours.com</span>
              </div>
              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <MessageSquare size={20} />
                </div>
                <span>WhatsApp: +52 951 154 7682</span>
              </div>
            </div>
          </div>

          {/* Panel Derecho: Formulario */}
          <div className={styles.rightPanel}>
            <h4 className={styles.formTitle}>Envíanos un mensaje</h4>
            
            <form className={styles.form} onSubmit={handleSubmit}>
              
              <div className={styles.inputGroup}>
                <label>Nombre completo</label>
                <input type="text" placeholder="Ej. Juan Pérez" required />
              </div>

              <div className={styles.inputGroup}>
                <label>WhatsApp / Teléfono</label>
                <input type="tel" placeholder="+52 000 000 0000" required />
              </div>

              <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                <label>Correo electrónico</label>
                <input type="email" placeholder="tucorreo@ejemplo.com" required />
              </div>

              <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                <label>¿En qué tour estás interesado?</label>
                <select defaultValue="">
                  <option value="" disabled>Selecciona una opción</option>
                  <option value="hierve-agua">Hierve el Agua y Mezcal</option>
                  <option value="monte-alban">Monte Albán Cultural</option>
                  <option value="sierra">Sierra Juárez</option>
                  <option value="grutas">Las Grutas</option>
                  <option value="personalizado">Quiero un tour personalizado</option>
                </select>
              </div>

              <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                <label>Cuéntanos más sobre tu viaje (Opcional)</label>
                <textarea placeholder="¿Cuántas personas son? ¿Tienen alguna fecha en mente?"></textarea>
              </div>

              <button type="submit" className={`${styles.submitBtn} ${styles.fullWidth}`}>
                {isSent ? (
                  <>
                    <CheckCircle2 size={20} />
                    ¡Mensaje enviado!
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Enviar mensaje
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}