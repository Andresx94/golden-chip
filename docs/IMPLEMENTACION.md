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

Las únicas dependencias de la app son `react`, `react-dom` y `framer-motion`. Los componentes de shadcn, Radix, TanStack y demás que trajo la plantilla de Lovable se quitaron el 2026-12-19 porque no se usaban.

## Animaciones y rendimiento en el teléfono

En el teléfono los cambios de pantalla iban lentos. Las causas y cómo quedó:

- **Cielo (`LivingSky`):** antes cada pantalla montaba el suyo (con 40 a 90 partículas animadas por JavaScript y el fondo apareciendo en 1,4 s). Ahora hay **uno solo** en `Prototype.tsx`, fuera de las pantallas; `skyFor()` decide el cielo de cada pantalla. En pantallas táctiles usa el 40 % de las partículas (70 % en la PC).
- **Cambio de pantalla:** antes `AnimatePresence mode="wait"` esperaba a que la pantalla saliera (0,35 s) para montar la nueva y animarla (otros 0,35 s). Ahora la nueva entra a la vez que la otra se va (0,18 s y 0,1 s), solo con opacidad.
- **Lo que se repite sin fin** (partículas, brillo del cielo, fichas, vaso): animaciones CSS en `styles.css` (`sky-*`, `chip-sway`, `glass-bob`) que solo cambian opacidad o transform, así el navegador las hace en la GPU.
- **Sin blur:** el brillo del cielo es un degradado radial (no hace falta `blur-3xl`) y `glass-panel` ya no usa `backdrop-filter` (en Chrome de Android no se aplicaba igual: el CSS compilado solo dejaba la versión `-webkit-`).
- **Movimiento reducido:** el del sistema o el de Ajustes apaga las animaciones CSS (clase `reduce-motion` en el marco) y las de framer-motion (`MotionConfig`).

## Cómo funciona la noche

- **Datos guardados** (`storage.ts`): `night` (inicio, fichas del plan y lista de registros con su hora real `at`), `history` (noches cerradas, máximo 60), `themeId`, `skyOverride`, `prefs` y `onboarded`. Se guarda en cada cambio. Si lo guardado está dañado, se usan los valores por defecto en vez de romper la app.
- **Reloj** (`store.tsx`): `now` se actualiza cada 30 s y al volver a la app (`visibilitychange`, `focus`). Todo lo que depende del tiempo se calcula desde `now`, así que se mantiene al día aunque el teléfono haya estado bloqueado.
- **Fichas por trago** (`data.ts`, `DRINKS` y `SIZES`): 1 ficha = 1 trago estándar (cerveza, copa de vino, shot). Coctel y doble = 2, submarino = 3. Grande ×1,5 y Doble ×2, redondeado y mínimo 1 (`chipsForDrink`).
- **Fichas encima** (`activeChips`): cada trago suma sus fichas y se resta **1 ficha por hora** (`CHIPS_PER_HOUR`). El store lo redondea a un decimal para que el número, el nivel y el medidor coincidan. El vaso y el medidor se llenan con 8 (`FULL_GLASS_CHIPS`). Es un estimado para jugar, **no una medida médica**.
- **Niveles** (`LEVELS`, `levelFor`, `adviceFor`): según las fichas encima, con humor y colores suaves. Desde 6 dice "hoy no manejas".
- **Buen ritmo** (`minutesToPace`): 1 ficha encima o menos (`PACE_CHIPS`); el tablero dice cuánto falta para volver.
- **Agua** (`waterOwed`): toca 1 vaso cada `prefs.waterEvery` fichas gastadas (2 por defecto, de 1 a 4 en Ajustes).
- **Logros** (`badgesFor`): Hidratado, Con base, Paso de tortuga (2 o más tragos sin pasar de 2 encima) y Dentro del plan. **Puntaje** (`rhythmScore`): resta pasarse del plan, deber agua y acumular más de 2 encima; comer suma.
- **Registrar:** "+ Agua" guarda con un toque; "+ Trago" y "+ Comida" abren una hoja y guardan al tocar la opción. Todo registro muestra un aviso (`Toast`, 6 s) con **Deshacer**; quitar desde "Mi noche" también se puede deshacer.
- **Cielo:** según la hora real (`skyPhaseFor`), o fijo si se eligió uno en Ajustes.
- **Avisos** (`nudgesFor`): dependen de lo que pasó: taxi (6 o más encima), agua que toca, plan superado, trago reciente, comida (más de 2 h).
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
