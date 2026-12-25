# Diseño de Golden Chip

Lo aprobado por Andres el 2026-12-24, después de probar un mock con 5 diseños y 14 paletas. Guía general: `Andres\DISENADOR-WEB.md`.

## Idea

Un alcoholímetro de broma. Se usa de noche, con una mano y sin ganas de leer: **un número grande, una frase graciosa y un botón enorme**.

## Pantallas

| Pantalla | Qué manda | Qué más hay |
| --- | --- | --- |
| Inicio | Cuántas fichas hoy | Explicación en letra grande, Empezar |
| Medidor | Fichas encima y la frase | Temporizador, Trago (centro), Agua (izquierda), Quitar (derecha) y, abajo, la palanca |
| Contador | El número de secos y sorbos | Los colores se invierten; sin frase ni medidor |
| Cierre | "Dijiste 5. Tomaste 8." | Punto más alto, agua, secos y sorbos |
| Ajustes | Diseño, temporizador y color, con vista previa | Agua, vibración, historial, instalar, borrar |
| Historial | Una tarjeta por noche | Se abre con su detalle |

## Diseños y colores

- Diseños: Cara (el que sale al empezar), Vaso, Fichas, Aparato y Letrero. Están en `src/components/Meter.tsx`.
- 14 paletas de 8 colores en `src/lib/looks.ts`. Contraste mínimo 4,5 entre texto y fondo: revisarlo al agregar una.
- Letras: Rubik (general), Saira (Aparato) y Tilt Neon (Letrero), guardadas en `src/fonts/`.

## Durante la noche (2026-12-25)

- **Que se note que baja:** una fila con la hora de inicio y cómo se quema la ficha. Tres formas: Reloj (la que sale al empezar), Arena y Curva. La idea viene de Zero, una app de ayuno.
- **Tarjetas que se deslizan:** el diseño y el temporizador, sin borde ni marcas. Se sabe por el movimiento: se asoman al empezar cada noche (y siempre, hasta que la persona deslice una vez) y también si las tocan.
- **Color:** un círculo de dos colores arriba; cada toque pasa a la paleta siguiente.
- **Arriba:** compartir (solo ícono), color y "Terminar noche" con una luna. Ajustes no está en la noche: se abre desde el inicio.
- **Palanca Medidor/Contador:** debajo de los botones, separada de la información.

## Ícono y compartir (2026-12-25)

- **Ícono:** la ficha dorada con la cara. El original es `docs/icono.svg`; de ahí salen `public/favicon.ico` y `public/icons/`. Reemplaza el corazón de Lovable.
- **Imagen del enlace:** `public/icons/enlace.jpg` (1200×630), la que muestran WhatsApp y Facebook.
- **Compartir:** menú propio con WhatsApp y Facebook primero, porque el del teléfono ordena las apps a su manera. "Más" abre el del teléfono. Facebook solo recibe el enlace, no el mensaje.

## Medidas y movimiento

- El número y el dibujo se miden contra su tarjeta (`--rest` y `--joke` en `styles.css`); lo demás, contra la pantalla. Tamaños en `cqh` y `cqw`, para que todo entre desde 320×568. Botones de 44 px o más; texto de 13 px o más.
- La frase reserva siempre dos líneas y el globo de agua tiene su lugar fijo: nada se mueve al aparecer.
- Solo se animan `transform`, `opacity` y el trazo del arco. Botones 120 ms, nivel 450 ms. Nada hace esperar. Lo único que se mueve sin parar es la llama, la arena o el punto de la curva: es la señal de que está controlando.

## Frases

- Están en `src/lib/phrases.ts`: 7 niveles, con frases de subida y de bajada distintas. Cambian con cada trago y cada 12 minutos.
- Humor cochabambino. Se ríen de la noche, nunca de una persona ni de un grupo; no animan a tomar más ni dicen que alguien puede manejar.

## Lo que Andres no quiere

- Mucho texto, datos repetidos y avisos que aparecen de la nada.
- El plan ("vas 5 de 7") durante la noche: solo va en el cierre.
- Puntos de carrusel debajo de las tarjetas: llenan el diseño.
- Menús chicos, esperas y animaciones de fondo.
