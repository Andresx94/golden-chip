# 🌙 Golden Chip

> *Disfruta la noche. Mantén el ritmo.*

Golden Chip es una aplicación de bienestar social que acompaña a las personas durante sus noches. No es una calculadora de alcohol. Es una experiencia visual que ayuda a mantener el ritmo sin juzgar, sin interrumpir, sin números fríos.

---

## Stack

- **React 19** + **TypeScript**
- **TanStack Router** — enrutamiento type-safe
- **TanStack Start** — framework fullstack con SSR
- **Tailwind CSS v4**
- **Framer Motion** — animaciones y transiciones
- **Vite** — bundler
- **Bun** — package manager y runtime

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
│   │   └── PhoneFrame     # Marco de teléfono para el prototipo
│   ├── screens/           # Pantallas de la app
│   │   ├── Onboarding     # Splash, Welcome, ChooseNight
│   │   ├── Dashboard      # Pantalla principal
│   │   ├── DrinkFlow      # AddDrink, DrinkDetails, ChipCeremony
│   │   ├── WaterFood      # Agua y comida
│   │   ├── TimelineMoodNudges  # Timeline, Mood, Nudges
│   │   ├── SummaryHistory # Resumen de noche e historial
│   │   └── SettingsDesign # Ajustes, apariencia, temas, design system
│   ├── data.ts            # Bebidas, tamaños, moods, nudges, historial
│   ├── store.tsx          # Estado global de la app
│   ├── themes.ts          # Temas visuales
│   ├── types.ts           # Tipos TypeScript
│   └── Prototype.tsx      # Entry point del prototipo
├── routes/                # Rutas TanStack Router
├── components/ui/         # Componentes shadcn/ui
└── lib/                   # Utilidades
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
| `timeline` | Línea de tiempo de la noche |
| `mood` | Estado de ánimo actual |
| `nudges` | Recordatorios suaves |
| `summary` | Resumen al final de la noche |
| `history` | Historial de noches anteriores |
| `settings` | Configuración |
| `appearance` | Apariencia visual |
| `themes` | Selector de temas |
| `designSystem` | Sistema de diseño interno |

---

## Correr el proyecto

```bash
bun install
bun dev
```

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
