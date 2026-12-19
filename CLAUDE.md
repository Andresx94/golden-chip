# Golden Chip

App móvil de bienestar social que acompaña la noche ("Disfruta la noche. Mantén el ritmo."). Lleva los tragos como "fichas", el agua, la comida, el ánimo y avisos suaves, sin juzgar. Es una página web que se instala en el teléfono (PWA), sin servidor ni cuentas.

- Qué es el producto y sus pantallas: [README.md](README.md).
- **Cómo está hecha, cómo probar y cómo publicar:** [docs/IMPLEMENTACION.md](docs/IMPLEMENTACION.md).
- **Pendientes, dudas y cosas a revisar:** [docs/PENDIENTES.md](docs/PENDIENTES.md). Leerlo al empezar y tenerlo al día.
- Repo: `Andresx94/golden-chip`, rama `master`.
- Conectado a **Lovable**: leer [AGENTS.md](AGENTS.md). No reescribir historia ya subida (nada de force push, rebase, amend ni squash de commits publicados). Lo que se sube a `master` se sincroniza con Lovable, así que `master` siempre debe compilar.
- Respuestas y textos de la UI en español.

## Stack

- React 19 + TypeScript (strict) + Vite 8. SPA: `index.html` → `src/main.tsx` → `<Prototype />`.
- PWA hecha a mano: `public/manifest.webmanifest`, `public/sw.js` y `src/pwa.ts` (sin plugins).
- Tailwind CSS v4 (`src/styles.css`), `framer-motion`. Las únicas dependencias de la app son `react`, `react-dom` y `framer-motion` (se quitaron shadcn, Radix, TanStack y demás de la plantilla).
- Rendimiento en el teléfono: un solo `LivingSky` en `Prototype.tsx` (no en cada pantalla), cambios de pantalla sin `mode="wait"`, y lo que se repite sin fin (partículas, fichas, vaso) con animaciones CSS de opacidad/transform, no con framer-motion. Sin `backdrop-filter` ni `blur` grandes.
- Estado en un Context (`src/prototype/store.tsx`), guardado en `localStorage` (`storage.ts`); reglas en `logic.ts`.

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

- Componentes en PascalCase (`Dashboard.tsx`) con `export function` con nombre.
- Reglas de la noche en `logic.ts` (sin React); textos fijos en `data.ts`; nada de datos de ejemplo en la app.
- Si se cambia la forma de lo guardado, mantener compatible `loadSaved()` o cambiar la clave `golden-chip:v1`.
- Si se cambia `public/sw.js`, subir `CACHE`.
- Tono del producto (ver README): nunca juzga, sin mensajes negativos ni colores agresivos, más diseño que números.
- Trabajar en una rama, no directo en `master`.
- `gh` siempre con `$env:GH_CONFIG_DIR = "$PWD\.gh"` (carpeta `.gh/` ignorada en git).

## Aprendizajes

- 2026-12-19: La app real es la SPA de `src/prototype/`; se borró el código de TanStack Start que dejó Lovable y no se usaba.
- 2026-12-19: El checkout tiene finales de línea CRLF (`core.autocrlf`); por eso `.prettierrc` lleva `"endOfLine": "auto"`. Sin eso, `lint` da miles de errores.
- 2026-12-19: En el Bash de Claude, los heredocs (`<<EOF`) fallan en esta PC; escribir los scripts y mensajes de commit con la herramienta Write.
