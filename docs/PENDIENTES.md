# Pendientes de Golden Chip

Lo que falta hacer, lo que se podría mejorar y lo que hay que decidir. Cómo está hecha la app: [IMPLEMENTACION.md](IMPLEMENTACION.md).

## Por decidir (Andres)

- [ ] **Login de `gh` del proyecto y subir las ramas.** Hay que crear la sesión de `gh` propia del proyecto (`.gh/`, ignorada en git) para subir sin usar las credenciales guardadas en Windows, que pueden ser las de la cuenta del trabajo. Nunca guardar tokens en el repo ni en la config global. Ramas locales listas: `docs/claude-md` y `feat/pwa-review`.
- [ ] **Publicar la app.** Para instalarla en el teléfono tiene que estar en internet con HTTPS. Al 2026-12-19 no estaba publicada (no existe la rama `gh-pages`). Opciones en IMPLEMENTACION.md → "Publicar". Quedaría pública: decidir si está bien, y si el repo es público o privado (Pages en un repo privado necesita plan de pago).
- [ ] **`package-lock.json` suelto.** Se usa porque en esta PC no hay bun. Opciones: ignorarlo en `.gitignore`, versionarlo y dejar `bun.lock` solo para Lovable, o instalar bun en la PC.
- [ ] **Lovable.** Se borró el código de TanStack Start (rutas, router, server) porque la app no lo usaba. Si se vuelve a editar desde Lovable, revisar que Lovable no lo recree ni se rompa.

## Hecho en la revisión general (2026-12-19, rama `feat/pwa-review`)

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
- [ ] **Dependencias que sobran** en `package.json`: `@tanstack/*`, gran parte de Radix/shadcn, `recharts`, `react-hook-form`, `zod`, etc. No entran en el build, pero hacen lenta la instalación. Quitarlas pide regenerar `bun.lock` con bun.
- [ ] **Tests** de `logic.ts` (fichas activas, avisos, puntaje) con Vitest, y un CI que corra `tsc`, `lint` y `build`.
- [ ] **Exportar o respaldar** la historia (por ejemplo a un archivo), ya que solo vive en el teléfono.
- [ ] **Avisos con notificación** del sistema (por ejemplo, recordar agua) usando el service worker. Pide permiso al usuario.
- [ ] Revisar textos y colores del resumen con algunos temas (texto oscuro sobre cielo oscuro).
- [ ] `vite-tsconfig-paths` se puede reemplazar por `resolve.tsconfigPaths: true` de Vite 8.
