import { BilingualText } from './types';

export interface GameMeta {
  id: string;
  number: string;
  titleEs: string;
  titleHy: string;
  descEs: string;
  descHy: string;
  maxScore: number;
}

export const GAMES_LIST: GameMeta[] = [
  {
    id: 'emparejar',
    number: '01',
    titleEs: 'Emparejar frases',
    titleHy: 'Համապատասխանեցրու արտահայտությունները',
    descEs: 'Une cada frase en español del vídeo con su traducción exacta al armenio.',
    descHy: 'Միացրու տեսանյութի յուրաքանչյուր իսպաներեն արտահայտություն իր ճշգրիտ հայերեն թարգմանության հետ։',
    maxScore: 6,
  },
  {
    id: 'donde-vale-mas',
    number: '02',
    titleEs: '¿Dónde vale más?',
    titleHy: 'Որտե՞ղ է ավելի թանկ արժենում',
    descEs: 'Compara los cuatro lugares del vídeo y descubre dónde cuesta más la misma botella.',
    descHy: 'Համեմատիր տեսանյութի չորս վայրերը և ընտրիր, թե որտեղ է նույն շիշը ավելի թանկ։',
    maxScore: 5,
  },
  {
    id: 'completa-frase',
    number: '03',
    titleEs: 'Completa la frase',
    titleHy: 'Լրացրու նախադասությունը',
    descEs: 'Elige el final adecuado para reconstruir las ideas clave del mensaje.',
    descHy: 'Ընտրիր ճիշտ ավարտը՝ ուղերձի հիմնական մտքերը վերականգնելու համար։',
    maxScore: 6,
  },
  {
    id: 'verdadero-falso',
    number: '04',
    titleEs: 'Verdadero o falso',
    titleHy: 'Ճիշտ է, թե սխալ',
    descEs: 'Comprueba cuánto recuerdas del contenido y del mensaje del vídeo.',
    descHy: 'Ստուգիր, թե որքան լավ ես հիշում տեսանյութի բովանդակությունն ու միտքը։',
    maxScore: 7,
  },
  {
    id: 'ordena-mensaje',
    number: '05',
    titleEs: 'Ordena el mensaje',
    titleHy: 'Դասավորիր ուղերձը',
    descEs: 'Coloca las frases en el orden lógico en el que aparecen en la reflexión.',
    descHy: 'Դասավորիր նախադասությունները տրամաբանական հերթականությամբ։',
    maxScore: 6,
  },
  {
    id: 'mejor-opcion',
    number: '06',
    titleEs: 'Elige la mejor opción',
    titleHy: 'Ընտրիր լավագույն տարբերակը',
    descEs: 'Aplica el condicional, el subjuntivo y las estructuras clave del vídeo.',
    descHy: 'Կիրառիր պայմանականը, ստորադասականը և տեսանյութի հիմնական քերականական կառույցները։',
    maxScore: 6,
  },
  {
    id: 'idea-principal',
    number: '07',
    titleEs: 'Encuentra la idea principal',
    titleHy: 'Գտիր գլխավոր միտքը',
    descEs: 'Identifica la enseñanza esencial detrás de cada parte de la analogía.',
    descHy: 'Բացահայտիր համեմատության յուրաքանչյուր մասի իրական գաղափարը։',
    maxScore: 4,
  },
  {
    id: 'reflexion',
    number: '08',
    titleEs: 'Juego de reflexión',
    titleHy: 'Մտորումների խաղ',
    descEs: 'Lee cada situación real y decide si refleja un entorno correcto o equivocado.',
    descHy: 'Կարդա իրավիճակը և որոշիր՝ դա ճի՞շտ միջավայր է, թե՞ սխալ։',
    maxScore: 8,
  },
  {
    id: 'palabra-oculta',
    number: '09',
    titleEs: 'Palabra oculta',
    titleHy: 'Գաղտնի բառը',
    descEs: 'Adivina letra por letra las 8 palabras esenciales del vídeo.',
    descHy: 'Գուշակիր տառ առ տառ տեսանյութի 8 կարևոր բառերը։',
    maxScore: 8,
  },
  {
    id: 'reto-final',
    number: '10',
    titleEs: 'Mini reto final',
    titleHy: 'Փոքր եզրափակիչ մարտահրավեր',
    descEs: 'Desafío rápido de 8 preguntas mixtas con puntuación para consolidar todo.',
    descHy: '8 խառը հարցից բաղկացած արագ մարտահրավեր՝ ամբողջ նյութը ամրապնդելու համար։',
    maxScore: 8,
  },
];

// 1) Emparejar frases
export const MATCH_PAIRS: { id: string; es: string; hy: string }[] = [
  { id: 'm1', es: 'Misma botella, diferente entorno, diferente precio.', hy: 'Նույն շիշը, տարբեր միջավայր, տարբեր գին։' },
  { id: 'm2', es: 'El problema no eres tú, sino el lugar equivocado.', hy: 'Խնդիրը դու չես, այլ սխալ վայրը։' },
  { id: 'm3', es: 'Estoy a punto de coger un vuelo.', hy: 'Պատրաստվում եմ ինքնաթիռ նստել։' },
  { id: 'm4', es: 'Estás atrapado en un sitio donde no se te valora.', hy: 'Հայտնվել ես մի վայրում, որտեղ քեզ չեն գնահատում։' },
  { id: 'm5', es: 'La próxima vez que te sientas subestimado...', hy: 'Հաջորդ անգամ, երբ քեզ թերագնահատված զգաս...' },
  { id: 'm6', es: 'Gente alineada con tu valor real.', hy: 'Քո իրական արժեքին համապատասխանող մարդիկ։' },
];

// 2) ¿Dónde vale más?
export interface PlaceInfo {
  id: 'supermercado' | 'gimnasio' | 'aeropuerto' | 'avion';
  nameEs: string;
  nameHy: string;
  priceLabel: string;
  rank: number;
}

export const PLACES_INFO: PlaceInfo[] = [
  { id: 'supermercado', nameEs: 'Supermercado', nameHy: 'Սուպերմարկետ', priceLabel: '1,30 – 1,50 €', rank: 1 },
  { id: 'gimnasio', nameEs: 'Gimnasio', nameHy: 'Մարզասրահ', priceLabel: '2 – 3 €', rank: 2 },
  { id: 'aeropuerto', nameEs: 'Aeropuerto', nameHy: 'Օդանավակայան', priceLabel: '4 – 6 €', rank: 3 },
  { id: 'avion', nameEs: 'Avión', nameHy: 'Ինքնաթիռ', priceLabel: '10 pavos (10 €)', rank: 4 },
];

export interface WhereMoreRound {
  id: number;
  promptEs: string;
  promptHy: string;
  choices: PlaceInfo['id'][];
  correctId: PlaceInfo['id'];
  feedbackEs: string;
  feedbackHy: string;
}

export const WHERE_MORE_ROUNDS: WhereMoreRound[] = [
  {
    id: 1,
    promptEs: '¿Dónde cuesta más la misma botella de agua?',
    promptHy: 'Որտե՞ղ է նույն ջրի շիշը ավելի թանկ արժենում։',
    choices: ['gimnasio', 'supermercado'],
    correctId: 'gimnasio',
    feedbackEs: 'En el gimnasio cuesta unos 2–3 €, más que en el supermercado (1,30–1,50 €).',
    feedbackHy: 'Մարզասրահում այն արժե 2–3 եվրո, ավելի թանկ, քան սուպերմարկետում (1,30–1,50 €)։',
  },
  {
    id: 2,
    promptEs: 'Entre estos dos lugares, ¿en cuál pagarías más por el agua?',
    promptHy: 'Այս երկու վայրերից որո՞ւմ ավելի շատ կվճարեիր ջրի համար։',
    choices: ['gimnasio', 'aeropuerto'],
    correctId: 'aeropuerto',
    feedbackEs: 'En el aeropuerto el precio sube a 4–6 €, el doble que en el gimnasio.',
    feedbackHy: 'Օդանավակայանում գինը բարձրանում է մինչև 4–6 եվրո՝ երկու անգամ ավելի, քան մարզասրահում։',
  },
  {
    id: 3,
    promptEs: '¿Dónde es más cara la botella y además te la dan más pequeña?',
    promptHy: 'Որտե՞ղ է շիշը ամենաթանկը, այն էլ՝ ավելի փոքր չափով։',
    choices: ['avion', 'aeropuerto'],
    correctId: 'avion',
    feedbackEs: 'En el avión te la darían más pequeña y encima por 10 pavos.',
    feedbackHy: 'Ինքնաթիռում քեզ ավելի փոքր շիշ կտային, այն էլ՝ 10 եվրոյով։',
  },
  {
    id: 4,
    promptEs: '¿En cuál de estos tres sitios vale MENOS la botella?',
    promptHy: 'Այս երեք վայրերից որո՞ւմ է շիշը ԱՄԵՆԱԷԺԱՆԸ։',
    choices: ['aeropuerto', 'supermercado', 'avion'],
    correctId: 'supermercado',
    feedbackEs: 'En el supermercado es donde tiene el precio más bajo (alrededor de 1,30–1,50 €).',
    feedbackHy: 'Սուպերմարկետում այն ունի ամենացածր գինը (մոտ 1,30–1,50 եվրո)։',
  },
  {
    id: 5,
    promptEs: 'Entre los cuatro lugares del vídeo, ¿dónde alcanza su valor máximo?',
    promptHy: 'Տեսանյութի չորս վայրերից որո՞ւմ է այն հասնում իր առավելագույն գնին։',
    choices: ['gimnasio', 'aeropuerto', 'avion', 'supermercado'],
    correctId: 'avion',
    feedbackEs: 'En el avión alcanza los 10 euros: misma agua, diferente entorno, diferente precio.',
    feedbackHy: 'Ինքնաթիռում հասնում է 10 եվրոյի․ նույն ջուրը, տարբեր միջավայր, տարբեր գին։',
  },
];

// 3) Completa la frase
export interface CompleteSentenceItem {
  id: number;
  startEs: string;
  startHy: string;
  options: BilingualText[];
  correctIndex: number;
}

export const COMPLETE_SENTENCES: CompleteSentenceItem[] = [
  {
    id: 1,
    startEs: 'Cuando la gente no ve tu valor, el problema no eres tú, ...',
    startHy: 'Երբ մարդիկ չեն տեսնում քո արժեքը, խնդիրը դու չես, ...',
    options: [
      { es: 'pero la botella cuesta treinta euros.', hy: 'բայց շիշը երեսուն եվրո արժե։' },
      { es: 'sino que es porque estás en el lugar equivocado.', hy: 'այլ այն, որ սխալ վայրում ես գտնվում։' },
      { es: 'porque nunca compras agua en el aeropuerto.', hy: 'քանի որ երբեք օդանավակայանում ջուր չես գնում։' },
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    startEs: 'Entonces estamos de acuerdo que la misma botella, el mismo agua, diferente entorno, ...',
    startHy: 'Ուրեմն համաձայն ենք, որ նույն շիշը, նույն ջուրը, տարբեր միջավայր՝ ...',
    options: [
      { es: 'diferente sabor.', hy: 'տարբեր համ։' },
      { es: 'diferente tamaño siempre.', hy: 'միշտ տարբեր չափ։' },
      { es: 'diferente precio.', hy: 'տարբեր գին։' },
    ],
    correctIndex: 2,
  },
  {
    id: 3,
    startEs: 'Tal vez porque estás atrapado en un sitio ...',
    startHy: 'Գուցե այն պատճառով, որ հայտնվել ես մի վայրում, ...',
    options: [
      { es: 'donde no se te valora.', hy: 'որտեղ քեզ չեն գնահատում։' },
      { es: 'donde siempre hace frío.', hy: 'որտեղ միշտ ցուրտ է։' },
      { es: 'donde venden vuelos baratos.', hy: 'որտեղ էժան թռիչքներ են վաճառում։' },
    ],
    correctIndex: 0,
  },
  {
    id: 4,
    startEs: 'La próxima vez que te sientas subestimado, pregúntate: ...',
    startHy: 'Հաջորդ անգամ, երբ քեզ թերագնահատված զգաս, հարցրու ինքդ քեզ՝ ...',
    options: [
      { es: '¿qué hora es?', hy: 'ժամը քանի՞սն է։' },
      { es: '¿cuánto cuesta el gimnasio?', hy: 'որքա՞ն արժե մարզասրահը։' },
      { es: '¿dónde estoy?', hy: 'որտե՞ղ եմ ես։' },
    ],
    correctIndex: 2,
  },
  {
    id: 5,
    startEs: 'Imagínate lo que pasa cuando te empiezas a rodear de ...',
    startHy: 'Պատկերացրու, թե ինչ է լինում, երբ սկսում ես շրջապատվել ...',
    options: [
      { es: 'la gente correcta.', hy: 'ճիշտ մարդկանցով։' },
      { es: 'más botellas de cristal.', hy: 'ավելի շատ ապակե շշերով։' },
      { es: 'personas que te hacen dudar.', hy: 'քեզ կասկածել ստիպող մարդկանցով։' },
    ],
    correctIndex: 0,
  },
  {
    id: 6,
    startEs: 'Y te adentras en un entorno con gente alineada ...',
    startHy: 'Եվ մուտք ես գործում մի միջավայր, որտեղ մարդիկ համահունչ են ...',
    options: [
      { es: 'con el precio del supermercado.', hy: 'սուպերմարկետի գնին։' },
      { es: 'con tu valor real.', hy: 'քո իրական արժեքին։' },
      { es: 'con los horarios del avión.', hy: 'ինքնաթիռի չվացուցակին։' },
    ],
    correctIndex: 1,
  },
];

// 4) Verdadero o falso
export interface TrueFalseItem {
  id: number;
  statementEs: string;
  statementHy: string;
  isTrue: boolean;
  reasonEs: string;
  reasonHy: string;
}

export const TRUE_FALSE_ITEMS: TrueFalseItem[] = [
  {
    id: 1,
    statementEs: 'En el vídeo se habla de una botella de agua de cristal.',
    statementHy: 'Տեսանյութում խոսվում է ապակե ջրի շշի մասին։',
    isTrue: true,
    reasonEs: 'Verdadero: el interlocutor pregunta «Este cristal, ¿no?» y el otro responde «Sí».',
    reasonHy: 'Ճիշտ է․ զրուցակիցը հարցնում է «Այս ապակե շիշը, չէ՞», և պատասխանը «Այո» է։',
  },
  {
    id: 2,
    statementEs: 'En el gimnasio la botella cuesta entre cuatro y seis euros.',
    statementHy: 'Մարզասրահում շիշը արժե չորսից վեց եվրո։',
    isTrue: false,
    reasonEs: 'Falso: en el gimnasio cuesta dos o tres euros; cuatro a seis euros es en el aeropuerto.',
    reasonHy: 'Սխալ է․ մարզասրահում արժե երկու-երեք եվրո, իսկ չորսից վեց եվրո՝ օդանավակայանում։',
  },
  {
    id: 3,
    statementEs: 'En el avión la botella es más pequeña y además cuesta 10 pavos.',
    statementHy: 'Ինքնաթիռում շիշն ավելի փոքր է և այն էլ արժե 10 եվրո։',
    isTrue: true,
    reasonEs: 'Verdadero: «Bueno, te la daría más pequeña y encima por 10 pavos».',
    reasonHy: 'Ճիշտ է․ «Դե, քեզ ավելի փոքր շիշ կտային, այն էլ՝ 10 եվրոյով»։',
  },
  {
    id: 4,
    statementEs: 'El mensaje del vídeo dice que el agua cambia de calidad en cada lugar.',
    statementHy: 'Տեսանյութի ուղերձն ասում է, որ ջրի որակը ամեն վայրում փոխվում է։',
    isTrue: false,
    reasonEs: 'Falso: es exactamente la misma botella y el mismo agua; lo que cambia es el entorno.',
    reasonHy: 'Սխալ է․ նույն շիշն է ու նույն ջուրը, փոխվում է միայն միջավայրը։',
  },
  {
    id: 5,
    statementEs: 'Según el vídeo, cuando nadie ve tu valor, siempre es culpa tuya.',
    statementHy: 'Ըստ տեսանյութի՝ երբ ոչ ոք չի տեսնում քո արժեքը, միշտ դու ես մեղավոր։',
    isTrue: false,
    reasonEs: 'Falso: el problema no eres tú, sino que quizá estás en el lugar equivocado.',
    reasonHy: 'Սխալ է․ խնդիրը դու չես, այլ այն, որ գուցե սխալ վայրում ես գտնվում։',
  },
  {
    id: 6,
    statementEs: 'Si te sientes subestimado, el autor aconseja preguntarte: «¿Dónde estoy?».',
    statementHy: 'Եթե քեզ թերագնահատված ես զգում, հեղինակը խորհուրդ է տալիս հարցնել՝ «Որտե՞ղ եմ ես»։',
    isTrue: true,
    reasonEs: 'Verdadero: nos invita a recordar el ejemplo del agua y revisar nuestro entorno.',
    reasonHy: 'Ճիշտ է․ նա հորդորում է հիշել ջրի օրինակը և վերանայել մեր միջավայրը։',
  },
  {
    id: 7,
    statementEs: 'El hablante menciona al final a un interlocutor llamado Jorge.',
    statementHy: 'Խոսողը տեսանյութում հիշատակում է Խորխե անունը։',
    isTrue: true,
    reasonEs: 'Verdadero: dice «Y te preguntarás, Jorge, y aquí vienen todas estas preguntas».',
    reasonHy: 'Ճիշտ է․ նա ասում է «Եվ դու կհարցնես, Խորխե...»։',
  },
];

// 5) Ordena el mensaje
export interface OrderStepItem {
  id: string;
  order: number;
  es: string;
  hy: string;
}

export const ORDER_MESSAGE_STEPS: OrderStepItem[] = [
  { id: 'o1', order: 1, es: 'La misma botella cuesta distinto en el supermercado, el gimnasio, el aeropuerto y el avión.', hy: 'Նույն շիշը տարբեր գին ունի սուպերմարկետում, մարզասրահում, օդանավակայանում և ինքնաթիռում։' },
  { id: 'o2', order: 2, es: 'Misma botella, mismo agua, diferente entorno, diferente precio.', hy: 'Նույն շիշը, նույն ջուրը, տարբեր միջավայր, տարբեր գին։' },
  { id: 'o3', order: 3, es: 'Cuando la gente no ve tu valor, el problema no eres tú.', hy: 'Երբ մարդիկ չեն տեսնում քո արժեքը, խնդիրը դու չես։' },
  { id: 'o4', order: 4, es: 'Tal vez estás en el lugar equivocado o atrapado donde no se te valora.', hy: 'Գուցե սխալ վայրում ես կամ հայտնվել ես մի տեղում, որտեղ քեզ չեն գնահատում։' },
  { id: 'o5', order: 5, es: 'La próxima vez que te sientas subestimado, pregúntate: ¿dónde estoy?', hy: 'Հաջորդ անգամ, երբ քեզ թերագնահատված զգաս, հարցրու՝ որտե՞ղ եմ ես։' },
  { id: 'o6', order: 6, es: 'Rodéate de la gente correcta y adéntrate en un entorno alineado con tu valor real.', hy: 'Շրջապատվիր ճիշտ մարդկանցով և մուտք գործիր քո իրական արժեքին համահունչ միջավայր։' },
];

// 6) Elige la mejor opción (gramática aplicada)
export interface GrammarChoiceItem {
  id: number;
  promptEs: string;
  promptHy: string;
  options: string[];
  correctIndex: number;
  noteEs: string;
  noteHy: string;
}

export const GRAMMAR_GAME_ITEMS: GrammarChoiceItem[] = [
  {
    id: 1,
    promptEs: '¿Cuánto _______ tú que cuesta este agua en el aeropuerto?',
    promptHy: 'Ի՞նչ կասեիր դու՝ որքան արժե այս ջուրը օդանավակայանում։',
    options: ['decías', 'dices', 'dirías', 'dirás'],
    correctIndex: 2,
    noteEs: 'Condicional simple irregular de «decir»: dirías.',
    noteHy: '«Decir» բայի անկանոն պայմանականը՝ dirías։',
  },
  {
    id: 2,
    promptEs: 'El problema no es tu talento, _______ el lugar donde trabajas.',
    promptHy: 'Խնդիրը քո տաղանդը չէ, այլ այն վայրը, որտեղ աշխատում ես։',
    options: ['sino', 'pero', 'sino que', 'aunque'],
    correctIndex: 0,
    noteEs: 'Delante de un sustantivo («el lugar») se usa «sino».',
    noteHy: 'Գոյականից («el lugar») առաջ գործածվում է «sino»։',
  },
  {
    id: 3,
    promptEs: 'La próxima vez que te _______ subestimado, recuerda esta analogía.',
    promptHy: 'Հաջորդ անգամ, երբ քեզ թերագնահատված զգաս, հիշիր այս համեմատությունը։',
    options: ['sientes', 'sentirás', 'sentías', 'sientas'],
    correctIndex: 3,
    noteEs: '«La próxima vez que» + acción futura exige subjuntivo: «sientas».',
    noteHy: '«La próxima vez que» + ապագա գործողություն պահանջում է ստորադասական՝ «sientas»։',
  },
  {
    id: 4,
    promptEs: 'Estoy en la puerta de embarque, a punto de _______ el vuelo.',
    promptHy: 'Նստեցման դարպասի մոտ եմ, պատրաստվում եմ ինքնաթիռ նստել։',
    options: ['cojo', 'coger', 'cogiendo', 'coja'],
    correctIndex: 1,
    noteEs: '«Estar a punto de» siempre va seguido de infinitivo.',
    noteHy: '«Estar a punto de»-ից հետո միշտ անորոշ բայ է։',
  },
  {
    id: 5,
    promptEs: 'Aquí no se _______ tu dedicación diaria.',
    promptHy: 'Այստեղ քո ամենօրյա նվիրումը չի գնահատվում։',
    options: ['valoran', 'valoren', 'valora', 'valorando'],
    correctIndex: 2,
    noteEs: 'Pasiva refleja con sujeto singular («tu dedicación»): «se valora».',
    noteHy: 'Կրավորական «se»՝ եզակի ենթակայով («tu dedicación»)՝ «se valora»։',
  },
  {
    id: 6,
    promptEs: '_______ lo que lograrías con gente alineada con tu valor.',
    promptHy: 'Պատկերացրո՛ւ, թե ինչի կհասնեիր քո արժեքին համահունչ մարդկանց հետ։',
    options: ['Imagínate', 'Te imagina', 'Imaginas te', 'Imaginarte'],
    correctIndex: 0,
    noteEs: 'Imperativo afirmativo + pronombre al final con tilde: «Imagínate».',
    noteHy: 'Դրական հրամայական + վերջից կցված դերանուն շեշտով՝ «Imagínate»։',
  },
];

// 7) Encuentra la idea principal
export interface MainIdeaRound {
  id: number;
  excerptEs: string;
  excerptHy: string;
  options: BilingualText[];
  correctIndex: number;
}

export const MAIN_IDEA_ROUNDS: MainIdeaRound[] = [
  {
    id: 1,
    excerptEs: '«La misma botella, el mismo agua, diferente entorno, diferente precio.»',
    excerptHy: '«Նույն շիշը, նույն ջուրը, տարբեր միջավայր, տարբեր գին»։',
    options: [
      { es: 'Es mejor comprar siempre botellas de plástico en vez de cristal.', hy: 'Ավելի լավ է միշտ պլաստիկ շշեր գնել ապակու փոխարեն։' },
      { es: 'Los aeropuertos deberían cerrar sus tiendas de bebidas.', hy: 'Օդանավակայանները պետք է փակեն ըմպելիքների խանութները։' },
      { es: 'El contexto determina cómo se percibe el valor de algo sin cambiar su esencia.', hy: 'Միջավայրը որոշում է, թե ինչպես է ընկալվում արժեքը՝ առանց փոխելու դրա էությունը։' },
    ],
    correctIndex: 2,
  },
  {
    id: 2,
    excerptEs: '«Cuando la gente no ve tu valor, el problema no eres tú, sino que estás en el lugar equivocado.»',
    excerptHy: '«Երբ մարդիկ չեն տեսնում քո արժեքը, խնդիրը դու չես, այլ այն, որ սխալ վայրում ես»։',
    options: [
      { es: 'La falta de reconocimiento ajeno suele señalar un entorno inadecuado, no falta de mérito propio.', hy: 'Ուրիշների անուշադրությունը հաճախ սխալ միջավայրի նշան է, ոչ թե քո արժեքի պակասի։' },
      { es: 'Nunca debemos escuchar críticas constructivas de nadie.', hy: 'Երբեք չպետք է լսենք որևէ մեկի կառուցողական քննադատությունը։' },
      { es: 'Viajar en avión resuelve los problemas personales.', hy: 'Ինքնաթիռով ճամփորդելը լուծում է անձնական խնդիրները։' },
    ],
    correctIndex: 0,
  },
  {
    id: 3,
    excerptEs: '«La próxima vez que te sientas subestimado, pregúntate: ¿dónde estoy?»',
    excerptHy: '«Հաջորդ անգամ, երբ քեզ թերագնահատված զգաս, հարցրու՝ որտե՞ղ եմ ես»։',
    options: [
      { es: 'Debes memorizar la dirección exacta de cada lugar que visitas.', hy: 'Պետք է անգիր անես ամեն այցելած վայրի հասցեն։' },
      { es: 'Antes de dudar de ti mismo, analiza el ambiente que te rodea.', hy: 'Ինքդ քեզ կասկածելուց առաջ վերլուծիր քեզ շրջապատող միջավայրը։' },
      { es: 'Sentirse subestimado significa que ya no puedes mejorar.', hy: 'Թերագնահատված զգալը նշանակում է, որ այլևս չես կարող զարգանալ։' },
    ],
    correctIndex: 1,
  },
  {
    id: 4,
    excerptEs: '¿Cuál es el mensaje global de todo el vídeo?',
    excerptHy: 'Ո՞րն է ամբողջ տեսանյութի գլխավոր ուղերձը։',
    options: [
      { es: 'Comparar precios en España para ahorrar dinero al viajar.', hy: 'Իսպանիայում գները համեմատել՝ ճամփորդելիս խնայելու համար։' },
      { es: 'Evitar ir al gimnasio y al supermercado el mismo día.', hy: 'Խուսափել նույն օրը մարզասրահ և սուպերմարկետ գնալուց։' },
      { es: 'Conocer tu propio valor y rodearte de personas y entornos que realmente lo reconozcan.', hy: 'Գիտակցել սեփական արժեքը և շրջապատվել այնպիսի մարդկանցով ու միջավայրով, որոնք իսկապես գնահատում են այն։' },
    ],
    correctIndex: 2,
  },
];

// 8) Juego de reflexión
export interface ReflectionScenario {
  id: number;
  situationEs: string;
  situationHy: string;
  answer: 'correcto' | 'equivocado';
  insightEs: string;
  insightHy: string;
}

export const REFLECTION_SCENARIOS: ReflectionScenario[] = [
  {
    id: 1,
    situationEs: 'En tu equipo escuchan tus propuestas con respeto y agradecen tu esfuerzo.',
    situationHy: 'Քո թիմում հարգանքով են լսում առաջարկներդ և գնահատում են քո ջանքերը։',
    answer: 'correcto',
    insightEs: 'Un entorno donde se reconoce tu aporte fortalece tu confianza.',
    insightHy: 'Միջավայրը, որտեղ գնահատվում է քո ներդրումը, ամրապնդում է ինքնավստահությունդ։',
  },
  {
    id: 2,
    situationEs: 'Cada vez que consigues un logro, tus conocidos se burlan o le quitan importancia.',
    situationHy: 'Ամեն անգամ, երբ հաջողության ես հասնում, ծանոթներդ ծաղրում են կամ նսեմացնում այն։',
    answer: 'equivocado',
    insightEs: 'Minimizar tus avances es una señal clara de un entorno que te subestima.',
    insightHy: 'Քո առաջընթացը նսեմացնելը թերագնահատող միջավայրի հստակ նշան է։',
  },
  {
    id: 3,
    situationEs: 'Tus amigos te animan a aprender cosas nuevas y celebran tu crecimiento sin envidia.',
    situationHy: 'Ընկերներդ քաջալերում են նոր բաներ սովորել և առանց նախանձի ուրախանում են քո աճով։',
    answer: 'correcto',
    insightEs: 'Rodearse de gente alineada con tu crecimiento multiplica tu potencial.',
    insightHy: 'Քո աճին համահունչ մարդկանցով շրջապատվելը բազմապատկում է քո ներուժը։',
  },
  {
    id: 4,
    situationEs: 'Llevas años esforzándote en un trabajo donde nunca te dan crédito por tus ideas.',
    situationHy: 'Տարիներ շարունակ ջանք ես թափում մի աշխատանքում, որտեղ երբեք չեն նշում քո գաղափարների արժեքը։',
    answer: 'equivocado',
    insightEs: 'Estar atrapado donde no se te valora te hace cuestionar tu propio talento.',
    insightHy: 'Այնտեղ մնալը, որտեղ քեզ չեն գնահատում, ստիպում է կասկածել սեփական տաղանդիդ։',
  },
  {
    id: 5,
    situationEs: 'Cuando cometes un error, tus compañeros te ayudan a mejorar sin humillarte.',
    situationHy: 'Երբ սխալ ես անում, գործընկերներդ օգնում են ուղղել՝ առանց քեզ նվաստացնելու։',
    answer: 'correcto',
    insightEs: 'El respeto incluso en el error define a la gente correcta.',
    insightHy: 'Նույնիսկ սխալի պահին հարգանք պահպանելը բնորոշ է ճիշտ մարդկանց։',
  },
  {
    id: 6,
    situationEs: 'Sientes que debes esconder quién eres para que el grupo te acepte.',
    situationHy: 'Զգում ես, որ պետք է թաքցնես քո իրական «ես»-ը, որպեսզի խումբը քեզ ընդունի։',
    answer: 'equivocado',
    insightEs: 'En el lugar correcto no tienes que reducirte para encajar.',
    insightHy: 'Ճիշտ վայրում կարիք չկա փոքրանալու՝ ընդունվելու համար։',
  },
  {
    id: 7,
    situationEs: 'Alguien te señala honestamente cómo mejorar porque cree sinceramente en tu capacidad.',
    situationHy: 'Ինչ-որ մեկը անկեղծորեն ցույց է տալիս՝ ինչպես լավանալ, քանի որ հավատում է քո կարողությանը։',
    answer: 'correcto',
    insightEs: 'La sinceridad constructiva nace de personas que ven tu valor real.',
    insightHy: 'Կառուցողական անկեղծությունը գալիս է այն մարդկանցից, որոնք տեսնում են քո իրական արժեքը։',
  },
  {
    id: 8,
    situationEs: 'Te repiten constantemente que no eres suficiente y empiezas a creerlo.',
    situationHy: 'Անընդհատ կրկնում են, որ դու բավարար չես, և դու սկսում ես հավատալ դրան։',
    answer: 'equivocado',
    insightEs: 'Nunca permitas que nadie te haga dudar de tu propio valor.',
    insightHy: 'Երբեք թույլ մի տուր, որ որևէ մեկը ստիպի քեզ կասկածել սեփական արժեքիդ վրա։',
  },
];

// 9) Palabra oculta
export interface HiddenWordItem {
  word: string;
  clueEs: string;
  clueHy: string;
  hy: string;
}

export const HIDDEN_WORDS: HiddenWordItem[] = [
  { word: 'VALOR', clueEs: 'Lo que nunca debes permitir que nadie te haga cuestionar.', clueHy: 'Այն, ինչի վրա երբեք չպետք է թույլ տաս որևէ մեկին կասկած առաջացնել։', hy: 'արժեք' },
  { word: 'ENTORNO', clueEs: 'El ambiente y las personas que te rodean.', clueHy: 'Միջավայրը և քեզ շրջապատող մարդիկ։', hy: 'միջավայր' },
  { word: 'BOTELLA', clueEs: 'El objeto de cristal que aparece en la analogía.', clueHy: 'Ապակե առարկան, որը հանդես է գալիս համեմատության մեջ։', hy: 'շիշ' },
  { word: 'PRECIO', clueEs: 'Lo que cambia de 1,50 a 10 euros según el lugar.', clueHy: 'Այն, ինչ փոխվում է 1,50-ից մինչև 10 եվրո՝ ըստ վայրի։', hy: 'գին' },
  { word: 'GENTE', clueEs: 'Las personas correctas con las que debes rodearte.', clueHy: 'Ճիշտ մարդիկ, որոնցով պետք է շրջապատվել։', hy: 'մարդիկ' },
  { word: 'AGUA', clueEs: 'El contenido que nunca cambia dentro de la botella.', clueHy: 'Շշի պարունակությունը, որը երբեք չի փոխվում։', hy: 'ջուր' },
  { word: 'VUELO', clueEs: 'Lo que estás a punto de coger en el aeropuerto.', clueHy: 'Այն, ինչ պատրաստվում ես նստել օդանավակայանում։', hy: 'թռիչք / չվերթ' },
  { word: 'AEROPUERTO', clueEs: 'El lugar donde la botella cuesta entre cuatro y seis euros.', clueHy: 'Այն վայրը, որտեղ շիշը արժե չորսից վեց եվրո։', hy: 'օդանավակայան' },
];

// 10) Mini reto final
export interface FinalChallengeQuestion {
  id: number;
  questionEs: string;
  questionHy: string;
  options: string[];
  correctIndex: number;
}

export const FINAL_CHALLENGE_QUESTIONS: FinalChallengeQuestion[] = [
  {
    id: 1,
    questionEs: '¿Qué significa «10 pavos» en el vídeo?',
    questionHy: 'Ի՞նչ է նշանակում «10 pavos» տեսանյութում։',
    options: ['10 botellas', '10 minutos', '10 euros (coloquial)', '10 vuelos'],
    correctIndex: 2,
  },
  {
    id: 2,
    questionEs: '¿Cuánto cuesta la botella en el aeropuerto según el vídeo?',
    questionHy: 'Որքա՞ն արժե շիշը օդանավակայանում՝ ըստ տեսանյութի։',
    options: ['4–6 euros', '1,30 euros', '2–3 euros', '10 euros'],
    correctIndex: 0,
  },
  {
    id: 3,
    questionEs: 'Completa: «El problema no eres tú, _______ estás en el lugar equivocado».',
    questionHy: 'Լրացրու․ «Խնդիրը դու չես, ... սխալ վայրում ես գտնվում»։',
    options: ['pero que', 'sino', 'porque sino', 'sino que'],
    correctIndex: 3,
  },
  {
    id: 4,
    questionEs: '¿Cuál es el significado armenio de «subestimar»?',
    questionHy: 'Ո՞րն է «subestimar» բայի հայերեն իմաստը։',
    options: ['գնահատել', 'թերագնահատել', 'շրջապատվել', 'մուտք գործել'],
    correctIndex: 1,
  },
  {
    id: 5,
    questionEs: 'Completa con subjuntivo: «La próxima vez que te _______ subestimado...»',
    questionHy: 'Լրացրու ստորադասականով․ «Հաջորդ անգամ, երբ քեզ թերագնահատված զգաս...»',
    options: ['sientes', 'sentías', 'sientas', 'sentirás'],
    correctIndex: 2,
  },
  {
    id: 6,
    questionEs: '¿Qué estructura expresa una acción inminente?',
    questionHy: 'Ո՞ր կառույցն է արտահայտում անմիջապես տեղի ունենալիք գործողություն։',
    options: ['pasar de... a...', 'estar a punto de + infinitivo', 'estar de acuerdo', 'adentrarse en'],
    correctIndex: 1,
  },
  {
    id: 7,
    questionEs: '¿Cuál es la forma más natural de «recuerdas de agua»?',
    questionHy: 'Ո՞րն է «recuerdas de agua» արտահայտության ամենաբնական ձևը։',
    options: ['acuérdate del agua', 'recuerda de agua', 'recuérdate agua', 'acuerda el agua'],
    correctIndex: 0,
  },
  {
    id: 8,
    questionEs: '¿Qué significa «adentrarse en un entorno»?',
    questionHy: 'Ի՞նչ է նշանակում «adentrarse en un entorno»։',
    options: ['Սխալվել վայրի մեջ', 'Թողնել միջավայրը', 'Կասկածել սեփական արժեքի վրա', 'Մուտք գործել / խորանալ միջավայրի մեջ'],
    correctIndex: 3,
  },
];
