// src/components/Header/Header.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // Importamos para detectar la ruta actual
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import styles from './Header.module.scss';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const [isLangOpen, setIsLangOpen] = useState(false);

  const pathname = usePathname(); // Obtenemos la ruta actual (ej. '/', '/tours', etc.)

  // 1. Detectar scroll para cambiar el diseño del header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Bloquear el scroll de la página cuando el menú móvil está abierto
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  // 3. Cerrar el menú móvil automáticamente si se agranda la pantalla
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header className={`${styles.header} ${isScrolled || mobileMenuOpen ? styles.scrolled : ''}`}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo} onClick={() => setMobileMenuOpen(false)}>
            Denis<span>Tours</span>
          </Link>

          {/* Navegación Desktop */}
          <nav className={styles.nav}>
            <Link href="/" className={pathname === '/' ? styles.active : ''}>
              Inicio
            </Link>
            <Link href="/tours" className={pathname === '/tours' ? styles.active : ''}>
              Tours
            </Link>
            <Link href="/galeria" className={pathname === '/galeria' ? styles.active : ''}>
              Galería
            </Link>
            <Link href="/nosotros" className={pathname === '/nosotros' ? styles.active : ''}>
              Nosotros
            </Link>
            <Link href="/#opiniones">Opiniones</Link>
          </nav>

          <div className={styles.actions}>
            
            {/* GRUPO EXCLUSIVO PARA DESKTOP */}
            <div className={styles.desktopOnly}>
              <div className={styles.customLang}>
                <button 
                  type="button"
                  className={styles.selectedLang} 
                  onClick={() => setIsLangOpen(!isLangOpen)}
                >
                  {lang === 'es' ? '🇲🇽 Español' : '🇺🇸 English'}
                  <ChevronDown size={16} />
                </button>

                {isLangOpen && (
                  <div className={styles.langDropdown}>
                    <button type="button" onClick={() => { setLang('es'); setIsLangOpen(false); }}>
                      🇲🇽 Español
                    </button>
                    <button type="button" onClick={() => { setLang('en'); setIsLangOpen(false); }}>
                      🇺🇸 English
                    </button>
                  </div>
                )}
              </div>

              <a href="#contacto" className={styles.ctaBtn}>
                Cotiza tu experiencia
              </a>
            </div>

            {/* BOTÓN DE HAMBURGUESA (Visible en móvil) */}
            <button 
              type="button"
              className={styles.mobileToggle}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </header>

      {/* MENÚ MÓVIL */}
      <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.open : ''}`}>
        <div className={styles.mobileContent}>
          
          <nav className={styles.mobileNav}>
            <Link href="/" className={pathname === '/' ? styles.activeMobile : ''} onClick={() => setMobileMenuOpen(false)}>
              Inicio
            </Link>
            <Link href="/tours" className={pathname === '/tours' ? styles.activeMobile : ''} onClick={() => setMobileMenuOpen(false)}>
              Tours
            </Link>
            <Link href="/galeria" className={pathname === '/galeria' ? styles.activeMobile : ''} onClick={() => setMobileMenuOpen(false)}>
              Galería
            </Link>
            <Link href="/nosotros" className={pathname === '/nosotros' ? styles.activeMobile : ''} onClick={() => setMobileMenuOpen(false)}>
              Nosotros
            </Link>
            <Link href="/#opiniones" onClick={() => setMobileMenuOpen(false)}>
              Opiniones
            </Link>
          </nav>

          <div className={styles.mobileDivider}></div>

          {/* Selector de idioma en Móvil */}
          <div className={styles.mobileLangOptions}>
            <span className={styles.mobileLangTitle}>
              <Globe size={18} /> Idioma / Language
            </span>
            <div className={styles.langButtons}>
              <button 
                type="button"
                className={lang === 'es' ? styles.activeLang : ''}
                onClick={() => { setLang('es'); setMobileMenuOpen(false); }}
              >
                🇲🇽 ES
              </button>
              <button 
                type="button"
                className={lang === 'en' ? styles.activeLang : ''}
                onClick={() => { setLang('en'); setMobileMenuOpen(false); }}
              >
                🇺🇸 EN
              </button>
            </div>
          </div>

          <a 
            href="#contacto" 
            className={styles.ctaBtnMobile} 
            onClick={() => setMobileMenuOpen(false)}
          >
            Cotiza tu experiencia
          </a>

        </div>
      </div>
    </>
  );
}
