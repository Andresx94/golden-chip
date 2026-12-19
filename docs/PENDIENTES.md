# Pendientes de Golden Chip

Lo que falta hacer, lo que se podría mejorar y lo que hay que decidir. Cómo está hecha la app: [IMPLEMENTACION.md](IMPLEMENTACION.md).

## Por decidir (Andres)

- [ ] **Probar en el teléfono** la versión publicada (https://andresx94.github.io/golden-chip/): instalarla, usar una noche y abrirla en modo avión. El service worker no se pudo comprobar desde el navegador de Claude con el sitio publicado (en local sí funcionó).
- [ ] **Rama `gh-pages`** en GitHub: tiene la versión vieja y ya no se usa. Se puede borrar.
- [ ] **Avisos de GitHub Actions:** `actions/checkout@v4` y `upload-pages-artifact@v3` usan Node 20, que GitHub ya da por viejo. Subir de versión cuando haya una nueva.
- [ ] **`package-lock.json` suelto.** Se usa porque en esta PC no hay bun. Opciones: ignorarlo en `.gitignore`, versionarlo y dejar `bun.lock` solo para Lovable, o instalar bun en la PC.
- [ ] **Lovable.** Se borró el código de TanStack Start (rutas, router, server) porque la app no lo usaba. Si se vuelve a editar desde Lovable, revisar que Lovable no lo recree ni se rompa.

- [ ] **`bun.lock` desactualizado** desde que se quitaron dependencias (rama `perf/transiciones-y-limpieza`). El workflow corre `bun install` sin `--frozen-lockfile`, así que publica igual. Para dejarlo al día: instalar bun en la PC (o `npx bun install`) y subir el `bun.lock` nuevo.
- [ ] **Probar la fluidez en el teléfono** con la versión nueva: el navegador de Claude corre en segundo plano y no deja medir cuadros por segundo.
- [ ] **Probar el juego en una noche real:** ¿se entienden las fichas, el agua cada 2 y los niveles? ¿Los textos dan risa sin molestar? Ajustar `DRINKS`, `LEVELS` y `WATER_EVERY_OPTIONS` en `data.ts` según lo que se vea.
- [ ] Ideas para después: avisos con notificación cuando toca agua, que el agua tomada antes "adelante" la siguiente, y logros entre noches (rachas).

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

- [ ] **Probar en un teléfono real** (Android e iPhone) cuando esté publicada: instalar, usar una noche entera, modo avión.
- [ ] **Tests** de `logic.ts` (fichas activas, avisos, puntaje) con Vitest, y un CI que corra `tsc`, `lint` y `build`.
- [ ] **Exportar o respaldar** la historia (por ejemplo a un archivo), ya que solo vive en el teléfono.
- [ ] **Avisos con notificación** del sistema (por ejemplo, recordar agua) usando el service worker. Pide permiso al usuario.
- [ ] Revisar textos y colores del resumen con algunos temas (texto oscuro sobre cielo oscuro).
