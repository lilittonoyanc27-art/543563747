import { GrammarTopic } from './types';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'condicional-simple',
    number: '01',
    title: 'Condicional simple',
    titleHy: 'Պայմանական պարզ ժամանակ',
    level: 'B1–B2',
    summaryEs:
      'Se utiliza para expresar hipótesis, cálculos aproximados, consejos y situaciones imaginarias, exactamente como en las preguntas sobre el precio de la botella.',
    summaryHy:
      'Օգտագործվում է ենթադրություններ, մոտավոր հաշվարկներ, խորհուրդներ և երևակայական իրավիճակներ արտահայտելու համար՝ ճիշտ ինչպես շշի գնի վերաբերյալ հարցերում։',
    blocks: [
      {
        headingEs: 'Cómo se forma',
        headingHy: 'Ինչպես է կազմվում',
        bodyEs:
          'En los verbos regulares, se añaden las terminaciones -ía, -ías, -ía, -íamos, -íais, -ían directamente al infinitivo completo (-ar, -er, -ir): costar → costaría, comprar → compraría, vivir → viviría.',
        bodyHy:
          'Կանոնավոր բայերում անորոշ դերբային (-ar, -er, -ir) ուղղակի ավելացվում են -ía, -ías, -ía, -íamos, -íais, -ían վերջավորությունները՝ costar → costaría, comprar → compraría, vivir → viviría։',
      },
      {
        headingEs: 'Cuándo se usa',
        headingHy: 'Երբ է գործածվում',
        bodyEs:
          '1) Preguntas hipotéticas («¿Cuánto dirías que cuesta?»). 2) Situaciones imaginarias («¿Cuánto me costaría en el avión?»). 3) Consejos («Yo cambiaría de entorno»). 4) Cortesía («¿Podrías ayudarme?»).',
        bodyHy:
          '1) Ենթադրական հարցեր («Ի՞նչ կասեիր՝ որքան արժե»): 2) Երևակայական իրավիճակներ («Որքա՞ն կարժենար ինքնաթիռում»): 3) Խորհուրդներ («Ես կփոխեի միջավայրը»): 4) Քաղաքավարություն («Կկարողանայի՞ր օգնել ինձ»):',
      },
      {
        headingEs: 'Verbos irregulares frecuentes',
        headingHy: 'Հաճախ հանդիպող անկանոն բայեր',
        bodyEs:
          'Algunos verbos cambian la raíz, pero mantienen siempre las mismas terminaciones (-ía, -ías, -ía...): decir → dir- (dirías), hacer → har-, poder → podr-, tener → tendr-, salir → saldr-, venir → vendr-, saber → sabr-.',
        bodyHy:
          'Որոշ բայերի արմատը փոխվում է, բայց վերջավորությունները մնում են նույնը (-ía, -ías, -ía...)՝ decir → dir- (dirías), hacer → har-, poder → podr-, tener → tendr-, salir → saldr-, venir → vendr-, saber → sabr-։',
      },
    ],
    table: {
      headers: ['Infinitivo', 'Raíz', 'Ejemplo (yo / tú / él)'],
      rows: [
        { col1: 'costar (regular)', col2: 'costar-', col3: 'costaría / costarías / costaría' },
        { col1: 'dar (regular)', col2: 'dar-', col3: 'daría / darías / daría' },
        { col1: 'decir (irregular)', col2: 'dir-', col3: 'diría / dirías / diría' },
        { col1: 'hacer (irregular)', col2: 'har-', col3: 'haría / harías / haría' },
        { col1: 'poder (irregular)', col2: 'podr-', col3: 'podría / podrías / podría' },
        { col1: 'tener (irregular)', col2: 'tendr-', col3: 'tendría / tendrías / tendría' },
      ],
    },
    examples: [
      {
        es: '¿Cuánto dirías que cuesta esta botella en el supermercado?',
        hy: 'Ի՞նչ կասեիր՝ որքան արժե այս շիշը սուպերմարկետում։',
      },
      {
        es: '¿Cuánto me costaría esta botella en el avión?',
        hy: 'Որքա՞ն կարժենար այս շիշը ինձ համար ինքնաթիռում։',
      },
      {
        es: 'Te la daría más pequeña y encima por 10 pavos.',
        hy: 'Քեզ ավելի փոքր շիշ կտային, այն էլ՝ 10 եվրոյով։',
      },
    ],
    exercises: [
      {
        id: 'g1-e1',
        promptEs: '¿Qué _______ (decir, tú) si alguien dudara de tu talento?',
        promptHy: 'Ի՞նչ կասեիր, եթե ինչ-որ մեկը կասկածեր քո տաղանդին։',
        options: ['decías', 'dirías', 'dices', 'dijeras'],
        correctIndex: 1,
        explanationEs: '«Decir» tiene raíz irregular «dir-» en condicional simple: tú dirías.',
        explanationHy: '«Decir» բայը պայմանական պարզում ունի անկանոն «dir-» արմատը՝ tú dirías։',
      },
      {
        id: 'g1-e2',
        promptEs: 'En un aeropuerto internacional, esa botella _______ (costar) cinco euros.',
        promptHy: 'Միջազգային օդանավակայանում այդ շիշը հինգ եվրո կարժենար։',
        options: ['costaría', 'cuestaría', 'costará', 'costaba'],
        correctIndex: 0,
        explanationEs: 'En condicional simple, «costar» es regular: mantiene la «o» del infinitivo (costaría).',
        explanationHy: 'Պայմանական պարզում «costar» բայը կանոնավոր է և պահպանում է անորոշի «o»-ն՝ costaría։',
      },
    ],
  },
  {
    id: 'estar-a-punto-de',
    number: '02',
    title: 'Estar a punto de + infinitivo',
    titleHy: 'Պատրաստվել անմիջապես ինչ-որ բան անել',
    level: 'B1',
    summaryEs:
      'Esta perífrasis indica que una acción está muy cerca de suceder, casi en el momento exacto en que hablamos.',
    summaryHy:
      'Այս բայական կառույցը ցույց է տալիս, որ գործողությունը շատ մոտ է տեղի ունենալուն՝ գրեթե հենց խոսելու պահին։',
    blocks: [
      {
        headingEs: 'Estructura y uso',
        headingHy: 'Կառուցվածք և գործածություն',
        bodyEs:
          'Se conjuga el verbo «estar» en cualquier tiempo (presente, imperfecto...) seguido siempre de «a punto de» + infinitivo. En imperfecto («estaba a punto de...») expresa algo que casi pasó pero fue interrumpido.',
        bodyHy:
          'Խոնարհվում է «estar» բայը ցանկացած ժամանակով, որին միշտ հաջորդում է «a punto de» + անորոշ բայ։ Անկատար անցյալում («estaba a punto de...») արտահայտում է մի բան, որը գրեթե տեղի էր ունենում, բայց ընդհատվեց։',
      },
    ],
    examples: [
      { es: 'Estoy a punto de coger un vuelo.', hy: 'Պատրաստվում եմ ինքնաթիռ նստել։' },
      { es: 'Estoy a punto de salir de casa.', hy: 'Ուր որ է տնից դուրս եմ գալիս։' },
      { es: 'Estamos a punto de empezar la reunión.', hy: 'Ուր որ է սկսելու ենք հանդիպումը։' },
    ],
    exercises: [
      {
        id: 'g2-e1',
        promptEs: 'Date prisa, el avión está a punto de _______.',
        promptHy: 'Շտապի՛ր, ինքնաթիռը ուր որ է օդ կբարձրանա։',
        options: ['despega', 'despegar', 'despegando', 'despegue'],
        correctIndex: 1,
        explanationEs: 'Después de «estar a punto de» siempre se usa un verbo en infinitivo.',
        explanationHy: '«Estar a punto de» արտահայտությունից հետո միշտ գործածվում է անորոշ բայ։',
      },
      {
        id: 'g2-e2',
        promptEs: 'Cuando me llamaste, yo _______ a punto de entrar al gimnasio.',
        promptHy: 'Երբ զանգահարեցիր ինձ, ես հենց պատրաստվում էի մարզասրահ մտնել։',
        options: ['estaba', 'estuve', 'estoy', 'había'],
        correctIndex: 0,
        explanationEs: 'Para describir una acción inminente en el pasado interrumpida por otra, usamos imperfecto: estaba a punto de.',
        explanationHy: 'Անցյալում անմիջապես կատարվելիք գործողությունը, որն ընդհատվել է, արտահայտվում է անկատար անցյալով՝ estaba a punto de։',
      },
    ],
  },
  {
    id: 'tal-vez',
    number: '03',
    title: 'Tal vez + indicativo / subjuntivo',
    titleHy: 'Գուցե + սահմանական / ստորադասական եղանակ',
    level: 'B2–C1',
    summaryEs:
      '«Tal vez» admite tanto indicativo como subjuntivo cuando va delante del verbo, pero el modo elegido refleja el grado de seguridad del hablante.',
    summaryHy:
      '«Tal vez»-ը բայից առաջ թույլ է տալիս թե՛ սահմանական, թե՛ ստորադասական եղանակ, սակայն ընտրությունը ցույց է տալիս խոսողի վստահության աստիճանը։',
    blocks: [
      {
        headingEs: 'Diferencia entre indicativo y subjuntivo',
        headingHy: 'Տարբերությունը սահմանականի և ստորադասականի միջև',
        bodyEs:
          'Con INDICATIVO («Tal vez estás en el lugar equivocado»), el hablante siente que la hipótesis es bastante probable o casi evidente. Con SUBJUNTIVO («Tal vez estés en el lugar equivocado»), expresa mayor duda, prudencia o una posibilidad más abierta.',
        bodyHy:
          'ՍԱՀՄԱՆԱԿԱՆ եղանակով («Tal vez estás...») խոսողը ենթադրությունը համարում է բավականին հավանական կամ գրեթե ակնհայտ։ ՍՏՈՐԱԴԱՍԱԿԱՆ եղանակով («Tal vez estés...») արտահայտվում է ավելի մեծ կասկած կամ զգուշավոր հավանականություն։',
      },
      {
        headingEs: 'Posición de «tal vez»',
        headingHy: '«Tal vez»-ի դիրքը նախադասության մեջ',
        bodyEs:
          'Si «tal vez» aparece DESPUÉS del verbo, solo se usa indicativo: «Estás en el lugar equivocado, tal vez».',
        bodyHy:
          'Եթե «tal vez»-ը դրվում է բայից ՀԵՏՈ, օգտագործվում է միայն սահմանական եղանակ՝ «Estás en el lugar equivocado, tal vez»։',
      },
    ],
    examples: [
      { es: 'Tal vez estás en el lugar equivocado.', hy: 'Գուցե (հավանաբար) սխալ վայրում ես գտնվում։' },
      { es: 'Tal vez estés en el lugar equivocado.', hy: 'Գուցե (հնարավոր է) սխալ վայրում լինես։' },
      { es: 'Tal vez no te valoran como mereces.', hy: 'Գուցե քեզ չեն գնահատում այնպես, ինչպես արժանի ես։' },
      { es: 'Tal vez no te valoren en ese equipo.', hy: 'Գուցե քեզ չգնահատեն այդ թիմում։' },
    ],
    exercises: [
      {
        id: 'g3-e1',
        promptEs: 'Si quieres expresar mayor duda o cautela: «Tal vez ellos no _______ (ver) tu potencial todavía».',
        promptHy: 'Եթե ուզում ես ավելի մեծ կասկած արտահայտել․ «Գուցե նրանք դեռ չեն տեսնում քո ներուժը»։',
        options: ['ven', 'vean', 'verán', 'vieron'],
        correctIndex: 1,
        explanationEs: 'El subjuntivo («vean») matiza la hipótesis con mayor duda o apertura.',
        explanationHy: 'Ստորադասական եղանակը («vean») ենթադրությանը հաղորդում է ավելի մեծ կասկածի երանգ։',
      },
      {
        id: 'g3-e2',
        promptEs: '«No te valoran ahí, tal vez». ¿Qué modo se usa cuando «tal vez» va al final?',
        promptHy: '«Այնտեղ քեզ չեն գնահատում, գուցե»։ Ո՞ր եղանակն է օգտագործվում, երբ «tal vez»-ը վերջում է։',
        options: ['Solo indicativo', 'Solo subjuntivo', 'Solo imperativo', 'Solo infinitivo'],
        correctIndex: 0,
        explanationEs: 'Cuando «tal vez» va detrás del verbo, siempre se mantiene el indicativo.',
        explanationHy: 'Երբ «tal vez»-ը գալիս է բայից հետո, միշտ պահպանվում է սահմանական եղանակը։',
      },
    ],
  },
  {
    id: 'no-sino',
    number: '04',
    title: 'No... sino... / No... sino que...',
    titleHy: 'Ոչ..., այլ...',
    level: 'B1–B2',
    summaryEs:
      'Sirve para corregir o reemplazar una idea negada por la verdadera explicación. Es un error clásico confundir «sino» con «pero».',
    summaryHy:
      'Ծառայում է ժխտված միտքը շտկելու և ճիշտ բացատրությամբ փոխարինելու համար։ Դասական սխալ է «sino»-ն շփոթել «pero»-ի հետ։',
    blocks: [
      {
        headingEs: 'Regla clave: «sino» frente a «sino que»',
        headingHy: 'Հիմնական կանոն՝ «sino» ընդդեմ «sino que»',
        bodyEs:
          'Usamos «sino» delante de sustantivos, adjetivos, infinitivos o complementos («No es falta de talento, sino de entorno»). Usamos «sino que» cuando la segunda parte contiene un VERBO CONJUGADO («El problema no eres tú, sino que estás en el lugar equivocado»).',
        bodyHy:
          '«Sino» օգտագործում ենք գոյականներից, ածականներից կամ անորոշ բայերից առաջ («Տաղանդի պակաս չէ, այլ միջավայրի»)։ «Sino que» օգտագործում ենք, երբ երկրորդ մասում կա ԽՈՆԱՐՀՎԱԾ ԲԱՅ («Խնդիրը դու չես, այլ այն, որ սխալ վայրում ես»)։',
      },
    ],
    examples: [
      {
        es: 'El problema no eres tú, sino que estás en el lugar equivocado.',
        hy: 'Խնդիրը դու չես, այլ այն, որ սխալ վայրում ես գտնվում։',
      },
      { es: 'No necesito dinero, sino tranquilidad.', hy: 'Ինձ փող պետք չէ, այլ հանգստություն։' },
      { es: 'No es falta de talento, sino de entorno.', hy: 'Դա տաղանդի պակաս չէ, այլ միջավայրի։' },
    ],
    exercises: [
      {
        id: 'g4-e1',
        promptEs: 'No quiero rendirme, _______ buscar un lugar donde me valoren.',
        promptHy: 'Չեմ ուզում հանձնվել, այլ ուզում եմ գտնել մի վայր, որտեղ ինձ գնահատում են։',
        options: ['pero', 'sino', 'sino que', 'porque'],
        correctIndex: 1,
        explanationEs: 'Delante de un infinitivo («buscar») usamos «sino», sin «que».',
        explanationHy: 'Անորոշ բայից («buscar») առաջ օգտագործում ենք «sino»՝ առանց «que»-ի։',
      },
      {
        id: 'g4-e2',
        promptEs: 'La botella no cambió de calidad, _______ cambió de lugar.',
        promptHy: 'Շիշը չփոխեց իր որակը, այլ փոխեց իր վայրը։',
        options: ['pero', 'sino', 'sino que', 'aunque'],
        correctIndex: 2,
        explanationEs: 'Como «cambió» es un verbo conjugado, necesitamos «sino que».',
        explanationHy: 'Քանի որ «cambió»-ն խոնարհված բայ է, անհրաժեշտ է «sino que»։',
      },
    ],
  },
  {
    id: 'empezar-a',
    number: '05',
    title: 'Empezar a + infinitivo',
    titleHy: 'Սկսել ինչ-որ բան անել',
    level: 'B1',
    summaryEs:
      'Indica el comienzo de un proceso o cambio de hábito. Nunca se omite la preposición «a» delante del infinitivo.',
    summaryHy:
      'Ցույց է տալիս գործընթացի կամ սովորության սկիզբը։ Անորոշ բայից առաջ «a» նախդիրը երբեք չի բացակայում։',
    blocks: [
      {
        headingEs: 'Con verbos pronominales',
        headingHy: 'Անդրադարձ բայերի հետ',
        bodyEs:
          'Cuando el infinitivo es pronominal («cuestionarse», «rodearse»), el pronombre puede ir delante de «empezar» («te empiezas a rodear») o pegado al infinitivo («empiezas a rodearte»). Ambas formas son 100 % correctas.',
        bodyHy:
          'Երբ անորոշ բայը անդրադարձ է («cuestionarse», «rodearse»), դերանունը կարող է դրվել «empezar»-ից առաջ («te empiezas a rodear») կամ կպչել անորոշ բային («empiezas a rodearte»)։ Երկու ձևն էլ լիովին ճիշտ են։',
      },
    ],
    examples: [
      { es: 'Te empiezas a cuestionar tu propio valor.', hy: 'Սկսում ես կասկածել քո սեփական արժեքի վրա։' },
      { es: 'Empiezo a confiar en mí mismo.', hy: 'Սկսում եմ վստահել ինքս ինձ։' },
      { es: 'Empezamos a entenderlo todo mejor.', hy: 'Սկսում ենք ամեն ինչ ավելի լավ հասկանալ։' },
    ],
    exercises: [
      {
        id: 'g5-e1',
        promptEs: 'Todo mejora cuando empiezas _______ rodearte de gente positiva.',
        promptHy: 'Ամեն ինչ լավանում է, երբ սկսում ես շրջապատվել դրական մարդկանցով։',
        options: ['de', 'a', 'en', 'por'],
        correctIndex: 1,
        explanationEs: '«Empezar» siempre rige la preposición «a» delante de otro verbo.',
        explanationHy: '«Empezar» բայը մեկ այլ բայից առաջ միշտ պահանջում է «a» նախդիրը։',
      },
    ],
  },
  {
    id: 'proxima-vez-subjuntivo',
    number: '06',
    title: 'La próxima vez que + subjuntivo',
    titleHy: 'Հաջորդ անգամ, երբ + ստորադասական եղանակ',
    level: 'B1–B2',
    summaryEs:
      'En español, las oraciones temporales que miran hacia el futuro (cuando, en cuanto, hasta que, la próxima vez que) exigen siempre subjuntivo.',
    summaryHy:
      'Իսպաներենում ապագային վերաբերող ժամանակի երկրորդական նախադասությունները (cuando, en cuanto, hasta que, la próxima vez que) միշտ պահանջում են ստորադասական եղանակ։',
    blocks: [
      {
        headingEs: '¿Por qué se usa subjuntivo aquí?',
        headingHy: 'Ինչո՞ւ է այստեղ գործածվում ստորադասական եղանակը',
        bodyEs:
          'Porque «la próxima vez» todavía NO ha ocurrido: no es un hecho pasado ni una rutina ya comprobada, sino una situación futura que aún no se ha experimentado. En español, lo no experimentado en cláusulas temporales va en presente de subjuntivo.',
        bodyHy:
          'Քանի որ «հաջորդ անգամը» դեռ ՏԵՂԻ ՉԻ ՈՒՆԵՑԵԼ․ դա ոչ անցյալ փաստ է, ոչ էլ արդեն փորձված սովորություն, այլ ապագա իրավիճակ։ Իսպաներենում ժամանակի նախադասություններում ապագա չկատարված գործողությունը դրվում է ներկա ստորադասականով։',
      },
    ],
    examples: [
      {
        es: 'La próxima vez que te sientas subestimado, pregúntate: ¿dónde estoy?',
        hy: 'Հաջորդ անգամ, երբ քեզ թերագնահատված զգաս, հարցրու՝ որտե՞ղ եմ ես։',
      },
      { es: 'La próxima vez que tengas dudas, recuerda tu valor.', hy: 'Հաջորդ անգամ, երբ կասկածներ ունենաս, հիշիր քո արժեքը։' },
      { es: 'La próxima vez que hables con él, sé claro.', hy: 'Հաջորդ անգամ, երբ նրա հետ խոսես, հստակ եղիր։' },
    ],
    exercises: [
      {
        id: 'g6-e1',
        promptEs: 'La próxima vez que te _______ (empezar) a cuestionar tu valor, piensa en la botella.',
        promptHy: 'Հաջորդ անգամ, երբ սկսես կասկածել քո արժեքի վրա, մտածիր շշի մասին։',
        options: ['empiezas', 'empieces', 'empezarás', 'empezabas'],
        correctIndex: 1,
        explanationEs: '«La próxima vez que» se refiere al futuro → presente de subjuntivo: «empieces».',
        explanationHy: '«La próxima vez que» վերաբերում է ապագային → ներկա ստորադասական՝ «empieces»։',
      },
      {
        id: 'g6-e2',
        promptEs: 'La próxima vez que _______ (ir, tú) al aeropuerto, fíjate en los precios.',
        promptHy: 'Հաջորդ անգամ, երբ գնաս օդանավակայան, ուշադրություն դարձրու գներին։',
        options: ['vas', 'irás', 'vayas', 'fuiste'],
        correctIndex: 2,
        explanationEs: 'Presente de subjuntivo de «ir» (tú): «vayas».',
        explanationHy: '«Ir» բայի ներկա ստորադասականը (tú)՝ «vayas»։',
      },
    ],
  },
  {
    id: 'pasar-de-a',
    number: '07',
    title: 'Pasar de... a...',
    titleHy: 'Անցնել ...-ից ...-ի',
    level: 'B1–B2',
    summaryEs:
      'Expresa con fuerza el contraste entre un punto de partida y un nuevo estado, precio o etapa.',
    summaryHy:
      'Վառ կերպով արտահայտում է հակադրությունը սկզբնակետի և նոր վիճակի, գնի կամ փուլի միջև։',
    blocks: [
      {
        headingEs: 'Dos construcciones habituales',
        headingHy: 'Երկու հաճախակի կառույց',
        bodyEs:
          'Puede conectar cantidades («pasar de 1,50 a 10 euros»), lugares o situaciones («pasar de un entorno negativo a uno positivo») o infinitivos («pasar de dudar a confiar»).',
        bodyHy:
          'Կարող է կապել թվեր («1,50-ից հասնել 10 եվրոյի»), իրավիճակներ («բացասական միջավայրից անցնել դրականի») կամ անորոշ բայեր («կասկածելուց անցնել վստահելուն»)։',
      },
    ],
    examples: [
      { es: 'Pasar de 1,50 a 10 euros.', hy: '1,50-ից հասնել 10 եվրոյի։' },
      { es: 'Pasó de estar triste a sentirse mucho mejor.', hy: 'Տխուր լինելուց անցավ շատ ավելի լավ զգալուն։' },
      { es: 'Pasar de un entorno negativo a uno positivo cambia tu vida.', hy: 'Բացասական միջավայրից դրականին անցնելը փոխում է քո կյանքը։' },
    ],
    exercises: [
      {
        id: 'g7-e1',
        promptEs: 'Una simple botella puede pasar _______ costar 1,50 _______ 10 euros.',
        promptHy: 'Մի պարզ շիշ կարող է 1,50 արժենալուց հասնել 10 եվրոյի։',
        options: ['desde / hasta', 'de / a', 'por / a', 'en / hacia'],
        correctIndex: 1,
        explanationEs: 'La estructura fija es «pasar de + origen + a + destino».',
        explanationHy: 'Կայուն կառույցն է՝ «pasar de + սկիզբ + a + արդյունք»։',
      },
    ],
  },
  {
    id: 'se-impersonal-pasiva',
    number: '08',
    title: 'Se impersonal / pasiva refleja',
    titleHy: 'Անդեմ «se» / Կրավորական «se»',
    level: 'B2–C1',
    summaryEs:
      'Ambas estructuras ocultan quién realiza la acción para centrar la atención en el hecho o en la persona afectada, pero funcionan de manera distinta con el verbo.',
    summaryHy:
      'Երկու կառույցն էլ չեն նշում գործողություն կատարողին՝ ուշադրությունը կենտրոնացնելով փաստի կամ տուժողի վրա, բայց բայի համաձայնեցմամբ տարբերվում են։',
    blocks: [
      {
        headingEs: 'Se impersonal (sin sujeto, verbo SIEMPRE en singular)',
        headingHy: 'Անդեմ «se» (առանց ենթակայի, բայը ՄԻՇՏ եզակի)',
        bodyEs:
          'Se usa con personas concretas precedidas de «a» o con pronombres de persona («me, te, le, nos, los...»). Ejemplo del vídeo: «donde no se te valora». Aunque habláramos de varias personas («no se nos valora», «se respeta a los alumnos»), el verbo queda SIEMPRE en 3.ª persona del singular.',
        bodyHy:
          'Գործածվում է մարդկանց հետ («a» նախդրով կամ անձնական դերանուններով՝ me, te, nos...)։ Տեսանյութի օրինակը՝ «donde no se te valora»։ Նույնիսկ հոգնակի դեպքում («no se nos valora») բայը ՄԻՇՏ մնում է 3-րդ դեմք եզակի։',
      },
      {
        headingEs: 'Pasiva refleja (con sujeto cosa, concuerda en singular o plural)',
        headingHy: 'Կրավորական «se» (առարկա ենթակայով, համաձայնեցվում է եզակի կամ հոգնակի)',
        bodyEs:
          'Se usa con cosas o conceptos abstractos que funcionan como sujeto. Si el sustantivo es singular, el verbo va en singular («Aquí se valora el esfuerzo»); si es plural, el verbo va en plural («Aquí se valoran los esfuerzos»).',
        bodyHy:
          'Գործածվում է առարկաների կամ վերացական հասկացությունների հետ, որոնք դառնում են ենթակա։ Եզակի գոյականի դեպքում բայը եզակի է («se valora el esfuerzo»), հոգնակիի դեպքում՝ հոգնակի («se valoran los esfuerzos»)։',
      },
    ],
    examples: [
      { es: 'Estás en un sitio donde no se te valora. (Se impersonal)', hy: 'Գտնվում ես մի վայրում, որտեղ քեզ չեն գնահատում։ (Անդեմ se)' },
      { es: 'Aquí se valora el esfuerzo. / Aquí se valoran los esfuerzos. (Pasiva refleja)', hy: 'Այստեղ գնահատվում է ջանքը / գնահատվում են ջանքերը։ (Կրավորական se)' },
      { es: 'En ese lugar no se aprecia tu trabajo.', hy: 'Այդ վայրում քո աշխատանքը չի գնահատվում։' },
    ],
    exercises: [
      {
        id: 'g8-e1',
        promptEs: 'En una buena empresa siempre se _______ las buenas ideas.',
        promptHy: 'Լավ ընկերությունում լավ գաղափարները միշտ գնահատվում են։',
        options: ['valora', 'valoran', 'valoren', 'valoró'],
        correctIndex: 1,
        explanationEs: 'Es pasiva refleja con sujeto plural («las buenas ideas»), por tanto el verbo va en plural: «se valoran».',
        explanationHy: 'Կրավորական «se» է՝ հոգնակի ենթակայով («las buenas ideas»), ուստի բայը հոգնակի է՝ «se valoran»։',
      },
      {
        id: 'g8-e2',
        promptEs: 'En este equipo se _______ respeta mucho a todos los compañeros.',
        promptHy: 'Այս թիմում շատ են հարգում բոլոր գործընկերներին։',
        options: ['(nada / 3.ª pers. sing. se respeta)', 'respetan', 'respeta a', 'les respetan'],
        correctIndex: 0,
        explanationEs: 'Con complemento de persona («a todos los compañeros») es «se impersonal»: verbo siempre en singular («se respeta»).',
        explanationHy: 'Անձ ցույց տվող խնդրի հետ («a todos los compañeros») անդեմ «se» է․ բայը միշտ եզակի է («se respeta»)։',
      },
    ],
  },
  {
    id: 'imperativo-afirmativo',
    number: '09',
    title: 'Imperativo afirmativo',
    titleHy: 'Հրամայական դրական եղանակ',
    level: 'B1–B2',
    summaryEs:
      'Sirve para dar consejos directos, animar y despertar reflexión en quien escucha. En el vídeo crea cercanía y fuerza emocional.',
    summaryHy:
      'Ծառայում է անմիջական խորհուրդներ տալու, քաջալերելու և ունկնդրին մտածելու մղելու համար։ Տեսանյութում ստեղծում է մտերմություն և հուզական ուժ։',
    blocks: [
      {
        headingEs: 'Pronombres pegados al final y tilde',
        headingHy: 'Վերջից կցվող դերանուններ և շեշտ',
        bodyEs:
          'En el imperativo afirmativo de «tú», la forma coincide con la 3.ª persona del presente (recuerda, pregunta, imagina). Los pronombres reflexivos (te, lo, la...) se escriben SIEMPRE pegados detrás del verbo, y muchas veces hace falta añadir tilde para mantener el acento original: pregúntate, imagínate, rodéate.',
        bodyHy:
          '«Tú»-ի դրական հրամայականը համընկնում է ներկա ժամանակի 3-րդ դեմքի հետ (recuerda, pregunta, imagina)։ Անդրադարձ դերանունները (te, lo, la...) ՄԻՇՏ կցվում են բայի վերջից, և հաճախ անհրաժեշտ է շեշտ դնել՝ սկզբնական շեշտը պահպանելու համար՝ pregúntate, imagínate, rodéate։',
      },
    ],
    examples: [
      { es: 'Recuerda tu propio valor.', hy: 'Հիշի՛ր քո սեփական արժեքը։' },
      { es: 'Pregúntate: ¿dónde estoy?', hy: 'Հարցրո՛ւ ինքդ քեզ՝ որտե՞ղ եմ ես։' },
      { es: 'Imagínate lo que pasa en un buen entorno.', hy: 'Պատկերացրո՛ւ՝ ինչ է տեղի ունենում լավ միջավայրում։' },
    ],
    exercises: [
      {
        id: 'g9-e1',
        promptEs: 'Elige la forma correcta del imperativo afirmativo (tú) de «preguntarse»:',
        promptHy: 'Ընտրիր «preguntarse» բայի դրական հրամայականի (tú) ճիշտ ձևը․',
        options: ['Te pregunta', 'Pregúntate', 'Preguntas te', 'No te preguntes'],
        correctIndex: 1,
        explanationEs: 'En imperativo afirmativo el pronombre va unido al final y lleva tilde por ser esdrújula: «Pregúntate».',
        explanationHy: 'Դրական հրամայականում դերանունը կցվում է վերջից և դրվում է շեշտ՝ «Pregúntate»։',
      },
    ],
  },
  {
    id: 'expresiones-coloquiales',
    number: '10',
    title: 'Expresiones coloquiales',
    titleHy: 'Խոսակցական արտահայտություններ',
    level: 'B1–C1',
    summaryEs:
      'El diálogo del vídeo suena muy natural porque usa interjecciones y léxico cotidiano propio del español hablado en España.',
    summaryHy:
      'Տեսանյութի երկխոսությունը շատ բնական է հնչում, քանի որ օգտագործում է Իսպանիայի խոսակցական իսպաներենին բնորոշ բացականչություններ և բառապաշար։',
    blocks: [
      {
        headingEs: 'Uf',
        headingHy: 'Ուֆ',
        bodyEs:
          'Interjección muy expresiva que muestra exageración, sorpresa, cansancio o sensación de que algo resulta caro o difícil («Uf, dos, tres euros»).',
        bodyHy:
          'Շատ արտահայտիչ բացականչություն, որը ցույց է տալիս զարմանք, հոգնածություն կամ այն զգացողությունը, որ ինչ-որ բան թանկ կամ դժվար է («Ուֆ, երկու-երեք եվրո»)։',
      },
      {
        headingEs: '¿Vale? / Vale',
        headingHy: 'Լա՞վ / Լավ',
        bodyEs:
          'Muletilla imprescindible en España. Con entonación de pregunta («¿Vale?») busca confirmación o mantiene la atención del interlocutor; como respuesta («Vale») significa «de acuerdo».',
        bodyHy:
          'Իսպանիայում անփոխարինելի խոսակցական բառ։ Հարցական հնչերանգով («¿Vale?») փնտրում է հաստատում կամ պահում է զրուցակցի ուշադրությունը, իսկ որպես պատասխան նշանակում է «համաձայն եմ»։',
      },
      {
        headingEs: '10 pavos',
        headingHy: '10 եվրո (խոսակցական)',
        bodyEs:
          'En el español coloquial de España, «pavo / pavos» equivale a «euro / euros». Solo se utiliza en contextos informales, nunca en documentos oficiales ni bancos.',
        bodyHy:
          'Իսպանիայի խոսակցական լեզվում «pavo / pavos» նշանակում է «եվրո»։ Օգտագործվում է միայն ոչ պաշտոնական զրույցներում, երբեք՝ պաշտոնական փաստաթղթերում։',
      },
    ],
    examples: [
      { es: 'Uf, este vuelo ha subido muchísimo de precio.', hy: 'Ուֆ, այս չվերթի գինը չափազանց բարձրացել է։' },
      { es: 'Quedamos mañana a las seis, ¿vale?', hy: 'Վաղը ժամը վեցին հանդիպում ենք, լա՞վ։' },
      { es: '¡Me cobraron diez pavos por una botellita pequeña!', hy: 'Մի փոքրիկ շշի համար ինձնից տասը եվրո վերցրին։' },
    ],
    exercises: [
      {
        id: 'g10-e1',
        promptEs: '¿En qué situación es apropiado usar la palabra «pavos» para hablar de dinero?',
        promptHy: 'Ո՞ր իրավիճակում է տեղին փողի մասին խոսելիս օգտագործել «pavos» բառը։',
        options: [
          'En una charla informal con amigos en España',
          'En un contrato bancario oficial',
          'En una carta formal al ministerio',
          'En una factura de empresa',
        ],
        correctIndex: 0,
        explanationEs: '«Pavos» pertenece al registro coloquial e informal de España.',
        explanationHy: '«Pavos» բառը պատկանում է Իսպանիայի ոչ պաշտոնական խոսակցական լեզվին։',
      },
    ],
  },
  {
    id: 'observaciones-texto',
    number: '11',
    title: 'Observaciones sobre el texto',
    titleHy: 'Դիտարկումներ տեքստի վերաբերյալ',
    level: 'B2–C1',
    summaryEs:
      'En los subtítulos hemos mantenido la transcripción original intacta. Aquí analizamos las posibles imprecisiones del reconocimiento automático de voz y ofrecemos las formas más naturales en español.',
    summaryHy:
      'Ենթագրերում մենք անփոփոխ պահպանել ենք բնօրինակ վերծանումը։ Այստեղ վերլուծում ենք խոսքի ավտոմատ ճանաչման հնարավոր անճշտությունները և առաջարկում իսպաներենի ամենաբնական տարբերակները։',
    blocks: [
      {
        headingEs: '1. «recuerdas de agua» (0:50)',
        headingHy: '1. «recuerdas de agua» (0:50)',
        bodyEs:
          'Probable imprecisión de transcripción automática. En español, «recordar» NO lleva preposición «de» (se recuerda algo), mientras que «acordarse» SÍ lleva «de». Las formas naturales y correctas en imperativo serían: «recuerda la botella de agua» o «acuérdate del agua».',
        bodyHy:
          'Ամենայն հավանականությամբ խոսքի ավտոմատ ճանաչման անճշտություն է։ Իսպաներենում «recordar» բայը «de» նախդիր ՉԻ պահանջում, մինչդեռ «acordarse» բայը ՊԱՀԱՆՋՈՒՄ է «de»։ Բնական և ճիշտ հրամայական տարբերակներն են՝ «recuerda la botella de agua» կամ «acuérdate del agua»։',
      },
      {
        headingEs: '2. «Pues te diría, bueno, 30.» (0:04)',
        headingHy: '2. «Pues te diría, bueno, 30.» (0:04)',
        bodyEs:
          'Por el contexto final del vídeo («de costar 1.30, 1.50 a 10 euros»), probablemente el hablante dijo «uno treinta» (1,30 €), y el reconocimiento de voz lo interpretó como «bueno, 30».',
        bodyHy:
          'Տեսանյութի վերջի համատեքստից («1.30, 1.50 a 10 euros») երևում է, որ խոսողը հավանաբար ասել է «uno treinta» (1,30 €), իսկ ավտոմատ ճանաչումը դա ընկալել է որպես «bueno, 30»։',
      },
      {
        headingEs: '3. «y aquí vienen todas estas preguntas» (0:31)',
        headingHy: '3. «y aquí vienen todas estas preguntas» (0:31)',
        bodyEs:
          'En español hablado, la pregunta idiomática para preguntar el propósito de algo es «¿y a qué vienen todas estas preguntas?» («¿por qué haces todas estas preguntas?»). Fonéticamente «a qué» suena muy parecido a «aquí».',
        bodyHy:
          'Խոսակցական իսպաներենում նպատակի մասին հարցնելու բնական արտահայտությունն է՝ «¿y a qué vienen todas estas preguntas?»։ Հնչյունաբանորեն «a qué»-ն շատ նման է հնչում «aquí»-ին։',
      },
      {
        headingEs: '4. «el mismo agua» (0:23)',
        headingHy: '4. «el mismo agua» (0:23)',
        bodyEs:
          '«Agua» es un sustantivo femenino que lleva el artículo «el» en singular solo cuando va pegado («el agua»). Si colocamos un adjetivo en medio, la norma académica recomienda el femenino: «la misma agua», aunque en el habla rápida es muy frecuente escuchar «el mismo agua».',
        bodyHy:
          '«Agua»-ն իգական սեռի գոյական է, որը եզակիում «el» հոդ է ստանում միայն անմիջապես կողքին («el agua»)։ Երբ մեջտեղում ածական է դրվում, գրական նորմը նախընտրում է «la misma agua», թեև արագ խոսքում հաճախ լսվում է «el mismo agua»։',
      },
    ],
    examples: [
      {
        es: 'Forma natural recomendada: «Recuerda la botella de agua y pregúntate: ¿dónde estoy?»',
        hy: 'Առաջարկվող բնական տարբերակ․ «Հիշի՛ր ջրի շիշը և հարցրո՛ւ ինքդ քեզ՝ որտե՞ղ եմ ես»։',
      },
      {
        es: 'Alternativa natural: «Acuérdate del agua y pregúntate: ¿dónde estoy?»',
        hy: 'Բնական այլընտրանք․ «Հիշի՛ր ջրի մասին և հարցրո՛ւ ինքդ քեզ՝ որտե՞ղ եմ ես»։',
      },
      {
        es: 'Forma idiomática: «¿Y a qué vienen todas estas preguntas?»',
        hy: 'Բնական խոսակցական ձև․ «Իսկ ինչո՞ւ են այս բոլոր հարցերը»։',
      },
    ],
    exercises: [
      {
        id: 'g11-e1',
        promptEs: '¿Cuál de estas dos opciones es gramaticalmente natural en español estándar?',
        promptHy: 'Այս տարբերակներից ո՞րն է քերականորեն բնական գրական իսպաներենում։',
        options: [
          'Recuerdas de agua',
          'Acuérdate del agua',
          'Acuérdate el agua',
          'Recuerda del agua',
        ],
        correctIndex: 1,
        explanationEs: '«Acordarse» siempre lleva «de» («acuérdate del agua»), mientras que «recordar» nunca lleva «de» («recuerda el agua»).',
        explanationHy: '«Acordarse» բայը միշտ պահանջում է «de» («acuérdate del agua»), իսկ «recordar»-ը՝ երբեք («recuerda el agua»)։',
      },
    ],
  },
];
