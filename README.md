# Portafolio de León Cantillo

Sitio web personal de León Cantillo, desarrollador de software especializado en backend. Presenta su perfil profesional, habilidades y proyectos, incluyendo sus decisiones de arquitectura, tecnologías y retos técnicos.

## Tecnologías

- React 19
- Vite
- React Router
- Sass

## Requisitos

- Node.js 20 o superior
- npm

## Desarrollo local

Instala las dependencias y arranca el servidor de desarrollo:

```bash
npm install
npm run dev
```

La aplicación estará disponible en la dirección mostrada por Vite, normalmente `http://localhost:5173`.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera el paquete de producción en `dist/`. |
| `npm run preview` | Sirve localmente el paquete de producción. |
| `npm run lint` | Ejecuta las comprobaciones de calidad de código. |
| `npm run lint:fix` | Corrige automáticamente los problemas de linting que sea posible reparar. |
| `npm test` | Pruebas de la lógica de datos con `node --test`. |
| `npm run snapshot -- <url-api>` | Regenera `src/portfolio-data/snapshot.json` desde la API. |
| `npm run deploy` | Publica en GitHub Pages el contenido actual de `dist/`. No compila: ejecuta antes `npm run build`. |

## API y snapshot local

Los proyectos y habilidades viven en [portfolio-api](https://github.com/leoncantillo/portfolio-api). Su URL se define con `VITE_API_URL` (ver `.env.example`). Para desarrollo local, cópialo a `.env.development.local`:

```bash
cp .env.example .env.development.local
```

No uses `.env` ni `.env.local`: `vite build` también los lee y podrías publicar un sitio que apunte a `localhost`. La API solo admite en local los orígenes `http://localhost:5173` y `http://localhost:4173`.

El sitio muestra primero el snapshot incluido en el build y lo reemplaza cuando la API responde:

- Si la API tarda, está caída o responde vacío o mal formado, se conserva el snapshot.
- Un enlace directo a un proyecto que solo existe en la API muestra un estado de carga (se espera hasta 90 segundos).
- Sin `VITE_API_URL` no se hace ninguna petición y se usa solo el snapshot. El build de producción la toma de `.env.production`.

El snapshot se actualiza a mano y se sube al repositorio; `build` y `deploy` no lo regeneran:

```bash
npm run snapshot -- http://localhost:3000
```

## Estructura del proyecto

- `src/pages/`: páginas principales y detalles de proyectos.
- `src/sections/`: secciones de la página de inicio.
- `src/components/`: componentes reutilizables de interfaz.
- `src/context/`: tema y datos del portafolio (`PortfolioContext.jsx`).
- `src/portfolio-data/`: snapshot y lógica de datos (validación, rutas de medios y fechas).
- `src/styles/`: estilos globales y estilos por componente o sección.
- `scripts/`: actualización del snapshot.
- `tests/`: pruebas de la lógica de datos.
- `public/`: imágenes estáticas; los medios de cada proyecto están en `public/projects/<proyecto>/`.

## Añadir un proyecto

1. Coloca sus imágenes y videos en `public/projects/<proyecto>/`.
2. Añade el proyecto en la API (ver su README), con rutas relativas como `projects/<proyecto>/cover.png`, la fecha aproximada de realización (`completed_at`, formato `AAAA-MM`) y, en cada tecnología, `icon` con el nombre exportado en `src/assets/TechLogos.jsx` (una clave desconocida muestra un icono genérico).
3. Con la API actualizada, ejecuta `npm run snapshot -- <url-api>` y sube el resultado.

La API ordena los proyectos del más reciente al más antiguo. Aparecen en la página principal, en el archivo y en la ruta `/projects/:slug`.
