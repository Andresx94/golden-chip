# Pendientes de Golden Chip

Lo que falta hacer, lo que se podría mejorar y lo que hay que decidir. Salió de la primera lectura del proyecto (2026-12-19). Es la base para la **revisión general** que viene: nada de esto está hecho todavía.

## Por decidir (Andres)

- [ ] **`package-lock.json` suelto.** Se sacó de git a propósito (commit `24d9306`), pero sigue en la carpeta y `.gitignore` no lo ignora, así que puede volver a entrar en un commit por error. Parece que se creó al instalar con npm, cuando el gestor del proyecto es bun. Opciones: ignorarlo en `.gitignore`, borrarlo y reinstalar con `bun install`, o dejarlo como está.
- [ ] **Credenciales para subir a GitHub (token).** En esta PC `git push` usa el administrador de credenciales de Git para Windows, que puede tener guardada la cuenta del trabajo y no la de `Andresx94`. Lo seguro es usar la sesión de `gh` propia del proyecto (`.gh/`, ignorada en git) y no guardar tokens en el repo ni en la configuración global. Falta crear esa sesión y decidir cómo se sube siempre.
- [ ] **¿Está "libre" (público)?** Revisar si el repo `Andresx94/golden-chip` y su GitHub Pages (`/golden-chip/`) son públicos, y si eso está bien. `bun run deploy` publica en Pages.
- [ ] **Restos de TanStack Start de Lovable.** `src/router.tsx`, `src/routes/`, `src/routeTree.gen.ts`, `src/server.ts`, `src/start.ts` y las dependencias `@tanstack/*` no se usan (la app es la SPA de `src/prototype/`). Decidir si se borran o se quedan por si Lovable los vuelve a usar.

## Revisión general (por hacer)

- [ ] Revisar `src/prototype/` completo: pantallas, `store.tsx`, `data.ts`, temas, y que el flujo funcione de punta a punta.
- [ ] Seguridad: no hay `.env`, ni backend, ni claves en el código (búsqueda rápida del 2026-12-19). Repasar `src/lib/lovable-error-reporting.ts` y `src/lib/error-capture.ts` para ver qué envían y a dónde.
- [ ] Dependencias que sobran: `@tanstack/react-query`, router, start y otras que la SPA no importe.
- [ ] Probar que `bun install`, `bun dev`, `bun run build` y `bun run lint` funcionan sin errores.

## Mejoras posibles

- [ ] **README desactualizado:** dice que usa TanStack Router/Start con SSR, pero hoy es una SPA de Vite.
- [ ] **Idioma:** la UI está en español, pero `index.html` tiene `<html lang="en">` y metadatos en inglés.
- [ ] **Formato:** hay archivos que no siguen el `.prettierrc` (líneas de más de 100). Pasar `bun run format` en un commit aparte.
- [ ] **Sin tests ni CI:** no hay script `test` ni GitHub Actions. Al menos un CI que corra `build` y `lint`.
- [ ] `dist/` queda en el disco (está ignorado en git, no es un problema; solo se borra si molesta).
