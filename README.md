# ✈️ DenisTours | Agencia de Viajes - Oaxaca

> Desarrollo de una aplicación web progresiva (PWA/SPA) orientada a la conversión. El proyecto destaca por su rendimiento impecable en producción, un diseño UI/UX de nivel premium y una arquitectura Mobile-First adaptada a las particularidades de dispositivos modernos.

## 🚀 Descripción del Proyecto
DenisTours es una plataforma digital desarrollada para una agencia de viajes local. La aplicación ofrece una experiencia de usuario fluida, similar a una App Nativa, implementando tendencias de diseño como *Glassmorphism* y *Dark Mode*, y gestionando reservas directamente a través de integraciones dinámicas con la API de WhatsApp.

---

## 💻 Stack Tecnológico
El ecosistema del proyecto está construido sobre tecnologías modernas para garantizar escalabilidad, tipado estricto y estilos encapsulados:

*   **Framework Principal:** Next.js (App Router).
*   **Librería de UI:** React.js (Uso avanzado de Client Components, Hooks de estado/ciclo de vida y Suspense).
*   **Lenguaje:** TypeScript (Tipado estricto para estados globales y componentes).
*   **Estilos:** SCSS / Sass (CSS Modules, Mixins para breakpoints y arquitectura de variables globales).
*   **Iconografía:** Lucide React y Font Awesome.

---

## 🗺️ Arquitectura de la Plataforma

### 1. Sistema Global y Navegación
*   **Header Inteligente:** Menú fijo con efecto *Glassmorphism* activado por scroll. Integra detección de rutas activas, selector interactivo de idiomas (ES/EN) y un menú móvil con animaciones fluidas y bloqueo de scroll de fondo.
*   **Footer Adaptativo:** Diseño en cuadrícula con enlaces de contacto y un Floating Action Button (FAB) con efecto "latido" para contacto rápido.

### 2. Inicio y Exploración
*   **Hero Section:** Encabezado inmersivo a pantalla completa con efecto *Parallax* en escritorio.
*   **Buscador Interactivo:** Widget flotante para seleccionar destino, fechas y viajeros, que parametriza la búsqueda hacia el catálogo.

### 3. Catálogo y Reservas (`/tours`)
*   **Filtrado Dinámico:** Lectura de parámetros de URL (mediante `useSearchParams`) para alternar categorías (Naturaleza, Cultura, Aventura) sin recargar la página.
*   **Tarjetas de Producto:** UI detallada con insignias, métricas de duración/calificación y botones de reserva que generan mensajes pre-llenados hacia WhatsApp.

### 4. Identidad Visual y Galería (`/nosotros` & `/galeria`)
*   **Diseño de Valores:** Grid moderno con temática oscura, tarjetas semitransparentes, efectos hover y tipografía de agua.
*   **Mosaico Masonry:** Grid CSS avanzado para fotografías de impacto visual asimétrico (anchas/altas), complementado con overlays informativos interactivos al pasar el cursor.

---

## ✨ Ingeniería de UI y Solución de Bugs
Se implementaron soluciones técnicas específicas para garantizar que la plataforma ofrezca la sensación de una aplicación nativa, resolviendo problemas clásicos de navegadores móviles:

*   **Adaptación Móvil (iOS/Android):** Implementación de la unidad dinámica `100dvh` para prevenir saltos de diseño causados por las barras de navegación dinámicas de los navegadores.
*   **Prevención de "Efecto Rebote":** Configuración de `overscroll-behavior-y: none` global para eliminar el elástico visual de Safari al alcanzar los límites de la pantalla.
*   **Soporte "Safe Area":** Uso de `env(safe-area-inset-bottom)` para evitar colisiones de UI con el Home Indicator de los iPhone.
*   **Optimización de Producción:** 
    *   Gestión estricta de rutas *case-sensitive* para prevenir errores 404 en servidores de despliegue.
    *   Corrección de *shorthands* de CSS en selectores de fondo para asegurar la integridad tras la minificación.
*   **Entorno de Desarrollo:** Configuración de `allowedDevOrigins` en `next.config.js` para permitir auditorías en vivo desde dispositivos móviles físicos en la red local.

---

## ⚙️ Despliegue y Desarrollo Local

1. Clona el repositorio e instala las dependencias:
   ```bash
   npm install
   npm run dev
2. Visualiza el proyecto en http://localhost:3000.

Desarrollado por: Marcos Aurelio Ortiz Ojeda

Software Developer & Mechatronics Engineer