# Golden Chip

> **Se mudó** a [Andresx94/juegos](https://github.com/Andresx94/juegos), carpeta `golden-chip`. Este repositorio queda como respaldo: su página solo muestra un aviso con el enlace a la dirección nueva.

Un alcoholímetro de broma para el teléfono. Marcas cada trago, el nivel sube, y con las horas baja solo.

## Cómo se juega

- **1 ficha = 1 trago:** una cerveza o un shot. ¿Es doble? Se toca dos veces.
- **Tu cuerpo baja cerca de 1 ficha por hora.** El medidor muestra las fichas que llevas encima y una frase según el nivel.
- **Agua:** el botón se va llenando y avisa cada 2 tragos (se cambia en Ajustes).
- **Modo Contador:** para cuando ya no se sabe cuánto hay en el vaso. Cuenta secos y sorbos, sin medidor. Al volver, el medidor dice "o más".
- **Al cerrar la noche:** "Dijiste 5. Tomaste 8.", y queda guardada en el historial.
- **Compartir:** manda cómo vas con el enlace a la app. Cada amigo lleva su cuenta en su propio teléfono.
- **Se ve cómo se queman:** un reloj, un reloj de arena o la curva de la noche, con la hora en que empezaste.
- **5 diseños y 14 colores:** se eligen en Ajustes o durante la noche. La tarjeta y el temporizador se deslizan; el color cambia con un toque.

Es un juego y un estimado: no es una medida médica ni sirve para saber si puedes manejar. Si tomaste, no manejes.

## Cómo está hecha

React 19, TypeScript y Vite, con CSS propio y sin otras dependencias. Se instala como app (PWA), funciona sin internet y guarda todo en el teléfono, sin servidor ni cuentas.

```
src/
├── App.tsx            # Qué pantalla se ve, colores y botón atrás
├── useGame.ts         # Estado, reloj y acciones
├── lib/
│   ├── night.ts       # Reglas: nivel, agua, cierre
│   ├── phrases.ts     # Frases por nivel
│   ├── looks.ts       # Diseños y paletas
│   ├── storage.ts     # Guardado en el teléfono
│   └── share.ts       # Compartir
├── components/        # Medidor (5 diseños) y piezas chicas
├── screens/           # Inicio, noche, cierre, historial y ajustes
├── fonts/             # Letras propias y sus licencias
├── pwa.ts             # Instalación y service worker
└── styles.css
```

- Detalle técnico, cómo probar y cómo publicar: [docs/IMPLEMENTACION.md](docs/IMPLEMENTACION.md).
- Diseño aprobado: [docs/diseno.md](docs/diseno.md).

```bash
npm install
npm run dev      # http://localhost:5173/golden-chip/
```
