import type { FutureDream, LetterContent, PolaroidMemory } from './christmas';

export interface StopPreludeContent {
  historyTitle: string;
  historyBody: string;
  whyHereBody: string;
  signature?: string;
}

export const STOP_PRELUDES: Record<string, StopPreludeContent> = {
  'la-campana-sierpes': {
    historyTitle: 'Un poquito de historia',
    historyBody:
      'La calle Sierpes tiene sus orígenes en la Edad Media. Durante siglos, sus cafés, comercios y tertulias la convirtieron en uno de los principales lugares de encuentro de Sevilla. Además, aquí se encuentra La Campana, una confitería fundada en 1885.',
    whyHereBody:
      'Mi amor, quería empezar nuestra cita en un lugar lleno de historias para recordarte un poquito de la nuestra. A veces me pongo a ver nuestras fotos y me da muchísima nostalgia pensar en todos los momentos que hemos vivido. Daría lo que fuera por estar caminando aquí contigo, molestándote y tomándote mil fotos, jajaja. Pero bueno, hoy encontré otra manera de hacerlo. ❤️',
  },
  'chok-sagasta': {
    historyTitle: 'Un poquito de contexto',
    historyBody:
      'En medio de las calles históricas de Sevilla se encuentra Chök, un espacio dedicado al chocolate y a la repostería, inspirado en el placer de compartir y disfrutar algo dulce.',
    whyHereBody:
      'Obviamente no podía organizarte una cita sin comprarte algo rico, jajaja. Me hubiera encantado estar ahí para elegir contigo qué comer y terminar robándote la mitad de tu postre. Pero como esta vez no puedo, te he dejado una sorpresita. Espero que la disfrutes mucho, mi amor. Me encanta consentirte, incluso desde lejitos.',
  },
  'plaza-del-salvador': {
    historyTitle: 'Un poquito de historia',
    historyBody:
      'Durante la época de Al-Ándalus, esta plaza se encontraba junto a la antigua mezquita mayor y era un importante espacio comercial donde se encontraban los habitantes de Sevilla.',
    whyHereBody:
      'Me parece tan loco pensar que, entre tantas personas en el mundo y tantas posibilidades, la vida hizo que tú y yo nos conociéramos. Y ahora míranos, tú en España y yo en Ecuador, inventándonos maneras de pasar Navidad juntos. Qué suerte la mía de haberte encontrado, amorcito. Te volvería a elegir mil veces.',
  },
  'plaza-de-san-francisco': {
    historyTitle: 'Un poquito de historia',
    historyBody:
      'Desde el siglo XVI, esta plaza ha sido uno de los grandes centros de la vida pública de Sevilla, escenario de celebraciones y acontecimientos que han marcado la historia de la ciudad.',
    whyHereBody:
      'Quería que esta parada fuera completamente para ti. Sé cuánto trabajas, cuánto estudias y lo mucho que te esfuerzas por cumplir tus metas. A veces siento que no te digo lo suficiente lo orgullosa que estoy de ti. Admiro muchísimo tu dedicación y quiero que nunca olvides que tienes a alguien aquí, a miles de kilómetros, celebrando cada uno de tus logros, por más chiquitos que sean.',
  },
  'avenida-de-la-constitucion': {
    historyTitle: 'Un poquito de historia',
    historyBody:
      'La construcción de la Giralda comenzó en 1184 como un alminar almohade. Siglos después se añadió su campanario renacentista, convirtiéndola poco a poco en uno de los símbolos más importantes de Sevilla.',
    whyHereBody:
      'Me gustó la historia de la Giralda porque me hizo pensar en todo lo que estamos construyendo nosotros. Sé que ahora cada uno está trabajando por sus sueños y que no siempre es fácil estar lejos, pero me emociona muchísimo pensar en el día en que podamos disfrutar juntos de todo aquello por lo que hoy nos esforzamos. Tengo tantos planes contigo, mi amor. Y qué ilusión me hace pensar que todavía nos queda tantísimo por vivir.',
  },
  'puente-de-triana': {
    historyTitle: 'Un poquito de historia',
    historyBody:
      'El Puente de Triana, inaugurado en 1852, sustituyó al antiguo puente de barcas que durante siglos comunicó ambas orillas del Guadalquivir, creando una conexión permanente entre Sevilla y Triana.',
    whyHereBody:
      'De todas las paradas, esta es probablemente mi favorita. Cuando supe la historia de este puente, inmediatamente pensé en nosotros. Porque sí, tenemos literalmente un océano de por medio, pero aquí estamos, buscando siempre la manera de sentirnos cerquita. Hoy no pude estar físicamente contigo, pero espero que, durante este recorrido, hayas sentido que estuve caminando a tu lado. Feliz Navidad, mi amorcito. Te amo muchísimo y no sabes las ganas que tengo de abrazarte.',
  },
};

export const LETTER_SALVADOR: LetterContent = {
  salutation: 'Mi amor,',
  paragraphs: [
    '¡Feliz Navidad, mi vidaaaa! ❤️',
    'Si estás leyendo esto es porque ya empezaste nuestro pequeño recorrido y espero que estés bien abrigadito, que no tengas mucha hambre y que estés disfrutando de todas las lucecitas que tienes a tu alrededor.',
    'Llevo días pensando en qué regalarte esta Navidad, en qué podría hacer para que, a pesar de los kilómetros que nos separan, sientas que estoy un poquito más cerquita de ti. Y se me ocurrió que, ya que no puedo estar ahí para cogerte de la mano y caminar contigo por las calles de Sevilla, podía encontrar otra manera de acompañarte.',
    'Así que hoy tienes una cita conmigo, mi amor. Una cita un poquito diferente, pero hecha con absolutamente todo el amor que te tengo.',
    'Me encantaría poder estar ahí, molestándote para que nos tomemos mil fotos, diciéndote que tengo frío para que me abraces, buscando dónde comer algo rico y probablemente haciendo que caminemos mucho más de lo necesario porque quiero ver todas las decoraciones navideñas jajajaja.',
    'Pero esta vez me tocó quererte desde un poquito más lejos.',
    'Quiero que hoy te olvides por un ratito de las preocupaciones, de las responsabilidades, de todo lo que tienes pendiente y de todo lo que todavía quieres conseguir. Quiero que disfrutes de esta noche, que mires a tu alrededor y que seas consciente de lo bonito que es también el lugar de la vida en el que estás ahora.',
    'Ojalá pudiera verte la carita mientras lees esto.',
    'Cada detalle de este recorrido lo pensé imaginándote ahí, imaginando qué te gustaría, qué te haría sonreír y cómo podría hacerte sentir lo especial que eres para mí.',
    'Así que ponte los audífonos, disfruta de Sevilla y déjame acompañarte esta noche, aunque sea a través de una pantallita.',
    'Todavía nos quedan algunas sorpresitas, mi amor.',
    'Te amo muchísimo. ❤️',
  ],
  closing: '',
  signature: 'Tu María Ángel.',
};

export const GALLERY_INTRO_SIERPES =
  'Hay algo que me encanta de las fotos y es que, por un segundito, puedo volver a lugares en los que fui muy feliz contigo. Puedo acordarme de cómo me sentía, de cómo me abrazabas y de lo mucho que disfrutaba simplemente tenerte cerquita. Y aunque a veces quisiera poder regresar a esos días, me emociona muchísimo pensar en todas las fotos que todavía nos faltan por tomarnos.';

export const POLAROIDS_SIERPES: PolaroidMemory[] = [
  { id: 'foto-1', imageUrl: '/assets/photos/foto-1.jpg', caption: 'Si supiera todo lo que ibas a llegar a significar para mí, te habría abrazado un ratito más ese día.', dateLabel: '', rotation: -2 },
  { id: 'foto-2', imageUrl: '/assets/photos/foto-2.jpg', caption: 'Mi lugar favorito siempre va a ser un poquito más cerquita de ti.', dateLabel: '', rotation: 1.5 },
  { id: 'foto-3', imageUrl: '/assets/photos/foto-3.jpg', caption: 'Qué bonito conocer el mundo y qué suerte poder coincidir contigo en él.', dateLabel: '', rotation: -1 },
  { id: 'foto-4', imageUrl: '/assets/photos/foto-4.jpg', caption: 'Esta es una de esas fotos que me quedo viendo cuando te extraño y termino sonriendo solita.', dateLabel: '', rotation: 2.5 },
  {
    id: 'foto-5',
    imageUrl: '/assets/photos/foto-4.jpg',
    videoUrl: '/assets/videos/foto-5.mov',
    mediaType: 'video',
    caption: 'Ojalá nunca dejemos de ser así de bobitos juntos jajajaja.',
    dateLabel: '',
    rotation: -2.5,
  },
  { id: 'foto-6', imageUrl: '/assets/photos/foto-6.jpg', caption: 'Extraño hasta esos veinte minutos tratando de decidir qué vamos a comer.', dateLabel: '', rotation: 1 },
  { id: 'foto-7', imageUrl: '/assets/photos/foto-7.jpg', caption: 'Definitivamente, la distancia me debe muchísimos de estos.', dateLabel: '', rotation: -1.5 },
  { id: 'foto-8', imageUrl: '/assets/photos/foto-8.jpg', caption: 'De todos los planes que sueño contigo, uno de mis favoritos es poder tenerte en mis días normales.', dateLabel: '', rotation: 2 },
  { id: 'foto-9', imageUrl: '/assets/photos/foto-9.jpg', caption: 'Qué difícil despedirme de alguien con quien quiero compartir tantas cosas.', dateLabel: '', rotation: -1 },
  { id: 'foto-reservada', imageUrl: '/assets/photos/placeholder-reserved.svg', caption: 'Reservada para la próxima vez que te tenga entre mis brazos. ♡', dateLabel: 'Próximamente', rotation: 0, isReserved: true },
];


export const LETTER_SAN_FRANCISCO: LetterContent = {
  salutation: 'Mi amor,',
  paragraphs: [
    'Hay algo que quizás no te digo con la frecuencia con la que debería hacerlo y es lo muchísimo que te admiro.',
    'A veces me pongo a pensar en todo lo que estás haciendo, en lo que significa estar lejos de casa, empezar una vida en otro país, adaptarte, aprender, trabajar por tus sueños y seguir adelante incluso en esos días en los que seguramente quisieras tener a toda tu gente cerquita.',
    'Y quisiera que por un momentito pudieras verte desde mis ojos.',
    'Que pudieras entender lo orgullosa que me siento de ti, lo feliz que me hace verte avanzar y la ilusión que me da imaginar todo lo que todavía eres capaz de conseguir.',
    'Tú sabes cómo soy yo, mi amor. Sabes que siempre estoy pensando en qué más puedo hacer, qué puedo aprender, qué puedo crear, cómo puedo crecer y qué más puedo conseguir. Tengo mil ideas en la cabeza, mil proyectos, mil sueños y a veces hasta me cuesta quedarme quieta jajajaja.',
    'Y una de las cosas que más deseo para nosotros es que seamos ambiciosos. Muy ambiciosos.',
    'Que tengamos la valentía de soñar en grande, de proponernos cosas que hoy quizás nos parecen lejísimos y de trabajar por ellas. Que nunca nos dé miedo querer más de la vida y que tengamos la disciplina de convertir todos esos sueños en algo real.',
    'Quiero que nuestro amor nos ayude a crecer.',
    'Que amarnos sea una de las razones por las que queramos ser mejores personas, mejores profesionales, mejores compañeros de vida. Que podamos aprender muchísimo el uno del otro, cuestionarnos, enseñarnos cosas nuevas y también decirnos con amor cuando sabemos que el otro puede dar un poquito más.',
    'Quiero que puedas contarme hasta el sueño más loco que tengas y que sepas que vas a encontrar en mí a alguien que va a emocionarse contigo y que probablemente, cinco minutos después, ya esté investigando cómo podemos hacerlo realidad jajajaja.',
    'Quiero celebrar tus logros como si fueran míos, acompañarte en tus procesos y recordarte de lo que eres capaz cuando tú mismo lo dudes. Y también quiero que seas esa persona para mí.',
    'Me encantaría que algún día podamos sentarnos a conversar de todas esas cosas que soñábamos cuando éramos más chiquitos, mirarnos y decirnos «¿Te acuerdas cuando hablábamos de hacer todo esto? Mira hasta dónde hemos llegado».',
    'Quiero que construyamos una vida bonita, que tengamos estabilidad, que viajemos muchísimo, que podamos darle cosas lindas a nuestras familias, que tengamos libertad para decidir cómo queremos vivir y que podamos disfrutar de todo aquello por lo que tanto trabajamos.',
    'Pero también quiero que, en medio de tanta ambición, sepamos cuidarnos. Que aprendamos a descansar juntos, a disfrutar de lo que ya tenemos y a entender que también habrá temporadas en las que uno de los dos necesite un poquito más de apoyo.',
    'Que si algún día estás cansado, sepas que conmigo también puedes bajar la guardia. Que no tienes que tener todas las respuestas ni demostrarme absolutamente nada para merecer mi amor.',
    'Yo te amo hoy, en esta etapa de tu vida, con todo lo que eres, con tus aciertos, tus dudas, tus miedos y tus sueños todavía por cumplir.',
    'Y me siento muy afortunada de poder conocerte mientras te conviertes en el hombre que quieres llegar a ser.',
    'Estoy muy, muy orgullosa de ti, José Daniel. Espero que tú también lo estés.',
    'Te amo, mi vida. ❤️',
  ],
  closing: '',
  signature: 'Tu María Ángel.',
};

export const DREAMS_INTRO =
  'Dicen que en Navidad hay que pedir deseos y, como tú sabes que a mí me encanta imaginarme el futuro, hoy quiero compartir contigo cuatro de los míos. Tengo muchísimos más, pero tampoco quiero tenerte toda la noche caminando por Sevilla jajajaja.';

export const DREAMS_CONSTITUCION: FutureDream[] = [
  {
    id: 'dream-italia',
    category: '01. Próximo viaje',
    title: 'Perdernos por Italia 🇮🇹',
    note: 'Quiero que algún día armemos las maletas y nos vayamos a recorrer Italia juntos. Que caminemos por las callecitas de Roma, comamos pasta hasta que ya no podamos más, nos tomemos fotos en cada esquina y terminemos viendo un atardecer en algún pueblito precioso. Seguramente yo voy a tener un itinerario organizado hasta con los minutos jajajaja. Y quiero que ese sea apenas uno de los muchísimos lugares que nos falten por conocer juntos.',
  },
  {
    id: 'dream-domingo',
    category: '02. Un día normal',
    title: 'Un domingo cualquiera contigo 🥐',
    note: 'Tengo unas ganas inmensas de que llegue el día en el que estar contigo sea parte de mi rutina. Despertarnos sin apuro, preparar desayunito, ir al supermercado, discutir qué vamos a cocinar, salir a caminar, regresar a casa y terminar viendo una película que probablemente yo no termine porque me quedé dormida abrazada a ti. Qué ilusión me hace pensar que algún día todas esas cosas que hoy extraño tanto puedan convertirse en nuestra cotidianidad.',
  },
  {
    id: 'dream-futuro',
    category: '03. Metas juntos',
    title: 'Llegar muy lejos, juntos 🏡',
    note: 'Sueño con que los dos lleguemos lejísimos en nuestras carreras, que tengamos nuestros propios proyectos, que seamos independientes, que aprendamos a invertir, a construir nuestro patrimonio y a tomar decisiones inteligentes para nuestro futuro. Quiero que tengamos una casita preciosa, una mesa grande para recibir a las personas que queremos y una vida que hayamos construido con muchísimo esfuerzo entre los dos. Y que cuando consigamos una meta, nos sentemos emocionados a pensar cuál va a ser la siguiente. Quiero que hagamos un equipazo, mi amor.',
  },
  {
    id: 'dream-navidad',
    category: '04. Próxima Navidad',
    title: 'Que la próxima Navidad me toque abrazarte 🎄',
    note: 'Este quizás sea el deseo que más ilusión me hace ahorita. Quiero que la próxima Navidad podamos decorar un arbolito juntos, comprar adornos que seguramente tú vas a pensar que son innecesarios, preparar algo rico, ponernos pijamas navideñas y tomarnos muchísimas fotos. Quiero poder darte tu regalo personalmente, ver tu reacción y llenarte de besitos cuando den las doce. Y que el próximo recorrido de luces navideñas que hagamos sea cogidos de la mano.',
  },
];

export const LETTER_TRIANA: LetterContent = {
  salutation: 'Mi amor,',
  paragraphs: [
    'Llegaste al final de nuestra pequeña cita navideña.',
    'Antes de seguir leyendo, quiero que guardes el celular un ratito, mires las luces reflejadas en el río, respires profundo y disfrutes de dónde estás.',
    'Ahora imagínate que estoy ahí, al ladito tuyo, seguramente agarrada de tu brazo, con las manos heladas, diciéndote por décima vez lo bonito que se ve todo y pidiéndote que nos tomemos una fotito juntos.',
    'Qué ganas de que fuera así, mi vida.',
    'Te confieso que mientras hacía todo esto me daba muchísima ilusión imaginar cómo ibas a reaccionar, pero también me daba un poquito de nostalgia pensar en cuánto me gustaría estar viviendo esta noche contigo.',
    'Porque hay días en los que llevo muy bien la distancia y hay otros en los que simplemente quisiera tener la posibilidad de decirte «amor, ya voy para allá», llegar, abrazarte y quedarme contigo.',
    'Extraño las cosas más chiquitas. Extraño poder verte sin tener que calcular qué hora es en tu país, poder contarte algo mientras caminamos, molestarte en persona, darte un besito porque sí, quedarme viéndote sin que haya una pantalla de por medio.',
    'Y especialmente hoy, que es Navidad, me encantaría poder darte uno de esos abrazos larguísimos en los que por un ratito se me olvida todo lo demás.',
    'Mi amor, gracias por formar parte de mi vida.',
    'Gracias por conocer a esta niña que quiere hacer mil cosas al mismo tiempo, que piensa demasiado, que se emociona con sus ideas, que a veces es un poquito complicada, que tiene un carácter bastante especial jajajaja y que cuando ama, ama con todo lo que tiene.',
    'Hay tantas cosas que quiero vivir contigo, José.',
    'Quiero conocerte en todas las etapas de tu vida. Quiero conocer al José que está cumpliendo sus sueños, al que está descubriendo otros nuevos, al que algún día va a mirar hacia atrás y se va a sentir orgullosísimo de todo el camino que recorrió.',
    'Quiero que sigamos creciendo, que maduremos, que aprendamos a comunicarnos mejor, a escucharnos incluso cuando no estamos de acuerdo, a tenernos paciencia y a cuidar lo que estamos construyendo.',
    'Quiero que tengamos la confianza de hablar de todo, incluso de aquello que resulte incómodo. Que sepamos pedirnos perdón, corregir lo que tengamos que corregir y encontrar maneras cada vez más bonitas de querernos.',
    'Y quiero que, por muy ocupados que estemos, por muy grandes que sean nuestros sueños y por muy lejos que lleguemos, siempre tengamos tiempo para nosotros.',
    'Que nunca dejemos de conquistarnos.',
    'Que después de muchísimos años todavía me den ganas de inventarme estas cosas para hacerte feliz y que tú todavía te emociones al recibirlas.',
    'Me hace muchísima ilusión imaginar una vida en la que algún día podamos recordar esta etapa, las llamadas, los horarios, los aeropuertos, las despedidas y las Navidades a distancia, mientras estamos sentaditos en el sillón de nuestra casa, con nuestro arbolito prendido, pensando en lo muchísimo que valió la pena.',
    'Y si hay algo que le pido a Dios esta Navidad es que te cuide muchísimo, especialmente en todos esos lugares en los que yo no puedo acompañarte. Que te dé salud, sabiduría, oportunidades, que te rodee de personas bonitas y que te permita cumplir cada uno de los sueños que tienes en ese corazoncito.',
    'También le pido que nos guíe, que nos enseñe a amarnos bien y que nos permita coincidir muchísimos años más.',
    'Espero que esta noche hayas sentido aunque sea un poquito de todo el amor con el que preparé esto para ti.',
    'Quizás no pude cruzar el Atlántico para pasar la Navidad contigo, pero encontré la manera de caminar un ratito a tu lado por Sevilla.',
    'Y eso me hace muy feliz.',
    'Feliz Navidad, mi José Daniel.',
    'Te amo con todo mi corazón y te extraño muchísimo más de lo que te imaginas.',
  ],
  closing: 'Con todo mi amor,',
  signature: 'tu María Ángel. ❤️',
};

export const FINAL_SURPRISE = {
  teaser:
    '¿De verdad pensaste que te iba a hacer caminar por toda Sevilla y que ese era tu único regalo? Jajajaja.',
  buttonLabel: 'Tengo una cosita más para ti ♡',
  envelopeNote: 'Un último regalito para ti…',
  ticketMessage: [
    'Mi amor, quería regalarte una experiencia que pudieras disfrutar incluso estando lejos de casa.',
    'Una noche para ti, para que escuches música que te gusta, conozcas un lugar bonito y disfrutes de una experiencia diferente.',
    'Y cuando estés ahí, rodeado de todas esas velitas, quiero que te acuerdes un ratito de mí y te imagines que estoy sentadita en la sillita de al lado, molestándote y cantándote las canciones al oído jajajaja.',
    'Algún día vamos a ir juntos, te lo prometo.',
    'Mientras tanto, esta noche corre por mi cuenta, mi amor.',
    'Feliz Navidad, precioso. ❤️',
  ],
  closingFooter: 'De Loja a Sevilla, con todo el amor que cabe entre dos continentes.',
};
