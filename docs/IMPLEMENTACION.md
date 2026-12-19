# Implementación de Golden Chip

Cómo está hecha la app por dentro y cómo se publica. Lo que falta o hay que decidir está en [PENDIENTES.md](PENDIENTES.md); qué es el producto, en el [README](../README.md).

## Qué es técnicamente

Una página web (SPA de React + Vite) que se **instala como app** en el teléfono (PWA):

- **Android (Chrome):** se instala de verdad, con icono, pantalla completa y sin barra del navegador. En Ajustes aparece "Instalar en el teléfono" cuando Chrome lo permite; si no, desde el menú ⋮ → "Instalar app".
- **iPhone (Safari):** Compartir → "Agregar a inicio". Queda como acceso directo a pantalla completa.
- Funciona **sin internet** después de abrirla una vez.
- **No hay servidor ni cuentas.** Todo se guarda en el propio teléfono (`localStorage`). Si se borran los datos del navegador o se desinstala la app, se pierde.

## Piezas

| Archivo | Qué hace |
| --- | --- |
| `src/main.tsx` | Arranca React y registra el service worker. |
| `src/pwa.ts` | Service worker (solo en la versión compilada), recarga cuando hay versión nueva y el botón "Instalar". |
| `public/manifest.webmanifest`, `public/icons/` | Nombre, colores e iconos para instalarla. |
| `public/sw.js` | Service worker hecho a mano (sin dependencias). |
| `src/prototype/store.tsx` | Estado de la app (React Context): navegación, reloj, noche, preferencias. |
| `src/prototype/storage.ts` | Lee y guarda en `localStorage` (clave `golden-chip:v1`), y valida lo leído. |
| `src/prototype/logic.ts` | Reglas sin React: fichas activas, cielo según la hora, avisos, puntaje, formatos de hora. |
| `src/prototype/data.ts` | Textos fijos: tragos, tamaños, comidas, avisos, ánimos. |
| `src/prototype/screens/` | Pantallas. `components/`: ficha, vaso, cielo, marco de teléfono. |

`src/components/ui/` son componentes de shadcn que vinieron con la plantilla de Lovable; la app no los usa hoy (Vite no los mete en el build).

## Cómo funciona la noche

- **Datos guardados** (`storage.ts`): `night` (inicio, fichas del plan y lista de registros con su hora real `at`), `history` (noches cerradas, máximo 60), `themeId`, `skyOverride`, `prefs` y `onboarded`. Se guarda en cada cambio. Si lo guardado está dañado, se usan los valores por defecto en vez de romper la app.
- **Reloj** (`store.tsx`): `now` se actualiza cada 30 s y al volver a la app (`visibilitychange`, `focus`). Todo lo que depende del tiempo se calcula desde `now`, así que se mantiene al día aunque el teléfono haya estado bloqueado.
- **Fichas activas** (`activeChips`): cada trago suma sus fichas y se resta **1 ficha por hora** (`CHIPS_PER_HOUR`). El vaso se ve lleno con 5 fichas activas (`FULL_GLASS_CHIPS`). Es una forma visual, **no una medida médica**.
- **Ánimo:** según las fichas activas (`moodFor`).
- **Cielo:** según la hora real (`skyPhaseFor`), o fijo si se eligió uno en Ajustes.
- **Avisos** (`nudgesFor`): dependen de lo que pasó: agua (más de 45 min sin agua), comida (más de 2 h), trago reciente, plan superado.
- **Cerrar la noche:** el resumen guarda la noche en la historia y deja todo listo para la siguiente.
- **Navegación:** la app tiene su propia pila de pantallas, enlazada con el historial del navegador, así que **el botón atrás de Android** vuelve a la pantalla anterior en vez de cerrar la app. Las pestañas de abajo y el final de cada flujo (`resetTo`) limpian la pila, para que atrás no repita un trago ya guardado.

## Actualizaciones (por qué ya no se queda pegada)

`public/sw.js`:

- **Páginas:** primero la red. Así, si hay versión nueva, llega en la siguiente apertura. Sin internet, usa la copia guardada.
- **`/assets/`:** los archivos llevan un hash en el nombre, así que se guardan una vez y no cambian.
- **Fuentes de Google y lo demás:** sirve la copia guardada y la renueva por detrás.
- Cuando la app vuelve a primer plano busca un `sw.js` nuevo. Si lo hay, este toma el control y la página se recarga sola una vez.
- Si se cambia la lógica de `sw.js`, hay que subir el número de `CACHE` para que se borren las copias viejas.

## Correr y probar

En esta PC no está instalado bun; se usa npm (`package-lock.json` solo en local, no va en git). Lovable usa bun (`bun.lock`).

```powershell
npm install
npm run dev       # http://localhost:5173/golden-chip/ (sin service worker)
npm run build     # compila a dist/
npm run preview   # http://localhost:4173/golden-chip/ (con service worker, como en el teléfono)
npm run lint
npx tsc --noEmit
```

- Para probar la instalación y el modo sin internet, usar `npm run preview` (el service worker no corre en `dev`).
- Para probar en el teléfono en la misma red: `npm run preview -- --host` y abrir `http://<IP-de-la-PC>:4173/golden-chip/`. Ojo: sin HTTPS el teléfono no instala la app ni usa el service worker; para eso hay que publicarla (abajo).
- Para empezar de cero: Ajustes → "Borrar todos los datos".

## Publicar

**Dirección:** https://andresx94.github.io/golden-chip/ (GitHub Pages, gratis porque el repo es público).

**Cómo se publica:** GitHub → Actions → "Publicar en GitHub Pages" → Run workflow (rama `master`). Compila con bun en GitHub y publica `dist/`. Desde la PC: `$env:GH_CONFIG_DIR = "$PWD\.gh"; gh workflow run deploy.yml --repo Andresx94/golden-chip --ref master`.

- Unir a `master` **no** publica solo: hay que correr el workflow.
- Desde el 2026-12-19 Pages usa "GitHub Actions" como origen. Antes publicaba desde la rama `gh-pages` (`npm run deploy`), que sigue en GitHub con la versión vieja y ya no se usa: se puede borrar. No usar `npm run deploy`: sube con las credenciales de Windows, que pueden ser las de la cuenta del trabajo.
- Publicar deja la app **pública** en internet: hacerlo solo cuando Andres lo pida.

Si algún día se publica en otra dirección (otro dominio o la raíz), hay que cambiar `base` en `vite.config.ts`. El manifest y el service worker usan rutas relativas, así que se adaptan solos.
