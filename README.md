# Portafolio Digital · Laura García Ángel

Portafolio web bilingüe (**Español / Inglés**) con modo **oscuro y claro**, diseñado con una estética minimalista inspirada en patrones **guilloché** e interferencias **moiré** dinámicas.

---

## Características principales

- **Identidad visual dinámica**: motor gráfico en HTML5 `<canvas>` y SVG paramétricos con roseta guilloché rotatoria, divisores de onda e ilustraciones geométricas únicas por proyecto.
- **Modo oscuro y modo claro**: cambio instantáneo con persistencia en `localStorage` y contraste accesible.
- **Bilingüe (ES / EN)**: traducción completa de interfaz, biografía, experiencia, stack técnico, casos de estudio y contacto.
- **Secciones incluidas**:
  - **Inicio**: presentación, enlace directo a LinkedIn, descarga de CV en PDF y resumen de logros.
  - **Sobre mí**: trayectoria profesional desde Soporte TI hasta Desarrollo Fullstack.
  - **Experiencia y formación**: filtros interactivos por experiencia laboral, hackathones y educación.
  - **Stack técnico**: organización por backend/datos, frontend, infraestructura/soporte y metodologías.
  - **Proyectos destacados**: cuadrícula tipo Bento con modal de arquitectura y decisiones técnicas (*Tcnocenter*, *GMSF*, *Domi*, *Rovent* y *Lazu*).
  - **Contacto**: copia rápida de correo (`laugarciangel@gmail.com`) y accesos directos a LinkedIn, GitHub y WhatsApp.
- **Listo para GitHub Pages**: configurado con `base: './'` en `vite.config.ts` para funcionar tanto en dominios raíz (`usuario.github.io`) como en subrutas de repositorio (`usuario.github.io/repositorio/`).

---

## Stack tecnológico

- **Frontend**: React 19, TypeScript, Vite 8
- **Estilos y animaciones**: Tailwind CSS v4, Motion, Lucide React
- **Tipografía**: Bricolage Grotesque, Plus Jakarta Sans y JetBrains Mono

---

## Estructura del proyecto

```text
├── index.html
├── metadata.json
├── package.json
├── vite.config.ts
├── public/
│   └── assets/aistudio/       # CV en PDF y fotografía de perfil
└── src/
    ├── App.tsx                # Estructura principal y secciones
    ├── index.css              # Tokens de tema claro/oscuro y tipografía
    ├── main.tsx
    ├── components/
    │   ├── GuillocheMoireCanvas.tsx
    │   ├── GuillocheDivider.tsx
    │   ├── ProjectModal.tsx
    │   └── ProjectPatternArtwork.tsx
    └── data/
        └── portfolioData.ts   # Textos ES/EN, experiencia, stack y proyectos
```

---

## Ejecución en local

Requisitos: **Node.js 20+** y **npm**.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo (puerto 3000)
npm run dev

# 3. Verificar tipos y generar compilación de producción
npm run lint
npm run build
```

Los archivos finales listos para publicar se generan en la carpeta `dist/`.

---

## Despliegue en GitHub Pages (GitHub Actions)

El proyecto ya incluye todo configurado para desplegarse automáticamente con **GitHub Actions**:

- **`.github/workflows/deploy.yml`**: ejecuta verificación de tipos (`npm run lint`), compila el proyecto (`npm run build`) y publica la carpeta `dist/` en GitHub Pages cada vez que haces `push` a `main` (o `master`), o de forma manual desde la pestaña **Actions**.
- **`public/.nojekyll`**: evita que GitHub Pages procese el sitio con Jekyll.
- **`base: './'` en `vite.config.ts`**: garantiza que los estilos, scripts, CV en PDF y fotografía carguen correctamente tanto en `usuario.github.io` como en `usuario.github.io/repositorio/`.

### Pasos para activarlo en tu repositorio

1. Sube el proyecto a GitHub (rama `main` o `master`).
2. Entra a tu repositorio → **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. Cada nuevo `git push` actualizará tu portafolio automáticamente en pocos segundos.

---

## Contacto

- **Correo**: [laugarciangel@gmail.com](mailto:laugarciangel@gmail.com)
- **LinkedIn**: [linkedin.com/in/laura-garcía-ángel-a82b1034a](https://www.linkedin.com/in/laura-garc%C3%ADa-%C3%A1ngel-a82b1034a)
- **GitHub**: [github.com/LauraGarciaAngel](https://github.com/LauraGarciaAngel)
