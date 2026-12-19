# Golden Chip

Prototipo visual de una app móvil de bienestar social que acompaña la noche ("Disfruta la noche. Mantén el ritmo."). Lleva bebidas como "chips", agua, comida, ánimo y avisos suaves, sin juzgar. La idea del producto y la lista de pantallas están en el [README.md](README.md).

- Repo: `Andresx94/golden-chip`, rama `master`.
- Conectado a **Lovable**: leer [AGENTS.md](AGENTS.md). No reescribir historia ya subida (nada de force push, rebase, amend ni squash de commits publicados), y lo que se sube a `master` se sincroniza con Lovable, así que `master` siempre debe compilar.
- Respuestas y textos de la UI en español.
- **Pendientes, dudas y cosas a revisar** (incluida la revisión general del proyecto): [docs/PENDIENTES.md](docs/PENDIENTES.md). Leerlo al empezar y tenerlo al día.

## Stack

- React 19 + TypeScript (strict) + Vite 8. Es una SPA: `index.html` → `src/main.tsx` → `<Prototype />`.
- Tailwind CSS v4 (`src/styles.css`), shadcn/ui (Radix) en `src/components/ui/`, `framer-motion`, `lucide-react`.
- Sin backend ni API: el estado vive en un Context (`src/prototype/store.tsx`) y los datos son fijos (`src/prototype/data.ts`).
- Alias `@/*` → `src/*` (por `vite-tsconfig-paths`), aunque `src/prototype/` usa imports relativos.

## Estructura

- `src/prototype/`: **aquí está la app**. `Prototype.tsx` (entrada y navegación entre pantallas), `screens/`, `components/` (GoldenChip, LivingSky, ActiveGlass…), `store.tsx`, `data.ts`, `themes.ts`, `types.ts`.
- `src/components/ui/`, `src/hooks/`, `src/lib/`: piezas de shadcn y utilidades (`cn`).
- **Restos de la plantilla TanStack Start de Lovable, hoy sin uso**: `src/router.tsx`, `src/routes/`, `src/routeTree.gen.ts`, `src/server.ts`, `src/start.ts` y las dependencias `@tanstack/*`. `vite.config.ts` no carga el plugin de TanStack, así que no entran en la app. No tocarlos sin preguntar (Lovable puede volver a usarlos). El README todavía habla de TanStack Router/Start como si estuviera activo.

## Comandos

El gestor oficial es **bun** (`bun.lock`, `bunfig.toml` y el README). `package-lock.json` no va en git (se sacó a propósito en `24d9306`).

```powershell
bun install
bun dev          # servidor local (la app vive en /golden-chip/)
bun run build    # compila a dist/
bun run preview
bun run lint
bun run format   # prettier: ancho 100, comillas dobles, coma final
```

- No hay tests. Para comprobar un cambio: `bun run build` y `bun run lint` sin errores, y mirarlo en el navegador.
- `bunfig.toml` no instala versiones con menos de 24 h. Preguntar antes de agregar una excepción ahí.
- `bun run deploy` compila y publica `dist/` en GitHub Pages (`gh-pages`, base `/golden-chip/`). Es algo público: solo cuando Andres lo pida.

## Convenciones

- Componentes en PascalCase (`Dashboard.tsx`) con `export function` con nombre; archivos de shadcn y hooks en kebab-case (`use-mobile.tsx`).
- Textos escritos directo en los componentes, sin i18n.
- Tono del producto (ver README): nunca juzga, sin mensajes negativos ni colores agresivos, más diseño que números.
- Trabajar en una rama, no directo en `master`.
- `gh` siempre con `$env:GH_CONFIG_DIR = "$PWD\.gh"` (carpeta `.gh/` ignorada en git).

## Aprendizajes

- 2026-12-19: La app real es la SPA de `src/prototype/`; el código de TanStack Start que dejó Lovable no se usa. Probar con `bun run build`, porque no hay tests.
