# Pendientes de Golden Chip

Lo que falta hacer, lo que se podría mejorar y lo que hay que decidir. Cómo está hecha la app: [IMPLEMENTACION.md](IMPLEMENTACION.md).

## Por decidir (Andres)

- [ ] **Probar en un teléfono real** la versión publicada: que deslizar las tarjetas sea cómodo, instalarla, usar una noche y abrirla en modo avión.
- [ ] **Frases:** Andres corrige las que no suenen cochabambinas (`src/lib/phrases.ts`). Las palabras salen de glosarios de internet, no de una fuente oficial.
- [ ] **Rama `gh-pages`** en GitHub: tiene la versión vieja y ya no se usa. Se puede borrar.
- [ ] **Avisos de GitHub Actions:** `actions/checkout@v4` y `upload-pages-artifact@v3` usan Node 20, que GitHub ya da por viejo. Subir de versión cuando haya una nueva.
- [ ] **`package-lock.json` suelto.** Se usa porque en esta PC no hay bun. Opciones: ignorarlo en `.gitignore`, versionarlo y dejar `bun.lock` solo para Lovable, o instalar bun en la PC.
- [ ] **Lovable.** Se borró el código de TanStack Start (rutas, router, server) porque la app no lo usaba. Si se vuelve a editar desde Lovable, revisar que Lovable no lo recree ni se rompa.

- [ ] **`bun.lock` desactualizado** desde que se quitaron dependencias (la última vez, `framer-motion` y Tailwind). El workflow corre `bun install` sin `--frozen-lockfile`, así que publica igual. Para dejarlo al día: instalar bun en la PC (o `npx bun install`) y subir el `bun.lock` nuevo.
- [ ] **Un nivel de frases por ficha** (del 1 al 8), después de que Andres corrija la lista. Hoy un nivel abarca varias fichas.
- [ ] Idea para después: ver en vivo los contadores de todo el grupo. Necesita un servidor.

## Hecho: temporizador y tarjetas (2026-12-25, rama `feat/ritmo`)

- [x] Se ve cómo se queman las fichas: Reloj, Arena o Curva, con la hora de inicio.
- [x] El diseño y el temporizador se deslizan como tarjetas; el color cambia con un toque. Todo también en Ajustes, con vista previa.
- [x] "Terminar noche" con ícono, compartir más discreto y palanca nueva debajo de los botones.

## Hecho en el rediseño (2026-12-24, rama `rediseno`)

- [x] Interfaz nueva desde cero: medidor con número y frase, modo contador, cierre, historial con detalle y ajustes.
- [x] 5 diseños y 14 paletas para elegir. Más de 150 frases, distintas de subida y de bajada.
- [x] Se conservan los datos de la versión anterior. Abre sin internet desde la primera visita.
- [x] Se borró `src/prototype/`, `framer-motion` y Tailwind.

## Hecho en la experiencia de juego (2026-12-19, rama `feat/juego-intuitivo`)

- [x] Reglas visibles: 1 ficha = 1 trago estándar, el cuerpo gasta 1 por hora, fichas encima, agua cada X fichas, tu plan.
- [x] Tablero "Cómo vas" con medidor y niveles con humor; cuánto falta para volver a buen ritmo.
- [x] + Trago, + Agua, + Comida con un toque; aviso con Deshacer; ceremonia de 1 s que se salta.
- [x] "Mi noche" con puntaje, logros y Quitar (con Deshacer). Guía "Cómo se juega" (al empezar y con "?").
- [x] Siempre visible: es un estimado y un juego; si tomaste, no manejes.

## Hecho en rendimiento y limpieza (2026-12-19, rama `perf/transiciones-y-limpieza`)

- [x] Cambios de pantalla rápidos: un solo cielo, sin `mode="wait"`, animaciones que se repiten en CSS, sin blur (detalle en IMPLEMENTACION.md).
- [x] Se quitaron `src/components/ui/` (shadcn), `src/hooks/`, `src/lib/`, `components.json`, `tw-animate-css`, `vite-tsconfig-paths` (ahora `resolve.tsconfigPaths` de Vite 8), `gh-pages` y el script `deploy`, y unas 50 dependencias sin uso. CSS de 72 KB a 25 KB.

## Hecho en la revisión general (2026-12-19, PR #1)

- [x] Sesión de `gh` propia del proyecto (`.gh/`, con permiso `workflow`). Las ramas se suben con esa sesión, nunca con las credenciales de Windows.
- [x] Publicada en GitHub Pages con el workflow (origen "GitHub Actions").

- [x] Se guarda todo en el teléfono: la noche, la historia, el tema y las preferencias sobreviven a recargar o cerrar la app.
- [x] El tiempo corre: el reloj se actualiza cada 30 s y al volver a la app. El vaso baja 1 ficha por hora, el cielo sigue la hora real y los avisos responden a lo que pasó.
- [x] Sin datos de ejemplo: la línea, el historial, el resumen y la curva usan datos reales.
- [x] Cerrar la noche guarda el resumen en la historia y deja lista la siguiente. Se puede borrar la historia o todos los datos.
- [x] Navegación: el botón atrás de Android funciona y ya no repite un trago guardado.
- [x] PWA: manifest, iconos, service worker (sin internet y con actualización automática), botón "Instalar" en Ajustes e instrucciones para iPhone.
- [x] En el teléfono ocupa toda la pantalla (antes se salía de ancho), respeta la barra de estado y la barra de gestos, y la barra de estado falsa "9:41" solo aparece en el marco de la PC.
- [x] Ajustes que funcionan: vibración, movimiento reducido, sin avisos y cielo automático o fijo.
- [x] Comida: las opciones se pueden elegir y se guardan. Textos corregidos ("¿Un vino, entonces?", "Disfruta tu…").
- [x] Se borraron la plantilla TanStack Start sin uso, la pantalla "Sistema de diseño" y "Apariencia" (sobraban).
- [x] `lang="es"`, metadatos en español, README al día, formato con prettier y lint sin errores.

## Mejoras posibles

- [ ] **Tests** de `lib/night.ts` y `lib/storage.ts` con Vitest, y un CI que corra `tsc`, `lint` y `build`.
- [ ] **Exportar o respaldar** la historia (por ejemplo a un archivo), ya que solo vive en el teléfono.
- [ ] **Avisos con notificación** del sistema (por ejemplo, recordar agua) usando el service worker. Pide permiso al usuario.
