# Portafolio · Abraham Rodríguez

Sitio de portafolio / hoja de vida hecho con **Angular 20** (componentes standalone, signals y SCSS), con tema claro/oscuro, diseño responsive y animaciones suaves.

## Cómo correrlo

Necesitas [Node.js](https://nodejs.org) 20.19+ (o 22+).

```bash
npm install
npm start        # abre http://localhost:4200
```

## Dónde editar tu contenido

Todo el texto vive en **`src/app/data/portfolio.ts`** (perfil, experiencia, habilidades, proyectos, estudios y cursos). Cambias ahí y la página se actualiza sola.

- Foto: `public/assets/foto.jpg` (reemplázala por una de mayor resolución si tienes, idealmente cuadrada de 600×600).
- CV descargable: `public/assets/Abraham-Rodriguez-CV.pdf`.
- Colores: variables al inicio de `src/styles.scss` (`--accent`, `--bg`, etc.).

## Publicar gratis

**GitHub Pages**

```bash
npm run build -- --base-href /NOMBRE-DEL-REPO/
# sube el contenido de dist/portafolio/browser a la rama gh-pages
```

**Netlify o Vercel**: conecta el repositorio, comando de build `npm run build`, carpeta de salida `dist/portafolio/browser`.

## Estructura

```
src/app/
  data/portfolio.ts      ← tu contenido
  sections/              ← navbar, hero, about, experience, skills, projects, education, contact
  shared/                ← iconos y animación de entrada
  core/theme.service.ts  ← tema claro/oscuro
```
