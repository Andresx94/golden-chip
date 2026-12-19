# 🌙 Golden Chip

> *Disfruta la noche. Mantén el ritmo.*

Golden Chip es una aplicación de bienestar social que acompaña a las personas durante sus noches. No es una calculadora de alcohol. Es una experiencia visual que ayuda a mantener el ritmo sin juzgar, sin interrumpir, sin números fríos.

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
│   │   ├── ActiveGlass    # Vaso que representa el Alcohol Activo
│   │   ├── MoodPill       # Estado emocional del usuario
│   │   ├── ChipRow        # Fila de chips gastadas
│   │   ├── BottomSheet    # Sheet inferior para acciones
│   │   └── PhoneFrame     # Pantalla completa en el teléfono; marco de teléfono en la PC
│   ├── screens/           # Pantallas de la app
│   │   ├── Onboarding     # Splash, Welcome, ChooseNight
│   │   ├── Dashboard      # Pantalla principal
│   │   ├── DrinkFlow      # AddDrink, DrinkDetails, ChipCeremony
│   │   ├── WaterFood      # Agua y comida
│   │   ├── TimelineMoodNudges  # Timeline, Mood, Nudges
│   │   ├── SummaryHistory # Resumen de noche e historial
│   │   └── SettingsDesign # Ajustes y temas
│   ├── data.ts            # Bebidas, tamaños, comidas, moods, nudges
│   ├── logic.ts           # Reglas: fichas activas, cielo según la hora, avisos, puntaje
│   ├── storage.ts         # Guardado en el teléfono (localStorage)
│   ├── store.tsx          # Estado global de la app y navegación
│   ├── themes.ts          # Temas visuales
│   ├── types.ts           # Tipos TypeScript
│   └── Prototype.tsx      # Entrada de la app
├── pwa.ts                 # Service worker y botón "Instalar"
├── components/ui/         # Componentes shadcn/ui (de la plantilla, sin uso hoy)
└── lib/                   # Utilidades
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
| `choose` | Elegir tipo de noche |
| `dashboard` | Vista principal con cielo, chips y mood |
| `addDrink` | Sheet para agregar bebida |
| `drinkDetails` | Detalle de la bebida seleccionada |
| `chipAnim` | Ceremonia de la Golden Chip |
| `water` | Registrar agua |
| `food` | Registrar comida |
| `timeline` | Línea de tiempo de la noche (se puede quitar un registro) |
| `mood` | Estado de ánimo y curva real de la noche |
| `nudges` | Recordatorios suaves |
| `summary` | Resumen de la noche; desde aquí se cierra y se guarda |
| `history` | Noches cerradas (solo en este teléfono) |
| `settings` | Instalar la app, fichas, tema, cielo, preferencias y borrar datos |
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
- El producto nunca juzga

---

## Lo que NO es Golden Chip

- No es una app médica
- No es una calculadora de alcohol
- No promueve el consumo
- No es una app de fiestas

Es una **aplicación de bienestar social**.
