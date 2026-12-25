# Golden Chip

Alcoholímetro de broma para el teléfono: cada trago suma una ficha, el nivel baja cerca de 1 por hora y una frase graciosa dice cómo vas. Tiene un modo contador para secos y sorbos. Es una página web que se instala en el teléfono (PWA), sin servidor ni cuentas.

- Qué es el producto y sus pantallas: [README.md](README.md).
- **Cómo está hecha, cómo probar y cómo publicar:** [docs/IMPLEMENTACION.md](docs/IMPLEMENTACION.md).
- **Diseño aprobado y lo que Andres no quiere:** [docs/diseno.md](docs/diseno.md).
- **Pendientes, dudas y cosas a revisar:** [docs/PENDIENTES.md](docs/PENDIENTES.md). Leerlo al empezar y tenerlo al día.
- Repo: `Andresx94/golden-chip`, rama `master`.
- Conectado a **Lovable**: leer [AGENTS.md](AGENTS.md). No reescribir historia ya subida (nada de force push, rebase, amend ni squash de commits publicados). Lo que se sube a `master` se sincroniza con Lovable, así que `master` siempre debe compilar.
- Respuestas y textos de la UI en español.

## Stack

- React 19 + TypeScript (strict) + Vite 8. SPA: `index.html` → `src/main.tsx` → `<App />`.
- PWA hecha a mano: `public/manifest.webmanifest`, `public/sw.js` y `src/pwa.ts` (sin plugins).
- CSS propio en `src/styles.css` y letras en `src/fonts/`. Las únicas dependencias de la app son `react` y `react-dom`: no volver a agregar Tailwind ni framer-motion.
- Rendimiento: solo se animan `transform` y `opacity` con CSS, nada se mueve sin fin y ninguna pantalla hace esperar.
- Estado en `src/useGame.ts`, guardado en `localStorage` (`src/lib/storage.ts`); reglas en `src/lib/night.ts`.

## Comandos

En esta PC no hay bun: se usa **npm** (el `package-lock.json` queda solo en local). Lovable y el workflow de GitHub usan bun (`bun.lock`).

```powershell
npm run dev       # http://localhost:5173/golden-chip/
npm run build
npm run preview   # como en el teléfono, con service worker
npm run lint
npx tsc --noEmit
npm run format    # prettier: ancho 100, comillas dobles, coma final
```

- No hay tests. Para comprobar un cambio: `npx tsc --noEmit`, `npm run lint` (0 errores) y `npm run build`, y mirarlo en el navegador con tamaño de teléfono.
- Si se cambian dependencias, `bun.lock` queda desactualizado (aquí no hay bun): avisarlo.
- `bunfig.toml` no instala versiones con menos de 24 h. Preguntar antes de agregar una excepción ahí.
- Publicada en https://andresx94.github.io/golden-chip/. Se publica solo corriendo el workflow "Publicar en GitHub Pages" (ver IMPLEMENTACION.md), y solo cuando Andres lo pida. No usar `npm run deploy`.

## Convenciones

- Componentes en PascalCase (`Meter.tsx`) con `export function` con nombre.
- Reglas de la noche en `lib/night.ts` (sin React); frases en `lib/phrases.ts`; diseños y paletas en `lib/looks.ts`.
- Si se cambia la forma de lo guardado, mantener compatible `load()` (clave `golden-chip:v2`; también lee la vieja `v1`).
- Si se cambia `public/sw.js`, subir `CACHE`.
- Tono del producto (ver docs/diseno.md): nunca juzga, sin mensajes negativos ni colores agresivos, más diseño que números.
- Trabajar en una rama, no directo en `master`.
- `gh` siempre con `$env:GH_CONFIG_DIR = "$PWD\.gh"` (carpeta `.gh/` ignorada en git).

## Aprendizajes

- 2026-12-19: Se borró el código de TanStack Start que dejó Lovable y no se usaba.
- 2026-12-19: El checkout tiene finales de línea CRLF (`core.autocrlf`); por eso `.prettierrc` lleva `"endOfLine": "auto"`. Sin eso, `lint` da miles de errores.
- 2026-12-19: En el Bash de Claude, los heredocs (`<<EOF`) fallan en esta PC; escribir los scripts y mensajes de commit con la herramienta Write.
