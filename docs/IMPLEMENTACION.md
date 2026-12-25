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
| `src/App.tsx` | Decide la pantalla, pone los colores y enlaza el botón atrás de Android. |
| `src/useGame.ts` | Estado, reloj y acciones (marcar, quitar, cerrar la noche). |
| `src/lib/night.ts` | Reglas sin React: nivel, agua que toca, cierre, formatos. |
| `src/lib/phrases.ts` | Frases por nivel, de subida y de bajada. |
| `src/lib/looks.ts` | Diseños y paletas. |
| `src/lib/storage.ts` | Lee, valida y guarda en `localStorage`. |
| `src/components/Meter.tsx` | Los 5 diseños del medidor. |
| `src/components/Burn.tsx` | El temporizador: reloj, arena o curva. Tiene su propio reloj de 1 s. |
| `src/components/Swipe.tsx` | Tarjeta que se desliza (dedo, mouse o flechas) para elegir de una lista. |
| `src/components/ShareSheet.tsx` | Menú de compartir: WhatsApp, Facebook, copiar y el del teléfono. |
| `src/screens/` | Inicio, noche, cierre, historial y ajustes. |
| `src/pwa.ts` | Service worker (solo en la versión compilada), recarga con versión nueva y botón "Instalar". |
| `public/manifest.webmanifest`, `public/icons/` | Nombre, colores e iconos para instalarla. |
| `public/sw.js` | Service worker hecho a mano. |

Las únicas dependencias de la app son `react` y `react-dom`. El 2026-12-24 se rehízo la interfaz desde cero y se quitaron `framer-motion` y Tailwind.

## Cómo funciona la noche

- **Nivel** (`levelAt`): cada trago suma 1 ficha y se resta 1 por hora. Lleno = 8 (`FULL`). Es un estimado para jugar, **no una medida médica**.
- **Temporizador:** muestra lo que falta para que se queme la ficha en curso; otro trago se suma a la cola y no cambia ese tiempo. La curva sale de `levelPath`.
- **Frase** (`phraseFor`): según el nivel. Si pasaron más de 40 minutos sin tomar, usa las de bajada. El turno avanza con cada trago y cada 12 minutos; cada noche baraja las listas en otro orden.
- **Agua** (`thirst`): 1 vaso cada `waterEvery` tragos (2 por defecto). Dos secos o sorbos cuentan como un trago.
- **Contador:** los secos y sorbos no suben el medidor. Al volver, dice "fichas o más".
- **Quitar:** borra lo último que se marcó en el modo actual.
- **Noche olvidada:** si pasan 8 horas sin tocar nada, la app abre en el cierre.
- **Reloj:** se actualiza cada 15 s y al volver a la app. Todo se calcula con la hora guardada de cada registro.
- **Botón atrás:** cada pantalla entra al historial del navegador, así que atrás vuelve en vez de cerrar la app.

## Datos guardados

Clave `golden-chip:v2`: `design`, `palette`, `burn`, `waterEvery`, `vibrate`, `swiped`, `plan`, `night` y `history` (máximo 100 noches, con su detalle). Los registros son `{k, t}`: `d` trago, `w` agua, `s` seco, `b` sorbo.

Si no existe, se lee una vez `golden-chip:v1` (la versión anterior) y se pasan la noche en curso, el historial y las preferencias. Las noches viejas no tienen detalle porque la versión anterior lo borraba. Si algo está dañado, se usan los valores por defecto.

## Actualizaciones (por qué ya no se queda pegada)

`public/sw.js`:

- **Páginas:** primero la red. Así, si hay versión nueva, llega en la siguiente apertura. Sin internet, usa la copia guardada.
- **`/assets/`:** los archivos llevan un hash en el nombre, así que se guardan una vez y no cambian.
- **Primera visita:** al instalarse guarda también el código, los estilos y las letras, para abrir sin internet desde el principio.
- **Lo demás:** sirve la copia guardada y la renueva por detrás.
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
