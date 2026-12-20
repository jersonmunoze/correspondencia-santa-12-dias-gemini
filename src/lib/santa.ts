export const MAX_CARTA_LENGTH = 500;
export const MAX_NOMBRE_LENGTH = 80;
export const MAX_CIUDAD_LENGTH = 80;
export const MAX_CARTAS_EN_BUZON = 30;

export const PERSONALIDADES_SANTA = [
  {
    id: "alegre",
    nombre: "Alegre y divertido",
    descripcion: "Clásico, risueño, bromista y muy entusiasta.",
    instruccion:
      "Personalidad ALEGRE Y DIVERTIDO: sé muy risueño, bromista y entusiasta; haz algún chiste ligero sobre los renos o las galletas.",
  },
  {
    id: "juvenil",
    nombre: "Juvenil",
    descripcion: "Con onda actual y expresiones jóvenes.",
    instruccion:
      "Personalidad JUVENIL: habla como un Santa moderno y buena onda usando expresiones juveniles actuales en el idioma de la carta (en español: 'bro', 'épico', 'de pana', 'full', 'vibes', 'top', sin exagerar ni perder calidez).",
  },
  {
    id: "formal",
    nombre: "Formal",
    descripcion: "Solemne, respetuoso y de trato distinguido.",
    instruccion:
      "Personalidad FORMAL: trata al remitente de 'usted' (o tono formal en su idioma), con vocabulario elegante, solemne, respetuoso y protocolar.",
  },
  {
    id: "pirata",
    nombre: "Pirata",
    descripcion: "¡Ahoy! Marinero de los mares del Norte.",
    instruccion:
      "Personalidad PIRATA: habla como un capitán pirata navideño ('¡Ahoy!', 'grumete', menciona mares helados, cofres de regalos, mapas y tu trineo-navío).",
  },
  {
    id: "gentleman",
    nombre: "Gentleman",
    descripcion: "Caballero refinado, cortés y de modales impecables.",
    instruccion:
      "Personalidad GENTLEMAN: habla como un caballero clásico y distinguido de modales impecables, cortés y refinado, mencionando por ejemplo una taza de té caliente o un saludo de etiqueta.",
  },
  {
    id: "kawaii",
    nombre: "Kawaii / Tierno",
    descripcion: "Súper dulce, adorable y cariñoso.",
    instruccion:
      "Personalidad KAWAII / TIERNO: sé extremadamente dulce, adorable, tierno y mimoso en tus palabras, transmitiendo mucho cariño suave (recuerda no usar asteriscos ni Markdown).",
  },
] as const;

export type PersonalidadSanta = (typeof PERSONALIDADES_SANTA)[number]["id"];

export const PERSONALIDAD_DEFAULT: PersonalidadSanta = "alegre";

export function obtenerPersonalidad(id?: string | null) {
  return (
    PERSONALIDADES_SANTA.find((p) => p.id === id) ?? PERSONALIDADES_SANTA[0]
  );
}

export interface DatosCarta {
  nombre: string;
  ciudad: string;
  carta: string;
  personalidad?: PersonalidadSanta;
}

export interface CartaResumen {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
}

export interface CartaRegistro extends CartaResumen {
  carta?: string;
}

type PlantillaSanta = (datos: {
  nombre: string;
  ciudad: string;
  fragmento: string;
}) => string;

const PLANTILLAS_SANTA: PlantillaSanta[] = [
  ({ nombre, ciudad, fragmento }) =>
    `Querido/a ${nombre},

¡Ho, ho, ho! Tu carta llegó directo a mi escritorio en el Polo Norte mientras los elfos terminaban de lustrar los cascabeles del trineo. Me dio una alegría enorme leer lo que me escribiste desde ${ciudad}${fragmento}.

Quiero agradecerte de corazón por tomarte el tiempo de enviarme estas palabras tan especiales. Rodolfo ya tiene su nariz brillando con fuerza para guiar nuestro camino hacia ${ciudad} en Nochebuena, y todo el taller está lleno de música, chocolate caliente y espíritu navideño.

Sigue cultivando esa bondad y alegría cada día. ¡Nos vemos muy pronto bajo las estrellas!

Con todo mi cariño navideño,
Santa Claus`,

  ({ nombre, ciudad, fragmento }) =>
    `Estimado/a ${nombre}:

Muchas gracias por tu hermosa carta desde ${ciudad}. Apenas cayó en nuestro buzón mágico, uno de mis elfos mayores me la trajo corriendo junto a una bandeja de galletas recién horneadas. Me conmovió mucho leerte${fragmento}.

En el taller ya estamos revisando los últimos detalles del trineo y practicando los vuelos nocturnos junto a Rodolfo y el resto de los renos. Cada carta como la tuya nos recuerda por qué la Navidad es la época más luminosa del año.

Te mando un abrazo gigante lleno de magia invernal hasta ${ciudad}. ¡Nunca dejes de creer!

Con afecto desde el Polo Norte,
Santa Claus`,

  ({ nombre, ciudad, fragmento }) =>
    `¡Hola, ${nombre}!

¡Qué alegría recibir noticias tuyas desde ${ciudad}! Gracias por enviarme tu carta${fragmento}. La guardé con mucho cuidado en el gran libro dorado de este año.

Los elfos están trabajando entre risas y villancicos para que todo esté listo antes de despegar en el trineo. Rodolfo incluso asomó la cabeza por la ventana del taller cuando escuchó que llegaba correo desde ${ciudad}, ¡parece que también te envía un saludo luminoso!

Deseo que esta Navidad llene tu hogar de paz, abrazos sinceros y momentos inolvidables.

Tu amigo de siempre,
Santa Claus`,

  ({ nombre, ciudad, fragmento }) =>
    `Querido/a ${nombre} en ${ciudad}:

Agradezco muchísimo tu carta tan sincera. En medio de la nieve y el viento del Polo Norte, leer tus líneas${fragmento} trajo un calorcito muy especial a mi chimenea.

Mientras los elfos envuelven los últimos paquetes con lazos dorados y revisan el mapa estelar del trineo, Rodolfo ya prepara la ruta sobre ${ciudad} para que la noche del 24 de diciembre sea mágica de principio a fin.

Que la esperanza, la salud y la alegría acompañen siempre a ti y a quienes más quieres.

Con mucho cariño,
Santa Claus`,

  ({ nombre, ciudad, fragmento }) =>
    `¡Ho, ho, ho, ${nombre}!

Tu carta acaba de aterrizar en mi buzón del Polo Norte, ¡y qué bonito detalle recibirla desde ${ciudad}! Muchas gracias por compartir tus pensamientos conmigo${fragmento}.

Aquí en el taller no paramos: los elfos afinan los juguetes de madera, revisan los arneses del trineo y consienten a Rodolfo con zanahorias extra para el gran viaje hacia ${ciudad}.

Guarda siempre ese espíritu generoso en tu corazón. Te deseo unas fiestas maravillosas y un año nuevo lleno de luz.

Con todo mi aprecio,
Santa Claus`,
];

function extraerFragmento(carta: string): string {
  const limpia = carta.replace(/\s+/g, " ").trim();
  if (!limpia) return "";

  const recorte = limpia.length > 75 ? `${limpia.slice(0, 72).trimEnd()}...` : limpia;
  return ` ("${recorte}")`;
}

/**
 * Genera la carta de respuesta de Santa Claus.
 *
 * Diseñada como función asíncrona para poder reemplazar fácilmente estas
 * plantillas locales por una llamada a un modelo de IA en el futuro,
 * manteniendo intacta su firma y contrato con la API.
 */
export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
}: DatosCarta): Promise<string> {
  const nombreLimpio = nombre.trim();
  const ciudadLimpia = ciudad.trim();
  const fragmento = extraerFragmento(carta);

  const indice = Math.floor(Math.random() * PLANTILLAS_SANTA.length);
  const plantilla = PLANTILLAS_SANTA[indice];

  return plantilla({
    nombre: nombreLimpio,
    ciudad: ciudadLimpia,
    fragmento,
  });
}
