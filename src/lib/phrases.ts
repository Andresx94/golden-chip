// Frases de la noche, con sabor cochabambino. Para agregar una, basta con sumarla a su lista.
// Se ríen de la noche, nunca de una persona ni de un grupo. Nunca dicen que alguien está bien
// para manejar ni animan a tomar más. Largo máximo: unas 40 letras, para que entren en 2 líneas.
import { countOf, lastOf, type Night } from "./night";

type Level = {
  /** Sirve hasta esta cantidad de fichas encima (sin incluirla). */
  under: number;
  /** Mientras sube o recién tomaste. */
  up: string[];
  /** Cuando ya pasó un rato sin tomar y va bajando. */
  down: string[];
};

const LEVELS: Level[] = [
  {
    under: 0.05,
    up: [
      "Fresco como lechuga",
      "Más sano que quinua con leche",
      "Todavía saludas con la mano correcta",
      "Aquí no ha pasado nada",
      "Impecable, como para foto carnet",
      "Más tranquilo que domingo sin fútbol",
      "Con cara de primera comunión",
    ],
    down: [
      "Volviste a la llajta",
      "Ya reconoces a tus amigos",
      "Fin del recreo",
      "El Tunari dejó de moverse",
      "Mañana quizá no haya ch'aki",
      "Aterrizaje sin aplausos",
      "Se acabó la función",
      "Tu mamá no sospecharía nada",
      "De vuelta al mundo de los aburridos",
    ],
  },
  {
    under: 1.05,
    up: [
      "Calentando motores",
      "Recién estamos saludando",
      "Una para la foto",
      "Apenas mojaste los labios",
      "Todavía dices «mañana madrugo»",
      "Modo reunión familiar",
      "Aún pronuncias «otorrinolaringólogo»",
      "La Pachamama ya tuvo su ch'alla",
      "Con esto ni el gato se entera",
      "Precalentando, como horno de salteñas",
      "Primer tiempo, cero a cero",
    ],
    down: [
      "Queda un poquito en el tanque",
      "Bajando por la Ballivián, despacito",
      "Ya casi eres tú otra vez",
      "Se está apagando la fogata",
      "Último vagón del tren",
      "Ya te acuerdas de tu clave",
      "Tu dignidad está en camino",
      "Casi listo para hablar con tu suegra",
      "Queda el eco nomás",
      "La fiesta ya está barriendo",
    ],
  },
  {
    under: 3,
    up: [
      "Chispeado nomás",
      "Alegre y con ritmo",
      "Ya te ríes de los chistes malos",
      "Se te soltó la cadena",
      "Hoy sí bailas, dice",
      "Ya abrazas al que recién conociste",
      "Hablando más fuerte que el parlante",
      "Todos son tus hermanos",
      "La cueca ya no te da miedo",
      "Tu timidez pidió permiso y se fue",
      "Con cara de «yo invito»",
      "Ya marcas el ritmo en la mesa",
      "Más simpático que casera con yapa",
      "Ya opinas de fútbol con autoridad",
    ],
    down: [
      "Va bajando la espumita",
      "Ya no todos son tus hermanos",
      "La cadena volvió a su sitio",
      "Recuperando el volumen normal",
      "Ya te da vergüenza la cueca",
      "Todavía brillas, pero menos",
      "Ahora sí escuchas la pregunta",
      "Te está volviendo la timidez",
      "Bajando como micro en neutro",
      "Se fue el bailarín, quedaste tú",
      "Buen momento para una sajra hora",
    ],
  },
  {
    under: 4.5,
    up: [
      "Nivel karaoke desbloqueado",
      "Ya pediste la misma canción tres veces",
      "«Yo te estimo, hermanito»",
      "Contando secretos que nadie pidió",
      "Bailas como en entrada de Urkupiña",
      "Te crees el hijo perdido de los Kjarkas",
      "El Cristo te está abriendo los brazos",
      "Ya hablas quechua sin haber estudiado",
      "Prometiendo parrillada para el domingo",
      "Señales de trancapecho inminente",
      "Le estás explicando la vida al mozo",
      "Esconde el celular, por favor",
      "Tu ex está a un mensaje de distancia",
      "Ya eres padrino de algo",
    ],
    down: [
      "Se cierra el karaoke, gracias",
      "Ya te suena raro lo que prometiste",
      "Revisa a quién le escribiste",
      "Sí, dijiste que harías la parrillada",
      "El quechua se te está olvidando",
      "Bajando del escenario con cuidado",
      "La garganta ya presenta su reclamo",
      "Los Kjarkas aceptan tu renuncia",
      "Ahora toca silpancho y silencio",
      "El mozo agradece la pausa",
      "Sigues siendo padrino, lo siento",
    ],
  },
  {
    under: 6,
    up: [
      "Filosofando con el DJ",
      "Resolviste el país en una servilleta",
      "Lloraste con una cumbia",
      "El piso está medio chueco, ¿no?",
      "Caminas recto, pero en curva",
      "Tus ojos van en trufis distintos",
      "Hablas en subtítulos",
      "Mirada de semáforo malogrado",
      "Ya discutiste con un poste y perdiste",
      "Buscando el celular con el celular",
      "Un pique macho te está llamando",
      "Más perdido que turista en la Cancha",
      "Cuentas lo mismo, pero con más emoción",
      "Le pusiste nombre a tu vaso",
    ],
    down: [
      "El piso se está enderezando",
      "El poste acepta tus disculpas",
      "Tus ojos vuelven a ir juntos",
      "Encontraste el celular: era ese",
      "El país sigue sin resolverse",
      "Ya puedes leer la carta del local",
      "Volviendo de la Cancha con vida",
      "La servilleta no se entendía nada",
      "Bajan los subtítulos, sube la sed",
      "Medio deskh'aitado, pero de pie",
      "Tu vaso extraña su nombre",
    ],
  },
  {
    under: 7.5,
    up: [
      "Hecho bolsa",
      "Yema, yema",
      "Hecho trapo de cocina",
      "Trancazo nivel Carnaval de Oruro",
      "Tus piernas renunciaron sin aviso",
      "Cargando… 12 %",
      "Hablas en hebreo",
      "La silla te está cuidando",
      "Más doblado que empanada de queso",
      "Abrazado al Tunari para no caerte",
      "Duro como estatua del Prado",
      "Tu sombra camina mejor que tú",
      "Le diste las gracias al cajero automático",
      "Se te fue el alma en el último trufi",
    ],
    down: [
      "La bolsa se está desarrugando",
      "Cargando… 47 %",
      "Tus piernas retiraron la renuncia",
      "El alma viene en el próximo trufi",
      "Suelta el Tunari, ya puedes",
      "Ya no eres trapo, eres servilleta",
      "El ch'aki ya sacó su ficha",
      "La silla pide su relevo",
      "Ya parpadeas con los dos ojos",
      "Todavía yema, pero escalfada",
      "Una sopita y hablamos",
    ],
  },
  {
    under: Infinity,
    up: [
      "Más torcido que un sacacorchos",
      "Ido, sin fecha de retorno",
      "Error 404: tú no encontrado",
      "Ni la llajwa te despierta",
      "Machasqa certificado por notario",
      "El Cristo te mira y mueve la cabeza",
      "Tu ángel de la guarda pidió taxi",
      "Viendo dos Tunaris y saludando a ambos",
      "Hecho th'anta, como pan de la semana",
      "Más vueltas que la rotonda de Quillacollo",
      "Mañana el ch'aki viene con familia",
      "El vaso te está tomando a ti",
      "Tu cama ya preguntó por ti",
      "Hoy sales en la historia de todos",
    ],
    down: [
      "Señal débil, pero hay señal",
      "Ya queda un solo Tunari",
      "El sacacorchos se endereza de a poco",
      "Reiniciando sistema, no apagar",
      "Tu ángel de la guarda pagó el taxi",
      "Pan remojado, pero pan",
      "Volviendo de muy lejos, a pie",
      "El Cristo ya no mueve la cabeza",
      "Agua, cama y no contestes mensajes",
      "Tu alma preguntó la dirección",
      "Borra esa historia antes de dormir",
    ],
  },
];

const WATER = [
  "Una de agua y seguimos",
  "Esta ronda es de agua",
  "Tu yo de mañana pide agua",
  "Agüita, para espantar al ch'aki",
  "Riega la planta, o sea tú",
  "Hasta el Tunari toma agua",
  "Un vasito de agua, casero",
];

const END = {
  none: ["La lechuga te saluda con respeto.", "Noche de récord: ni una ficha."],
  /** Hubo secos o sorbos: no se sabe cuánto fue de verdad. */
  sips: [
    "Más los secos, que nadie midió.",
    "El número exacto lo sabe solo el vaso.",
    "Con los sorbos ya no hay calculadora.",
  ],
  under: [
    "Te sobraron fichas. Leyenda.",
    "Tu hígado mandó una tarjeta de agradecimiento.",
    "Más medido que receta de abuela.",
  ],
  exact: [
    "Puntería de campeón de sapo.",
    "Ni una más, ni una menos. Relojito.",
    "Lo dijiste y lo cumpliste. Raro, pero cierto.",
  ],
  over: [
    "La calculadora también salió de fiesta.",
    "Las matemáticas nunca fueron lo tuyo.",
    "El plan era bueno. Duró un rato.",
    "Se te escaparon unas fichitas, nomás.",
  ],
  wayOver: [
    "El plan quedó en la Cancha, buscándote.",
    "El ch'aki te reservó mesa para hoy.",
    "Hoy toca caldo, sombra y silencio.",
    "Ese número lo elegiste de adorno, ¿no?",
  ],
};

/** Cambia de frase cada tanto, aunque no se toque nada. */
const CHANGE_EVERY = 12 * 60_000;
/** Después de este rato sin tomar, las frases son "de bajada". */
const DOWN_AFTER = 40 * 60_000;

/** Baraja siempre igual para la misma semilla: cada noche tiene su propio orden. */
function shuffled<T>(list: T[], seed: number) {
  const out = [...list];
  let s = Math.floor(seed) % 2147483647 || 1;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 48271) % 2147483647;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const pick = (list: string[], seed: number, turn: number) => {
  const order = shuffled(list, seed);
  return order[turn % order.length];
};

/**
 * Frase para este momento. El turno solo crece durante la noche (tragos + tiempo), así que
 * una frase no se repite hasta que se acaba su lista.
 */
export function phraseFor(night: Night, level: number, now: number) {
  const group = LEVELS.find((l) => level < l.under) ?? LEVELS[LEVELS.length - 1];
  const last = lastOf(night.ev, "d");
  const down = last > 0 && (level < 0.05 || now - last > DOWN_AFTER);
  const turn = countOf(night.ev, "d") + Math.floor(Math.max(0, now - night.start) / CHANGE_EVERY);
  return pick(down ? group.down : group.up, night.start / 1000, turn);
}

export function waterPhrase(night: Night, owed: number) {
  if (owed > 1) return `Debes ${owed} vasos de agua`;
  return pick(WATER, night.start / 1000, countOf(night.ev, "w"));
}

export function endPhrase(drinks: number, plan: number, sips: number, seed: number) {
  const over = drinks - plan;
  const list =
    sips > 0 && over <= 0
      ? END.sips
      : drinks === 0
        ? END.none
        : over < 0
          ? END.under
          : over === 0
            ? END.exact
            : over <= 2
              ? END.over
              : END.wayOver;
  return pick(list, seed / 1000, 0);
}

export const ALL_PHRASES = LEVELS.flatMap((l) => [...l.up, ...l.down]);
