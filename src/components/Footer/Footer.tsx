'use client';

// 1. QUITAMOS Facebook e Instagram de aquí
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

// 2. IMPORTAMOS los componentes y iconos de Font Awesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram } from '@fortawesome/free-brands-svg-icons';

import styles from './Footer.module.scss';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.container}>
          
          <div className={styles.topGrid}>
            <div className={styles.brandCol}>
              <div className={styles.logo}>Denis<span>Tours</span></div>
              <p>
                Tu agencia de viajes local en Oaxaca. Creamos experiencias a la medida con guías certificados y transporte premium.
              </p>
              <div className={styles.socialLinks}>
                
                {/* 3. REEMPLAZAMOS los iconos antiguos por los de Font Awesome */}
                <a href="#" aria-label="Facebook">
                  <FontAwesomeIcon icon={faFacebook} style={{ width: '20px', height: '20px' }} />
                </a>
                <a href="#" aria-label="Instagram">
                  <FontAwesomeIcon icon={faInstagram} style={{ width: '20px', height: '20px' }} />
                </a>

              </div>
            </div>

            <div className={styles.linksCol}>
              <h4>Enlaces Rápidos</h4>
              <ul>
                <li><a href="#inicio">Inicio</a></li>
                <li><a href="#tours">Nuestros Tours</a></li>
                <li><a href="#galeria">Galería</a></li>
                <li><a href="#nosotros">Acerca de Nosotros</a></li>
                <li><a href="#opiniones">Testimonios</a></li>
              </ul>
            </div>

            <div className={styles.contactCol}>
              <h4>Contacto</h4>
              <div className={styles.contactItem}>
                <MapPin size={18} className={styles.icon} />
                <span>Santa María Atzompa,<br/>Oaxaca de Juárez, Oax.</span>
              </div>
              <div className={styles.contactItem}>
                <Phone size={18} className={styles.icon} />
                <span>+52 951 154 7682</span>
              </div>
              <div className={styles.contactItem}>
                <Mail size={18} className={styles.icon} />
                <span>reservas@denistours.com</span>
              </div>
            </div>
          </div>

          <div className={styles.bottomBar}>
            <div>
              &copy; {currentYear} DenisTours. Todos los derechos reservados. | RNT Oficial Certificado.
            </div>
            <div className={styles.credits}>
              Diseñado y desarrollado por <a href="https://github.com/MarcosAurelioOrtizOjeda" target="_blank" rel="noreferrer">Marcos Ortiz</a>
            </div>
          </div>
          
        </div>
      </footer>

      <a 
        href="https://wa.me/529511547682?text=Hola%20DenisTours,%20vengo%20de%20su%20sitio%20web%20y%20me%20gustar%C3%ADa%20cotizar%20un%20viaje." 
        className={styles.floatingWhatsApp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chatear por WhatsApp"
      >
        <MessageCircle fill="currentColor" stroke="none" />
      </a>
    </>
  );
}