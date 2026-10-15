# 🎮 Game Dev en Papel · PWA Gamificada

> **Guía interactiva del estudiante**: Inventa tu propio videojuego como lo hace un equipo real de ingeniería de software, con la IA como copiloto.

- **Institución:** Universidad Empresarial Alexander von Humboldt · Armenia, Quindío
- **Facilitador:** Arle Morales Ortiz
- **Audiencia:** Aspirantes a Ingeniería de Software
- **Duración del Taller:** 90 minutos
- **Tecnología:** Angular 22 · PWA (Progressive Web App) · Web Audio API · Signals Reactivos · GitHub Pages Ready

---

## 🚀 Características Principales

1. **Diseño Gamificado Mobile-First:**
   - Barra de experiencia interactiva en tiempo real (Hasta **600 XP**).
   - Sistema de Rangos dinámicos:
     - 🥉 **Novato** (0 - 299 XP)
     - 🥈 **Aprendiz** (300 - 449 XP)
     - 🥇 **Dev** (450 - 599 XP)
     - 👑 **Leyenda** (600 XP)
   - Celebración con **confeti en canvas** (sin dependencias externas pesadas) y efectos sonoros retro-sintetizados mediante la **Web Audio API**.

2. **Línea de Tiempo Interactiva (Niveles / Sprints):**
   - **Nivel 1 · Imaginar (15 min · 100 XP):** Lluvia de ideas en 30s con ruleta de ideas locas y prompt copiloto para cruzar gustos con problemas del mundo real.
   - **Nivel 2 · Diseñar (20 min · 100 XP):** 3 reglas de juego, generador de Historias de Usuario ("Como jugador quiero... para...") y prompt para encontrar exploits y tramposos.
   - **Nivel 3 · Construir (25 min · 200 XP):** Modelo visual de las 4 zonas del pliego de papel bond (MVP: logo, personaje, reglas, pantalla nivel 1).
   - **Nivel 4 · Probar y mejorar (10 min · 100 XP):** Playtesting cruzado, detección de bugs más críticos y estampado interactivo del sello **"v2 · bug arreglado"**.
   - **Jefe Final · Galería y pitch (10 min · 100 XP):** Pegar en la pared, **cronómetro especial de Pitch de 30 segundos** con avisos de audio y urna de votación por el póster favorito de otro equipo.

3. **Herramientas de Apoyo y Modales:**
   - 👥 **Nuestro Estudio:** Asignación de nombre del equipo, integrantes y roles (Product Lead, Prompt Engineer, World Builder, QA Tester).
   - 📦 **Kit & Reto:** Recordatorio de materiales físicos (1 pliego bond, 1 marcador, 2 hojas de bloc) y la regla de oro: pegar las 2 hojas atrás como evidencia.
   - 🔄 **Ciclo de Software:** Infografía interactiva de las 6 fases de la ingeniería ágil moderna (Descubrir ➔ Requisitos ➔ Diseñar ➔ Construir ➔ Probar ➔ Iterar y entregar).
   - 📐 **Modelo Póster:** Blueprint interactivo de los cuadrantes del papel bond y prompt estrella.
   - 🤖 **Fórmula R·C·T·F (Rol, Contexto, Tarea, Formato):** Laboratorio de prompts interactivo para construir y copiar el "prompt estrella" del equipo.
   - 🏆 **Certificado de Victoria Humboldt:** Certificado emitido al alcanzar los 600 XP para tomar captura o compartir.

4. **100% Sin Persistencia en Servidor / PWA Offline:**
   - Se ejecuta totalmente en el navegador del celular.
   - Respaldo automático en sesión local (`localStorage`) para que los estudiantes puedan cambiar de pestaña a ChatGPT o Gemini sin perder sus notas ni su tiempo.
   - Opción visible de reinicio rápido para reutilizar la app en nuevos talleres.

---

## 🛠️ Cómo Ejecutar Localmente

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo (Angular 22)
npm start
# o
npx ng serve --port 4200
```

Abre en tu navegador o celular: `http://localhost:4200/`

---

## 📦 Despliegue en GitHub Pages

El proyecto ya incluye la configuración de `<base href="./">` y un flujo automático de GitHub Actions (`.github/workflows/deploy.yml`).

### Opción A: Despliegue Automático con GitHub Actions
Al hacer push a tu rama `main` en GitHub, el flujo se encargará de compilar y desplegar automáticamente en GitHub Pages.

### Opción B: Compilación Manual
```bash
# Genera la versión lista para producción en dist/game-dev-en-papel/browser
npm run build:gh
```

Puedes publicar directamente la carpeta `dist/game-dev-en-papel/browser` en la rama `gh-pages` con la herramienta de tu preferencia (ej. `npx angular-cli-ghpages --dir=dist/game-dev-en-papel/browser`).

---

## 🧑‍🏫 Créditos
- **Universidad Empresarial Alexander von Humboldt** · Armenia, Quindío
- **Facilitador:** Arle Morales Ortiz
- Desarrollado con ❤️ para los futuros ingenieros de software.
