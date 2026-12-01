import { SubtitleLine, VocabItem, ConversationPrompt, BilingualText } from './types';

export const REEL_URL = 'https://www.instagram.com/reel/Dc8fhmjjeTU/';
export const REEL_EMBED_URL = 'https://www.instagram.com/reel/Dc8fhmjjeTU/embed/';
export const REEL_DURATION_SEC = 71;

export const MAIN_IDEA: BilingualText = {
  es: 'Es muy importante conocer tu propio valor y nunca permitir que nadie te haga dudar de él.',
  hy: 'Շատ կարևոր է գիտակցել սեփական արժեքը և երբեք թույլ չտալ, որ որևէ մեկը ստիպի քեզ կասկածել դրանում։',
};

export const FINAL_REFLECTION_QUESTIONS: BilingualText[] = [
  { es: '¿Dónde estoy?', hy: 'Որտե՞ղ եմ ես։' },
  { es: '¿Me valoran aquí?', hy: 'Այստեղ ինձ գնահատո՞ւմ են։' },
  { es: '¿Estoy rodeado de la gente correcta?', hy: 'Ես շրջապատվա՞ծ եմ ճիշտ մարդկանցով։' },
];

export const SUBTITLES: SubtitleLine[] = [
  {
    id: 1,
    time: '0:00',
    startSec: 0,
    endSec: 3,
    es: '¿Cuánto dirías que cuesta esta botella en el supermercado?',
    hy: 'Ի՞նչ կասեիր՝ որքան արժե այս շիշը սուպերմարկետում։',
  },
  {
    id: 2,
    time: '0:03',
    startSec: 3,
    endSec: 4,
    es: 'Este cristal, ¿no?',
    hy: 'Այս ապակե շիշը, չէ՞։',
  },
  {
    id: 3,
    time: '0:04',
    startSec: 4,
    endSec: 4.5,
    es: 'Sí.',
    hy: 'Այո՛։',
  },
  {
    id: 4,
    time: '0:04',
    startSec: 4.5,
    endSec: 6,
    es: 'Pues te diría, bueno, 30.',
    hy: 'Դե, կասեի՝ 30։',
  },
  {
    id: 5,
    time: '0:06',
    startSec: 6,
    endSec: 6.5,
    es: '¿Vale?',
    hy: 'Լա՞վ։',
  },
  {
    id: 6,
    time: '0:06',
    startSec: 6.5,
    endSec: 9,
    es: '¿Y si voy al gimnasio y me compro esta misma botella?',
    hy: 'Իսկ եթե մարզասրահ գնամ և գնեմ հենց այս նույն շիշը։',
  },
  {
    id: 7,
    time: '0:09',
    startSec: 9,
    endSec: 12,
    es: 'Uf, dos, tres euros.',
    hy: 'Ուֆ, երկու-երեք եվրո։',
  },
  {
    id: 8,
    time: '0:12',
    startSec: 12,
    endSec: 16,
    es: '¿Y si estoy en el aeropuerto a punto de coger un vuelo y me compro esta botella?',
    hy: 'Իսկ եթե օդանավակայանում լինեմ, պատրաստվեմ ինքնաթիռ նստել և գնեմ այս շիշը։',
  },
  {
    id: 9,
    time: '0:16',
    startSec: 16,
    endSec: 17,
    es: 'Cuatro, seis euros.',
    hy: 'Չորսից վեց եվրո։',
  },
  {
    id: 10,
    time: '0:17',
    startSec: 17,
    endSec: 21,
    es: '¿Y cuando ya estoy en el avión y me pido esta botella, cuánto me costaría?',
    hy: 'Իսկ երբ արդեն ինքնաթիռում լինեմ և պատվիրեմ այս շիշը, որքան կարժենա այն ինձ համար։',
  },
  {
    id: 11,
    time: '0:21',
    startSec: 21,
    endSec: 23,
    es: 'Bueno, te la daría más pequeña y encima por 10 pavos.',
    hy: 'Դե, քեզ ավելի փոքր շիշ կտային, այն էլ՝ 10 եվրոյով։',
  },
  {
    id: 12,
    time: '0:23',
    startSec: 23,
    endSec: 30,
    es: 'Entonces estamos de acuerdo que la misma botella, el mismo agua, diferente entorno,',
    hy: 'Ուրեմն համաձայն ենք, որ նույն շիշը, նույն ջուրը, բայց տարբեր միջավայրում՝',
  },
  {
    id: 13,
    time: '0:30',
    startSec: 30,
    endSec: 31,
    es: 'diferente precio.',
    hy: 'Տարբեր գին ունի։',
  },
  {
    id: 14,
    time: '0:31',
    startSec: 31,
    endSec: 31.5,
    es: 'Sí.',
    hy: 'Այո՛։',
  },
  {
    id: 15,
    time: '0:31',
    startSec: 31.5,
    endSec: 33,
    es: 'Y te preguntarás, Jorge, y aquí vienen todas estas preguntas.',
    hy: 'Եվ դու կհարցնես, Խորխե, թե ինչու են գալիս այս բոլոր հարցերը։',
  },
  {
    id: 16,
    time: '0:33',
    startSec: 33,
    endSec: 37,
    es: 'Pues es una buena analogía de que cuando la gente no ve tu valor, el problema no eres',
    hy: 'Սա լավ համեմատություն է, որը ցույց է տալիս, որ երբ մարդիկ չեն տեսնում քո արժեքը, խնդիրը դու չես',
  },
  {
    id: 17,
    time: '0:37',
    startSec: 37,
    endSec: 40,
    es: 'tú, sino que es porque estás en el lugar equivocado.',
    hy: 'այլ այն, որ սխալ վայրում ես գտնվում։',
  },
  {
    id: 18,
    time: '0:40',
    startSec: 40,
    endSec: 43,
    es: 'Tal vez porque no estás rodeado de la gente correcta.',
    hy: 'Գուցե այն պատճառով, որ ճիշտ մարդկանցով շրջապատված չես։',
  },
  {
    id: 19,
    time: '0:43',
    startSec: 43,
    endSec: 47,
    es: 'Tal vez porque estás atrapado en un sitio donde no se te valora.',
    hy: 'Գուցե այն պատճառով, որ հայտնվել ես մի վայրում, որտեղ քեզ չեն գնահատում։',
  },
  {
    id: 20,
    time: '0:47',
    startSec: 47,
    endSec: 50,
    es: 'Así que la próxima vez que te empieces a cuestionar tu propio valor, la próxima vez',
    hy: 'Ուստի հաջորդ անգամ, երբ սկսես կասկածել սեփական արժեքիդ վրա, հաջորդ անգամ,',
  },
  {
    id: 21,
    time: '0:50',
    startSec: 50,
    endSec: 56,
    es: 'que te sientas subestimado, recuerdas de agua y pregúntate, ¿dónde estoy?',
    hy: 'Երբ քեզ թերագնահատված զգաս, հիշի՛ր ջրի մասին և հարցրո՛ւ ինքդ քեզ՝ որտե՞ղ եմ ես։',
  },
  {
    id: 22,
    time: '0:56',
    startSec: 56,
    endSec: 62,
    es: 'Porque si una mera botella de agua puede pasar de costar 1.30, 1.50 a 10 euros, imagínate',
    hy: 'Քանի որ եթե սովորական ջրի շշի գինը կարող է 1,30 կամ 1,50 եվրոյից հասնել 10 եվրոյի, պատկերացրո՛ւ,',
  },
  {
    id: 23,
    time: '1:02',
    startSec: 62,
    endSec: 66,
    es: 'lo que pasa cuando te empiezas a rodear de la gente correcta y te adentras en un entorno',
    hy: 'Թե ինչ է տեղի ունենում, երբ սկսում ես շրջապատվել ճիշտ մարդկանցով և հայտնվում ես մի միջավայրում՝',
  },
  {
    id: 24,
    time: '1:06',
    startSec: 66,
    endSec: 71,
    es: 'con gente alineada con tu valor real.',
    hy: 'որտեղ մարդիկ համապատասխանում են քո իրական արժեքին։',
  },
];

export const VOCABULARY: VocabItem[] = [
  {
    id: 'costar',
    term: 'costar',
    hy: 'արժենալ',
    category: 'verbo',
    explanationEs: 'Indica el precio económico de algo o el esfuerzo que requiere una acción (verbo irregular o → ue).',
    explanationHy: 'Ցույց է տալիս որևէ բանի գինը կամ գործողության համար պահանջվող ջանքը (անկանոն բայ՝ o → ue)։',
    examples: [
      { es: '¿Cuánto cuesta esta botella de agua en el aeropuerto?', hy: 'Որքա՞ն արժե այս ջրի շիշը օդանավակայանում։' },
      { es: 'A veces cuesta mucho cambiar de entorno.', hy: 'Երբեմն շատ դժվար է (մեծ ջանք է պահանջում) փոխել միջավայրը։' },
      { es: 'Ese billete me costaría demasiado dinero.', hy: 'Այդ տոմսը ինձ վրա չափազանց թանկ կնստեր։' },
    ],
  },
  {
    id: 'valor-personal',
    term: 'el valor personal',
    hy: 'սեփական արժեք',
    category: 'sustantivo',
    explanationEs: 'La estima, las cualidades y el mérito que una persona tiene por sí misma, independientemente de las opiniones ajenas.',
    explanationHy: 'Մարդու ներքին արժանիքներն ու ինքնագնահատականը՝ անկախ ուրիշների կարծիքներից։',
    examples: [
      { es: 'Tu valor personal no depende del lugar donde estés.', hy: 'Քո սեփական արժեքը կախված չէ նրանից, թե որտեղ ես գտնվում։' },
      { es: 'Aprender a reconocer tu valor personal te da mucha paz.', hy: 'Սեփական արժեքը ճանաչել սովորելը քեզ մեծ հանգստություն է տալիս։' },
      { es: 'Nunca dejes que una mala experiencia disminuya tu valor personal.', hy: 'Երբեք թույլ մի տուր, որ վատ փորձը նվազեցնի քո սեփական արժեքը։' },
    ],
  },
  {
    id: 'entorno',
    term: 'el entorno',
    hy: 'միջավայր',
    category: 'sustantivo',
    explanationEs: 'El conjunto de personas, lugares y circunstancias que rodean a alguien en su vida diaria o profesional.',
    explanationHy: 'Մարդկանց, վայրերի և հանգամանքների ամբողջությունը, որը շրջապատում է անձին առօրյա կամ մասնագիտական կյանքում։',
    examples: [
      { es: 'Un entorno positivo impulsa tu crecimiento cada día.', hy: 'Դրական միջավայրը ամեն օր խթանում է քո աճը։' },
      { es: 'Misma botella, mismo agua, diferente entorno, diferente precio.', hy: 'Նույն շիշը, նույն ջուրը, տարբեր միջավայր, տարբեր գին։' },
      { es: 'Decidió cambiar su entorno laboral para sentirse respetado.', hy: 'Նա որոշեց փոխել իր աշխատանքային միջավայրը՝ իրեն հարգված զգալու համար։' },
    ],
  },
  {
    id: 'estar-a-punto-de',
    term: 'estar a punto de',
    hy: 'պատրաստվել ինչ-որ բան անել',
    category: 'expresion',
    explanationEs: 'Perífrasis verbal seguida de infinitivo que expresa una acción inminente, que va a ocurrir en cuestión de segundos o minutos.',
    explanationHy: 'Բայական կապակցություն (հետևում է անորոշ բայ), որն արտահայտում է անմիջապես տեղի ունենալիք գործողություն։',
    examples: [
      { es: 'Estoy en el aeropuerto a punto de coger un vuelo.', hy: 'Ես օդանավակայանում եմ և պատրաստվում եմ ինքնաթիռ նստել։' },
      { es: 'Estaba a punto de rendirme cuando llegó una gran oportunidad.', hy: 'Պատրաստվում էի հանձնվել, երբ մի մեծ հնարավորություն հայտնվեց։' },
      { es: 'La clase está a punto de empezar, guarda el móvil.', hy: 'Դասը հեսա կսկսվի, պահիր հեռախոսդ։' },
    ],
  },
  {
    id: 'coger-un-vuelo',
    term: 'coger un vuelo',
    hy: 'ինքնաթիռով մեկնել',
    category: 'expresion',
    explanationEs: 'Expresión muy habitual en España para decir tomar un avión o embarcar en un vuelo.',
    explanationHy: 'Իսպանիայում շատ տարածված արտահայտություն՝ ինքնաթիռ նստել կամ չվերթով մեկնել իմաստով։',
    examples: [
      { es: 'Mañana tengo que madrugar para coger un vuelo a Madrid.', hy: 'Վաղը պետք է շուտ արթնանամ՝ Մադրիդ մեկնող ինքնաթիռին հասնելու համար։' },
      { es: 'Antes de coger un vuelo siempre compro una botella de agua.', hy: 'Ինքնաթիռով մեկնելուց առաջ միշտ մի շիշ ջուր եմ գնում։' },
      { es: 'Si salimos tarde, no podremos coger el vuelo de las nueve.', hy: 'Եթե ուշ դուրս գանք, չենք կարողանա հասնել ժամը իննի չվերթին։' },
    ],
  },
  {
    id: 'encima',
    term: 'encima',
    hy: 'այն էլ, դեռ ավելին',
    category: 'expresion',
    explanationEs: 'Como conector coloquial añade un dato sorprendente o negativo que agrava lo dicho anteriormente ("además, por si fuera poco").',
    explanationHy: 'Խոսակցական շաղկապ, որն ավելացնում է զարմանալի կամ բացասական հանգամանք՝ ուժեղացնելով նախորդ միտքը։',
    examples: [
      { es: 'Te la daría más pequeña y encima por 10 pavos.', hy: 'Քեզ ավելի փոքր շիշ կտային, այն էլ՝ 10 եվրոյով։' },
      { es: 'Llegó media hora tarde y encima no pidió disculpas.', hy: 'Կես ժամ ուշացավ, դեռ ավելին՝ ներողություն էլ չխնդրեց։' },
      { es: 'Trabaja todo el día y encima nadie le da las gracias.', hy: 'Ամբողջ օրը աշխատում է, այն էլ՝ ոչ ոք նրան շնորհակալություն չի հայտնում։' },
    ],
  },
  {
    id: 'estar-de-acuerdo',
    term: 'estar de acuerdo',
    hy: 'համաձայն լինել',
    category: 'expresion',
    explanationEs: 'Compartir la misma opinión o postura con otra persona sobre un tema.',
    explanationHy: 'Որևէ հարցի շուրջ մյուս մարդու հետ նույն կարծիքը կամ դիրքորոշումը կիսել։',
    examples: [
      { es: 'Entonces estamos de acuerdo en que el entorno cambia el precio.', hy: 'Ուրեմն համաձայն ենք, որ միջավայրը փոխում է գինը։' },
      { es: 'Estoy totalmente de acuerdo con la idea principal del vídeo.', hy: 'Ես լիովին համաձայն եմ տեսանյութի գլխավոր գաղափարի հետ։' },
      { es: 'No siempre tenemos que estar de acuerdo para respetarnos.', hy: 'Միշտ չէ, որ պետք է համաձայն լինենք՝ իրար հարգելու համար։' },
    ],
  },
  {
    id: 'analogia',
    term: 'la analogía',
    hy: 'համեմատություն',
    category: 'sustantivo',
    explanationEs: 'Relación de semejanza entre dos realidades distintas que sirve para explicar una idea abstracta con claridad.',
    explanationHy: 'Երկու տարբեր երևույթների միջև նմանության կապ, որն օգնում է պարզ բացատրել վերացական միտքը։',
    examples: [
      { es: 'La historia de la botella de agua es una buena analogía.', hy: 'Ջրի շշի պատմությունը լավ համեմատություն է։' },
      { es: 'El profesor usó una analogía sencilla para explicar el tema.', hy: 'Ուսուցիչը պարզ համեմատություն օգտագործեց թեման բացատրելու համար։' },
      { es: 'Esa analogía me ayudó a entender mejor mi situación.', hy: 'Այդ համեմատությունը ինձ օգնեց ավելի լավ հասկանալ իմ վիճակը։' },
    ],
  },
  {
    id: 'lugar-equivocado',
    term: 'el lugar equivocado',
    hy: 'սխալ վայր',
    category: 'expresion',
    explanationEs: 'Un sitio físico, laboral o emocional que no corresponde a quien eres ni permite que brille tu potencial.',
    explanationHy: 'Ֆիզիկական, աշխատանքային կամ հուզական վայր, որը չի համապատասխանում քեզ և թույլ չի տալիս բացահայտել ներուժդ։',
    examples: [
      { es: 'El problema no eres tú, sino que estás en el lugar equivocado.', hy: 'Խնդիրը դու չես, այլ այն, որ սխալ վայրում ես գտնվում։' },
      { es: 'Permanecer en el lugar equivocado desgasta tu confianza.', hy: 'Սխալ վայրում մնալը մաշում է քո ինքնավստահությունը։' },
      { es: 'A veces un cambio valiente te saca del lugar equivocado.', hy: 'Երբեմն համարձակ քայլը քեզ դուրս է բերում սխալ վայրից։' },
    ],
  },
  {
    id: 'estar-rodeado-de',
    term: 'estar rodeado de',
    hy: 'շրջապատված լինել',
    category: 'expresion',
    explanationEs: 'Describe el estado de tener a ciertas personas o cosas alrededor de uno mismo.',
    explanationHy: 'Նկարագրում է որոշակի մարդկանցով կամ իրերով շրջապատված լինելու վիճակը։',
    examples: [
      { es: 'Tal vez no estás rodeado de la gente correcta.', hy: 'Գուցե դու ճիշտ մարդկանցով շրջապատված չես։' },
      { es: 'Me siento afortunada por estar rodeada de amigos sinceros.', hy: 'Ինձ բախտավոր եմ զգում՝ անկեղծ ընկերներով շրջապատված լինելով։' },
      { es: 'Si estás rodeado de personas que te apoyan, avanzas más rápido.', hy: 'Եթե շրջապատված ես քեզ աջակցող մարդկանցով, ավելի արագ ես առաջ գնում։' },
    ],
  },
  {
    id: 'estar-atrapado',
    term: 'estar atrapado',
    hy: 'փակված/թակարդում հայտնված լինել',
    category: 'expresion',
    explanationEs: 'Sentirse bloqueado o sin salida en un lugar, rutina o relación donde uno no puede avanzar.',
    explanationHy: 'Իրեն փակուղում կամ անելանելի վիճակում զգալ մի տեղում, առօրյայում կամ հարաբերությունում։',
    examples: [
      { es: 'Tal vez estás atrapado en un sitio donde no se te valora.', hy: 'Գուցե հայտնվել ես մի վայրում, որտեղ քեզ չեն գնահատում։' },
      { es: 'Durante años estuvo atrapado en un trabajo que no disfrutaba.', hy: 'Տարիներ շարունակ նա փակված էր մի աշխատանքում, որը իրեն չէր ուրախացնում։' },
      { es: 'Reconocer que estás atrapado es el primer paso para salir.', hy: 'Գիտակցելը, որ թակարդում ես հայտնվել, դուրս գալու առաջին քայլն է։' },
    ],
  },
  {
    id: 'valorar',
    term: 'valorar',
    hy: 'գնահատել',
    category: 'verbo',
    explanationEs: 'Reconocer, estimar y dar importancia real a las cualidades, el esfuerzo o la presencia de alguien o algo.',
    explanationHy: 'Ճանաչել, հարգել և իրական նշանակություն տալ որևէ մեկի կամ որևէ բանի արժանիքներին ու ջանքերին։',
    examples: [
      { es: 'En mi equipo se valora mucho la honestidad.', hy: 'Իմ թիմում ազնվությունը շատ է գնահատվում։' },
      { es: 'Si tú no te valoras primero, es difícil que otros lo hagan.', hy: 'Եթե դու նախ ինքդ քեզ չգնահատես, դժվար է, որ ուրիշները դա անեն։' },
      { es: 'Valoro enormemente el tiempo que me dedicas.', hy: 'Չափազանց գնահատում եմ այն ժամանակը, որն ինձ ես տրամադրում։' },
    ],
  },
  {
    id: 'cuestionar',
    term: 'cuestionar',
    hy: 'կասկածի տակ դնել',
    category: 'verbo',
    explanationEs: 'Poner en duda una idea, decisión o incluso el propio mérito personal.',
    explanationHy: 'Կասկածի տակ դնել որևէ միտք, որոշում կամ նույնիսկ սեփական արժանիքները։',
    examples: [
      { es: 'La próxima vez que te empieces a cuestionar tu propio valor...', hy: 'Հաջորդ անգամ, երբ սկսես կասկածի տակ դնել քո սեփական արժեքը...' },
      { es: 'No cuestiones tu talento solo porque una persona no lo entiende.', hy: 'Մի՛ կասկածիր տաղանդիդ վրա միայն այն պատճառով, որ մեկը չի հասկանում այն։' },
      { es: 'Es sano cuestionar las creencias que nos limitan.', hy: 'Օգտակար է կասկածի տակ դնել մեզ սահմանափակող համոզմունքները։' },
    ],
  },
  {
    id: 'subestimar',
    term: 'subestimar',
    hy: 'թերագնահատել',
    category: 'verbo',
    explanationEs: 'Dar a alguien o algo un valor menor del que realmente tiene.',
    explanationHy: 'Որևէ մեկին կամ որևէ բանի տալ իր իրական արժեքից ավելի ցածր գնահատական։',
    examples: [
      { es: 'Nunca subestimes el poder de un buen entorno.', hy: 'Երբեք մի՛ թերագնահատիր լավ միջավայրի ուժը։' },
      { es: 'Muchos subestiman su capacidad para aprender un idioma nuevo.', hy: 'Շատերը թերագնահատում են նոր լեզու սովորելու իրենց կարողությունը։' },
      { es: 'La subestimaron al principio, pero demostró ser brillante.', hy: 'Սկզբում նրան թերագնահատեցին, բայց նա ապացուցեց, որ փայլուն է։' },
    ],
  },
  {
    id: 'sentirse-subestimado',
    term: 'sentirse subestimado',
    hy: 'թերագնահատված զգալ',
    category: 'expresion',
    explanationEs: 'Experimentar la sensación de que los demás no reconocen tus capacidades ni tu verdadero aporte.',
    explanationHy: 'Ապրել այն զգացողությունը, որ շրջապատը չի նկատում կամ չի գնահատում քո ունակություններն ու ներդրումը։',
    examples: [
      { es: 'La próxima vez que te sientas subestimado, pregúntate: ¿dónde estoy?', hy: 'Հաջորդ անգամ, երբ քեզ թերագնահատված զգաս, հարցրու՝ որտե՞ղ եմ ես։' },
      { es: 'Es agotador sentirse subestimado en tu propia empresa.', hy: 'Հյուծիչ է քո սեփական ընկերությունում քեզ թերագնահատված զգալը։' },
      { es: 'Cuando te sientes subestimado, conviene revisar tu entorno.', hy: 'Երբ քեզ թերագնահատված ես զգում, արժե վերանայել միջավայրդ։' },
    ],
  },
  {
    id: 'la-proxima-vez',
    term: 'la próxima vez',
    hy: 'հաջորդ անգամ',
    category: 'expresion',
    explanationEs: 'Expresión temporal que se refiere a una ocasión futura; con "que" y sentido de futuro exige subjuntivo.',
    explanationHy: 'Ժամանակի արտահայտություն, որը վերաբերում է ապագա դեպքին․ «que»-ի հետ ապագա իմաստով պահանջում է ստորադասական եղանակ։',
    examples: [
      { es: 'La próxima vez que tengas dudas, recuerda esta historia.', hy: 'Հաջորդ անգամ, երբ կասկածներ ունենաս, հիշիր այս պատմությունը։' },
      { es: 'La próxima vez elegiré mejor con quién comparto mis proyectos.', hy: 'Հաջորդ անգամ ավելի լավ կընտրեմ, թե ում հետ եմ կիսվում իմ նախագծերով։' },
      { es: 'La próxima vez que nos veamos, te contaré todas las novedades.', hy: 'Հաջորդ անգամ, երբ տեսնվենք, քեզ կպատմեմ բոլոր նորությունները։' },
    ],
  },
  {
    id: 'una-mera-botella',
    term: 'una mera botella',
    hy: 'ընդամենը մի շիշ',
    category: 'expresion',
    explanationEs: 'El adjetivo "mero/a" delante del sustantivo significa "simple, puro, solamente", enfatizando lo cotidiano del objeto.',
    explanationHy: '«Mero/a» ածականը գոյականից առաջ նշանակում է «ընդամենը, պարզապես»՝ ընդգծելով առարկայի հասարակ լինելը։',
    examples: [
      { es: 'Si una mera botella de agua cambia tanto de precio, imagínate tú.', hy: 'Եթե ընդամենը մի շիշ ջրի գինը այդքան փոխվում է, պատկերացրու քեզ։' },
      { es: 'No fue una mera coincidencia, sino fruto de tu trabajo.', hy: 'Դա ընդամենը պատահականություն չէր, այլ քո աշխատանքի արդյունքը։' },
      { es: 'Una mera palabra de apoyo puede cambiar el día de alguien.', hy: 'Աջակցության ընդամենը մեկ խոսքը կարող է փոխել մարդու օրը։' },
    ],
  },
  {
    id: 'pasar-de-a',
    term: 'pasar de... a...',
    hy: 'անցնել ...-ից ...-ի',
    category: 'expresion',
    explanationEs: 'Estructura verbal que expresa una transición o cambio de un estado, precio o nivel inicial a otro diferente.',
    explanationHy: 'Բայական կառույց, որն արտահայտում է անցում կամ փոփոխություն մի վիճակից, գնից կամ մակարդակից դեպի մյուսը։',
    examples: [
      { es: 'Una botella puede pasar de costar 1,50 a 10 euros.', hy: 'Մի շիշը կարող է 1,50 եվրոյից անցնել 10 եվրոյի։' },
      { es: 'Pasó de dudar de sí mismo a liderar todo el equipo.', hy: 'Նա իր վրա կասկածելուց անցավ ամբողջ թիմը ղեկավարելուն։' },
      { es: 'Al cambiar de ciudad, pasó de estar agotado a sentirse pleno.', hy: 'Քաղաքը փոխելով՝ նա հյուծված լինելուց անցավ լիարժեք զգալուն։' },
    ],
  },
  {
    id: 'adentrarse-en',
    term: 'adentrarse en',
    hy: 'մուտք գործել, խորանալ',
    category: 'verbo',
    explanationEs: 'Entrar profundamente en un lugar, un ambiente nuevo o un tema con implicación y curiosidad (registro B2–C1).',
    explanationHy: 'Խորությամբ մուտք գործել նոր վայր, միջավայր կամ թեմայի մեջ (B2–C1 մակարդակի բառապաշար)։',
    examples: [
      { es: 'Imagínate lo que pasa cuando te adentras en un entorno sano.', hy: 'Պատկերացրու՝ ինչ է լինում, երբ մուտք ես գործում առողջ միջավայր։' },
      { es: 'Decidió adentrarse en el mundo del diseño creativo.', hy: 'Նա որոշեց խորանալ ստեղծագործական դիզայնի աշխարհում։' },
      { es: 'Cuanto más te adentras en el idioma, más matices descubres.', hy: 'Որքան շատ ես խորանում լեզվի մեջ, այնքան շատ նրբերանգներ ես բացահայտում։' },
    ],
  },
  {
    id: 'estar-alineado-con',
    term: 'estar alineado con',
    hy: 'համապատասխանել, համահունչ լինել',
    category: 'expresion',
    explanationEs: 'Compartir los mismos principios, objetivos o visión que otra persona o comunidad.',
    explanationHy: 'Կիսել նույն սկզբունքները, նպատակները կամ արժեքները՝ լինել համահունչ։',
    examples: [
      { es: 'Busca gente alineada con tu valor real.', hy: 'Փնտրիր մարդկանց, որոնք համահունչ են քո իրական արժեքին։' },
      { es: 'Este proyecto está completamente alineado con mis principios.', hy: 'Այս նախագիծը լիովին համապատասխանում է իմ սկզբունքներին։' },
      { es: 'Cuando tus acciones están alineadas con tus valores, vives con coherencia.', hy: 'Երբ քո գործողությունները համահունչ են արժեքներիդ, ապրում ես ներդաշնակությամբ։' },
    ],
  },
  {
    id: 'pavo-pavos',
    term: 'pavo / pavos',
    hy: 'եվրո (խոսակցական)',
    category: 'sustantivo',
    explanationEs: 'Forma muy coloquial y juvenil usada en España para referirse a los euros en conversaciones informales.',
    explanationHy: 'Իսպանիայում շատ տարածված խոսակցական բառ՝ ոչ պաշտոնական խոսքում «եվրո» ասելու համար։',
    examples: [
      { es: 'En el avión te la cobran a diez pavos.', hy: 'Ինքնաթիռում դրա համար տասը եվրո են ուզում։' },
      { es: 'Me compré esta chaqueta por solo veinte pavos.', hy: 'Այս բաճկոնը գնեցի ընդամենը քսան եվրոյով։' },
      { es: '¿Me prestas cinco pavos para el café?', hy: 'Հինգ եվրո պարտքով կտա՞ս սուրճի համար։' },
    ],
  },
  {
    id: 'rodearse-de',
    term: 'rodearse de',
    hy: 'շրջապատվել',
    category: 'verbo',
    explanationEs: 'Verbo pronominal que indica la acción activa y consciente de elegir qué personas forman parte de tu círculo.',
    explanationHy: 'Անդրադարձ բայ, որը ցույց է տալիս գիտակցված գործողություն՝ ընտրել, թե ինչ մարդկանցով ես շրջապատվում։',
    examples: [
      { es: 'Todo cambia cuando te empiezas a rodear de la gente correcta.', hy: 'Ամեն ինչ փոխվում է, երբ սկսում ես շրջապատվել ճիշտ մարդկանցով։' },
      { es: 'Rodéate de personas que celebren tus logros sin envidia.', hy: 'Շրջապատվիր մարդկանցով, որոնք առանց նախանձի ուրախանում են քո հաջողություններով։' },
      { es: 'Quiero rodearme de gente con curiosidad y buen corazón.', hy: 'Ուզում եմ շրջապատվել հետաքրքրասեր և բարի սրտով մարդկանցով։' },
    ],
  },
];

export const CONVERSATION_CONNECTORS: BilingualText[] = [
  { es: 'En mi opinión...', hy: 'Իմ կարծիքով...' },
  { es: 'Desde mi punto de vista...', hy: 'Իմ տեսանկյունից...' },
  { es: 'No se trata de..., sino de...', hy: 'Խոսքը ...-ի մասին չէ, այլ ...-ի։' },
  { es: 'Por un lado..., pero por otro...', hy: 'Մի կողմից..., բայց մյուս կողմից...' },
  { es: 'Estoy convencido/a de que...', hy: 'Ես համոզված եմ, որ...' },
  { es: 'La próxima vez que me pase esto...', hy: 'Հաջորդ անգամ, երբ ինձ հետ սա պատահի...' },
];

export const CONVERSATION_PROMPTS: ConversationPrompt[] = [
  {
    id: 1,
    level: 'B1',
    questionEs: '¿Crees que el entorno influye en el valor de una persona?',
    questionHy: 'Կարծո՞ւմ ես, որ միջավայրը ազդում է մարդու արժեքի վրա։',
    sampleAnswerEs:
      'Sí, creo que el entorno no cambia quién eres por dentro, pero sí cambia cómo los demás perciben tu trabajo y cómo te sientes contigo mismo.',
    sampleAnswerHy:
      'Այո, կարծում եմ՝ միջավայրը չի փոխում այն, թե ով ես դու ներսում, բայց փոխում է այն, թե ինչպես են ուրիշները ընկալում քո աշխատանքը և ինչպես ես քեզ զգում։',
  },
  {
    id: 2,
    level: 'B1',
    questionEs: '¿Alguna vez te has sentido subestimado?',
    questionHy: 'Երբևէ քեզ թերագնահատված զգացե՞լ ես։',
    sampleAnswerEs:
      'Sí, una vez en un grupo de trabajo no escucharon mis ideas al principio, pero cuando cambié de equipo empezaron a valorar mucho más mis propuestas.',
    sampleAnswerHy:
      'Այո, մի անգամ աշխատանքային խմբում սկզբում չէին լսում իմ գաղափարները, բայց երբ փոխեցի թիմը, սկսեցին շատ ավելի գնահատել իմ առաջարկները։',
  },
  {
    id: 3,
    level: 'B1',
    questionEs: '¿Qué tipo de personas valoran mejor a los demás?',
    questionHy: 'Ի՞նչ տեսակի մարդիկ են ավելի լավ գնահատում ուրիշներին։',
    sampleAnswerEs:
      'Las personas seguras de sí mismas, empáticas y generosas suelen reconocer el talento ajeno sin sentir celos ni competencia negativa.',
    sampleAnswerHy:
      'Ինքնավստահ, կարեկցող և մեծահոգի մարդիկ սովորաբար ճանաչում են ուրիշների տաղանդը՝ առանց նախանձի կամ բացասական մրցակցության։',
  },
  {
    id: 4,
    level: 'B1',
    questionEs: '¿Por qué cambia el precio de una misma botella según el lugar?',
    questionHy: 'Ինչո՞ւ է նույն շշի գինը փոխվում՝ կախված վայրից։',
    sampleAnswerEs:
      'Porque el contexto y la necesidad cambian: en el supermercado hay muchas opciones, mientras que en un avión la misma botella resulta mucho más valiosa y escasa.',
    sampleAnswerHy:
      'Քանի որ փոխվում են պայմաններն ու անհրաժեշտությունը․ սուպերմարկետում շատ ընտրություն կա, մինչդեռ ինքնաթիռում նույն շիշը շատ ավելի արժեքավոր ու հազվագյուտ է դառնում։',
  },
  {
    id: 5,
    level: 'B2',
    questionEs: '¿Qué significa estar en el lugar equivocado?',
    questionHy: 'Ի՞նչ է նշանակում գտնվել սխալ վայրում։',
    sampleAnswerEs:
      'Significa permanecer en un trabajo, grupo o relación donde tu esfuerzo pasa desapercibido y acabas dudando de tus propias capacidades.',
    sampleAnswerHy:
      'Դա նշանակում է մնալ մի աշխատանքում, խմբում կամ հարաբերությունում, որտեղ քո ջանքը չեն նկատում, և դու վերջում սկսում ես կասկածել քո կարողություններին։',
  },
  {
    id: 6,
    level: 'B2',
    questionEs: '¿Cómo puedes encontrar un entorno correcto para ti?',
    questionHy: 'Ինչպե՞ս կարող ես քեզ համար ճիշտ միջավայր գտնել։',
    sampleAnswerEs:
      'Primero hay que definir tus valores y metas, y después buscar comunidades, proyectos o amistades que compartan esa misma visión.',
    sampleAnswerHy:
      'Նախ պետք է հստակեցնել քո արժեքներն ու նպատակները, իսկ հետո փնտրել համայնքներ, նախագծեր կամ ընկերներ, որոնք կիսում են նույն տեսլականը։',
  },
  {
    id: 7,
    level: 'B1',
    questionEs: '¿Qué cualidades debe tener la gente correcta?',
    questionHy: 'Ի՞նչ հատկանիշներ պետք է ունենան ճիշտ մարդիկ։',
    sampleAnswerEs:
      'Deberían ser personas honestas, respetuosas, que te escuchen de verdad, celebren tus avances y te digan la verdad con cariño.',
    sampleAnswerHy:
      'Նրանք պետք է լինեն ազնիվ, հարգալից մարդիկ, որոնք իսկապես լսում են քեզ, ուրախանում են քո առաջընթացով և ճշմարտությունը ասում են հոգատարությամբ։',
  },
  {
    id: 8,
    level: 'B2',
    questionEs: '¿Por qué es importante conocer tu propio valor?',
    questionHy: 'Ինչո՞ւ է կարևոր գիտակցել սեփական արժեքը։',
    sampleAnswerEs:
      'Porque cuando conoces tu propio valor, pones límites sanos y no aceptas un trato injusto ni permites que nadie te haga sentir pequeño.',
    sampleAnswerHy:
      'Քանի որ երբ գիտես քո սեփական արժեքը, առողջ սահմաններ ես դնում, չես ընդունում անարդար վերաբերմունք և թույլ չես տալիս, որ որևէ մեկը քեզ փոքրացնի։',
  },
  {
    id: 9,
    level: 'B2',
    questionEs: '¿Qué haces cuando alguien no te valora?',
    questionHy: 'Ի՞նչ ես անում, երբ ինչ-որ մեկը քեզ չի գնահատում։',
    sampleAnswerEs:
      'Intento hablar con calma para aclarar la situación, pero si veo que la actitud no cambia, prefiero tomar distancia y proteger mi energía.',
    sampleAnswerHy:
      'Փորձում եմ հանգիստ խոսել՝ իրավիճակը պարզելու համար, բայց եթե տեսնում եմ, որ վերաբերմունքը չի փոխվում, նախընտրում եմ հեռավորություն պահել և պաշտպանել իմ էներգիան։',
  },
  {
    id: 10,
    level: 'B2',
    questionEs: '¿Qué consejo darías a una persona insegura?',
    questionHy: 'Ի՞նչ խորհուրդ կտայիր անինքնավստահ մարդուն։',
    sampleAnswerEs:
      'Le diría que no se compare constantemente con los demás, que recuerde sus logros pasados y que se rodee de personas que confíen en su potencial.',
    sampleAnswerHy:
      'Կասեի, որ անընդհատ չհամեմատվի ուրիշների հետ, հիշի իր անցած հաջողությունները և շրջապատվի իր ներուժին հավատացող մարդկանցով։',
  },
  {
    id: 11,
    level: 'B2',
    questionEs: '¿Por qué a veces nos cuesta salir de un sitio donde nos sentimos atrapados?',
    questionHy: 'Ինչո՞ւ է երբեմն դժվար դուրս գալ այն վայրից, որտեղ մեզ փակված ենք զգում։',
    sampleAnswerEs:
      'A menudo por miedo a lo desconocido o por costumbre; preferimos lo familiar aunque no nos haga felices, hasta que reunimos el valor para cambiar.',
    sampleAnswerHy:
      'Հաճախ անհայտից վախենալու կամ սովորության պատճառով․ նախընտրում ենք ծանոթ միջավայրը, նույնիսկ եթե այն մեզ չի երջանկացնում, մինչև համարձակություն ենք հավաքում փոխվելու։',
  },
  {
    id: 12,
    level: 'B2',
    questionEs: '¿Qué diferencia hay entre conocer tu valor y ser arrogante?',
    questionHy: 'Ի՞նչ տարբերություն կա սեփական արժեքը գիտակցելու և գոռոզ լինելու միջև։',
    sampleAnswerEs:
      'Conocer tu valor significa respetarte sin necesidad de menospreciar a nadie; la arrogancia, en cambio, busca sentirse superior a los demás.',
    sampleAnswerHy:
      'Սեփական արժեքը գիտակցելը նշանակում է հարգել ինքդ քեզ՝ առանց որևէ մեկին նվաստացնելու, մինչդեռ գոռոզությունը ձգտում է ուրիշներից վեր զգալ։',
  },
  {
    id: 13,
    level: 'B1',
    questionEs: '¿Cómo influyen las amistades en tu confianza diaria?',
    questionHy: 'Ինչպե՞ս են ընկերները ազդում քո ամենօրյա ինքնավստահության վրա։',
    sampleAnswerEs:
      'Los buenos amigos te recuerdan de lo que eres capaz cuando tienes un mal día y te animan a intentar cosas nuevas sin miedo.',
    sampleAnswerHy:
      'Լավ ընկերները վատ օրերին քեզ հիշեցնում են, թե ինչի ես ընդունակ, և քաջալերում են առանց վախի նոր բաներ փորձել։',
  },
  {
    id: 14,
    level: 'C1',
    questionEs: '¿Qué señales indican que estás en un entorno alineado con tu valor real?',
    questionHy: 'Ի՞նչ նշաններ են ցույց տալիս, որ գտնվում ես քո իրական արժեքին համահունչ միջավայրում։',
    sampleAnswerEs:
      'Sientes tranquilidad para expresarte con autenticidad, tus aportes generan diálogo constructivo y notas que creces tanto profesional como personalmente.',
    sampleAnswerHy:
      'Դու հանգիստ ես զգում՝ անկեղծ արտահայտվելու համար, քո ներդրումը կառուցողական երկխոսություն է ստեղծում, և զգում ես, որ աճում ես թե՛ մասնագիտորեն, թե՛ անձնապես։',
  },
  {
    id: 15,
    level: 'B2',
    questionEs: '¿Qué analogía inventarías tú para explicar la importancia del entorno?',
    questionHy: 'Դու ի՞նչ համեմատություն կհորինեիր՝ միջավայրի կարևորությունը բացատրելու համար։',
    sampleAnswerEs:
      'Usaría la analogía de una planta: la misma semilla no florece igual en una habitación oscura que en un jardín con sol y buena tierra.',
    sampleAnswerHy:
      'Կօգտագործեի բույսի համեմատությունը․ նույն սերմը մութ սենյակում նույն կերպ չի ծաղկում, ինչպես արևոտ ու բերրի հողով պարտեզում։',
  },
  {
    id: 16,
    level: 'C1',
    questionEs: 'Si pudieras cambiar algo de tu entorno actual este mes, ¿qué cambiarías?',
    questionHy: 'Եթե այս ամիս կարողանայիր ինչ-որ բան փոխել քո ներկայիս միջավայրում, ի՞նչ կփոխեիր։',
    sampleAnswerEs:
      'Dedicaría menos tiempo a conversaciones vacías y buscaría espacios de aprendizaje donde pueda compartir metas con gente motivada.',
    sampleAnswerHy:
      'Ավելի քիչ ժամանակ կտրամադրեի դատարկ խոսակցություններին և կփնտրեի զարգացման միջավայրեր, որտեղ կարող եմ նպատակներ կիսել մոտիվացված մարդկանց հետ։',
  },
];
