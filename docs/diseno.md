# Diseño de Golden Chip

Lo aprobado por Andres el 2026-12-24, después de probar un mock con 5 diseños y 14 paletas. Guía general: `Andres\DISENADOR-WEB.md`.

## Idea

Un alcoholímetro de broma. Se usa de noche, con una mano y sin ganas de leer: **un número grande, una frase graciosa y un botón enorme**.

## Pantallas

| Pantalla | Qué manda | Qué más hay |
| --- | --- | --- |
| Inicio | Cuántas fichas hoy | Explicación en letra grande, Empezar |
| Medidor | Fichas encima y la frase | Trago (centro), Agua (izquierda), Quitar (derecha) |
| Contador | El número de secos y sorbos | Los colores se invierten; sin frase ni medidor |
| Cierre | "Dijiste 5. Tomaste 8." | Punto más alto, agua, secos y sorbos |
| Ajustes | Diseño y color | Agua, vibración, historial, instalar, borrar |
| Historial | Una tarjeta por noche | Se abre con su detalle |

## Diseños y colores

- Diseños: Cara (el que sale al empezar), Vaso, Fichas, Aparato y Letrero. Están en `src/components/Meter.tsx`.
- 14 paletas de 8 colores en `src/lib/looks.ts`. Contraste mínimo 4,5 entre texto y fondo: revisarlo al agregar una.
- Letras: Rubik (general), Saira (Aparato) y Tilt Neon (Letrero), guardadas en `src/fonts/`.

## Medidas y movimiento

- Tamaños en `cqh` y `cqw`, para que todo entre desde 320×568. Botones de 44 px o más; texto de 13 px o más.
- La frase reserva siempre dos líneas y el globo de agua tiene su lugar fijo: nada se mueve al aparecer.
- Solo se animan `transform`, `opacity` y el trazo del arco. Botones 120 ms, nivel 450 ms. Nada se mueve sin fin y nada hace esperar.

## Frases

- Están en `src/lib/phrases.ts`: 7 niveles, con frases de subida y de bajada distintas. Cambian con cada trago y cada 12 minutos.
- Humor cochabambino. Se ríen de la noche, nunca de una persona ni de un grupo; no animan a tomar más ni dicen que alguien puede manejar.

## Lo que Andres no quiere

- Mucho texto, datos repetidos y avisos que aparecen de la nada.
- El plan ("vas 5 de 7") durante la noche: solo va en el cierre.
- Menús chicos, esperas y animaciones de fondo.
