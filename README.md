# 🌙 Golden Chip

> *Disfruta la noche. Mantén el ritmo.*

Golden Chip es una aplicación de bienestar social que acompaña a las personas durante sus noches. No es una calculadora de alcohol. Es una experiencia visual que ayuda a mantener el ritmo sin juzgar, sin interrumpir, sin números fríos.

## Cómo se juega

- **1 ficha = 1 trago estándar:** una cerveza, una copa de vino o un shot. Un coctel o un doble = 2; un submarino = 3. Los tamaños Grande (×1,5) y Doble (×2) multiplican.
- **Tu cuerpo gasta 1 ficha por hora.** Las **fichas encima** son lo que llevas ahora: cada trago suma y el tiempo resta. Si tomas más rápido de lo que el cuerpo gasta, se acumulan.
- **Cómo vas:** un medidor con niveles con humor, de "Fresco como lechuga" a "Más torcido que un sacacorchos", y cuánto falta para volver a **buen ritmo** (1 ficha encima o menos).
- **Agua:** te toca 1 vaso cada 2 fichas (se cambia en Ajustes). La app lleva la cuenta.
- **Tu plan:** eliges cuántas fichas quieres gastar en la noche.
- **Logros:** Hidratado, Con base, Paso de tortuga y Dentro del plan, más un puntaje de ritmo.
- Cada registro sale en un aviso con **Deshacer**, y en "Mi noche" se puede quitar cualquiera.

Es un juego y un estimado: no es una medida médica ni sirve para saber si puedes manejar. Si tomaste, no manejes.

---

## Stack

- **React 19** + **TypeScript**, como página única (SPA) con **Vite**
- **PWA**: se instala en el teléfono (Android: app instalada; iPhone: acceso directo a pantalla completa) y funciona sin internet
- **Tailwind CSS v4**
- **Framer Motion** — animaciones y transiciones
- Sin servidor ni cuentas: todo se guarda en el teléfono (`localStorage`)

Detalle técnico, cómo probar y cómo publicar: [docs/IMPLEMENTACION.md](docs/IMPLEMENTACION.md).

---

## Estructura del proyecto

```
src/
├── prototype/
│   ├── components/        # Componentes visuales core
│   │   ├── GoldenChip     # La chip animada, corazón de la UI
│   │   ├── LivingSky      # Cielo dinámico que evoluciona con la noche
│   │   ├── ActiveGlass    # Vaso con las fichas encima
│   │   ├── NightMeter     # Medidor "Cómo vas" (de Fresco a Torcido)
│   │   ├── Toast          # Aviso de abajo con "Deshacer"
│   │   ├── MoodPill       # Etiqueta de estado (vista previa de temas)
│   │   ├── ChipRow        # Fila de chips gastadas
│   │   ├── BottomSheet    # Sheet inferior para acciones
│   │   └── PhoneFrame     # Pantalla completa en el teléfono; marco de teléfono en la PC
│   ├── screens/           # Pantallas de la app
│   │   ├── Onboarding     # Splash, bienvenida, "Cómo se juega", elegir fichas
│   │   ├── Dashboard      # Tablero "Cómo vas" y barra de pestañas
│   │   ├── DrinkFlow      # Hojas + Trago y + Comida, ceremonia de la ficha
│   │   ├── MyNight        # "Mi noche" (logros y registros) y "Cómo vas" en detalle
│   │   ├── SummaryHistory # Resumen de noche e historial
│   │   └── SettingsDesign # Ajustes y temas
│   ├── data.ts            # Tragos y fichas, tamaños, comidas, niveles, avisos, guía
│   ├── logic.ts           # Reglas: fichas activas, cielo según la hora, avisos, puntaje
│   ├── storage.ts         # Guardado en el teléfono (localStorage)
│   ├── store.tsx          # Estado global de la app y navegación
│   ├── themes.ts          # Temas visuales
│   ├── types.ts           # Tipos TypeScript
│   └── Prototype.tsx      # Entrada de la app
├── pwa.ts                 # Service worker y botón "Instalar"
└── styles.css             # Tailwind, temas y animaciones CSS
public/
├── manifest.webmanifest   # Datos para instalar la app
├── sw.js                  # Service worker (offline y actualizaciones)
└── icons/                 # Iconos de la app
```

---

## Pantallas

| Pantalla | Descripción |
|---|---|
| `splash` | Animación de entrada |
| `welcome` | Bienvenida al usuario |
| `guide` | "Cómo se juega": 4 tarjetas (también con el botón "?") |
| `choose` | Elegir las fichas de la noche |
| `dashboard` | "Cómo vas": fichas encima, nivel, plan, agua, logros y botones + Trago / + Agua / + Comida |
| `addDrink` | Hoja para elegir tamaño y trago (se guarda con un toque) |
| `food` | Hoja para elegir comida (se guarda con un toque) |
| `chipAnim` | La ficha cae al vaso (1 s, se salta al tocar) |
| `timeline` | "Mi noche": puntaje, logros y registros (Quitar con Deshacer) |
| `mood` | "Cómo vas" en detalle: curva de la noche y niveles |
| `summary` | Resumen de la noche; desde aquí se cierra y se guarda |
| `history` | Noches cerradas (solo en este teléfono) |
| `settings` | Instalar la app, fichas, agua cada X fichas, cómo se juega, tema, cielo, preferencias y borrar datos |
| `themes` | Selector de temas |

---

## Correr el proyecto

```bash
npm install      # o bun install
npm run dev      # http://localhost:5173/golden-chip/
```

Para probarla como en el teléfono (con service worker): `npm run build` y `npm run preview`.

---

## Filosofía

- Las personas vienen primero — sin mensajes negativos, sin miedo, sin colores agresivos
- El diseño comunica más que los números — el cielo, las chips, el vaso y el mood cuentan la historia
- Menos información, más contexto
- Cada interacción debe sentirse premium
- El producto nunca juzga: el humor se ríe de la noche, nunca de la persona ni de otros
- Fácil como un juego: todo se registra con un toque y se puede deshacer

---

## Lo que NO es Golden Chip

- No es una app médica
- No es una calculadora de alcohol
- No promueve el consumo
- No es una app de fiestas

Es una **aplicación de bienestar social**.
