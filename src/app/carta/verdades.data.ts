export interface Parrafo {
  html: string;
  clase?: string;
}

export interface Verdad {
  numero: number;
  capitulo: string;
  titulo: string;
  parrafos: Parrafo[];
  final?: boolean;
}

export const VERDADES: Verdad[] = [
  {
    numero: 1,
    capitulo: 'Capítulo I • El Origen',
    titulo: '“Existen luces que brillan iluminando nuestra vista, pero tu luz interior ilumina todo lo que te rodea”',
    parrafos: [
      {
        html: `Teresa, en este mundo existen muchas luces que simplemente brillan frente a nuestros ojos, pero hay una clase de luz muy distinta: la que nace de tu interior y tiene el poder de iluminar todo cuanto se encuentra alrededor de ti. Tu sonrisa es mucho más contagiosa de lo que cualquiera podría imaginar. Si tuviera que empezar desde el principio de nuestra historia, tal vez no recuerde la fecha exacta, pero sí recuerdo perfectamente aquella reunión común en el sótano. De todo lo que pasaba allí, en lo único en lo que realmente me fijé fue en tu primera sonrisa.`,
      },
      {
        html: `Fue justo en ese instante en que estabas botando la basura; vi cómo tu sonrisa iluminaba el lugar y sentí que era tan genuina y contagiosa que <span class="ink-highlight">no lograba sacarla de mi mente</span>. Esa fue la primera razón por la que jamás pude olvidarte: aquella sonrisa inicial dejó una huella imborrable en mi memoria. Después vinieron otros momentos en los que te observaba en silencio, como cuando te enseñaban a limpiar los baños y tú, lejos de quejarte, seguías sonriendo y haciendo tu buen trabajo de siempre. Poco a poco fui descubriendo cómo lo dabas todo por dejar cada tarea impecable, como debe ser, demostrando una determinación admirable.`,
      },
      {
        html: `Por otro lado, por una de esas grandes casualidades de la vida, Víctor se fue y justo ese día me tocó quedarme. Así fueron transcurriendo los días en el primer piso junto a Rosita, donde parecía que ningún problema podía afectarme, hasta que llegó el día en que me tocó conocerte de verdad en el <span class="ink-highlight">Ducto 6</span>. Sé que no fue del todo agradable aquella bienvenida al piso 7, pero sirvió para crecer y mejorar en este rubro de la limpieza. No me cabe la menor duda de que ese fue el día en que, al compartir nuestras historias personales, nuestra relación dejó de ser la de simples conocidos para abrirse paso hacia una amistad sincera. Ese día despertó en mí algo que no esperaba dentro de mi corazón, un sentimiento que aún no podía confesar en aquel primer capítulo.`,
      },
    ],
  },
  {
    numero: 2,
    capitulo: 'Capítulo II • La Distancia y tus Ojos',
    titulo: '“Teresa, ilumina mi camino; confío ciegamente en ti”',
    parrafos: [
      {
        html: `Teresa, ilumina mi camino, porque en ti aprendí a confiar ciegamente. Llegó aquel día en que nos separaron por el cambio de pisos y, aunque parecía que nada había cambiado demasiado porque aún nos cruzábamos a la hora del almuerzo o al finalizar la jornada, la verdad es que vernos mucho menos hizo que sintiera profundamente tu ausencia. Pensaba en ti todos los días, y cada vez me afectaba más no tenerte cerca, especialmente por tus ojos.`,
      },
      {
        html: `Tienes unos ojos inmensos, tan expresivos que incluso cuando pones tu mirada seria o disgustada resaltan todavía más. Confieso que, aunque suene extraño, <span class="ink-highlight">me encantaba verte molesta porque abrías aún más esos ojos</span>, y era imposible no admirar semejante oro en tu mirada; no lograba comprender cómo tus ojos podían cautivarme con tanta fuerza.`,
      },
      {
        html: `Sé que en el trabajo no todo sale siempre como uno espera y que a diario surgen problemas de todo tipo. Gracias a eso pude conocer esa faceta tuya de fastidio, pero también descubrí una virtud hermosa en ti: al día siguiente ya se te había pasado el enojo, seguías adelante con lo tuyo como si nada hubiera ocurrido. Ese método tuyo de no perseguir el problema y continuar con la frente en alto es un detalle que siempre admiré. Me habría encantado decírtelo en voz alta en aquel momento, pero aún no era el tiempo indicado, aunque mi corazón y mi mente ya me enviaban señales imposibles de ignorar.`,
      },
    ],
  },
  {
    numero: 3,
    capitulo: 'Capítulo III • Tu Mirada y mi Corazón',
    titulo: '“Tu mirada es tan penetrante que llega hasta el alma, y allí fue donde más me enamoré”',
    parrafos: [
      {
        html: `Teresa, el día te pertenece. Recuerdo con muchísimo cariño aquella etapa en la que empezamos a tener mayor conexión, tanto por WhatsApp como entre risas compartidas durante la jornada. Sin darme cuenta, terminé convirtiéndome en el “banco” de las compañeras, pero <span class="ink-highlight">la cliente preferencial siempre fuiste tú</span>, la que más retiros hacía y a la que jamás le podía decir que no.`,
      },
      {
        html: `Sin embargo, no todo era risas y felicidad. Cuando te enojas, lanzas una mirada tan fría con esos ojos tan grandes que nadie te tiene tanto respeto —y un poquito de miedo— como yo. Peor aún: por primera vez en todo este año lograste hacerme llorar; cuando te pones seria, das incluso más miedo que la propia supervisora.`,
      },
      {
        html: `Pero, paradójicamente, tu mirada es tan profunda y penetrante que toca hasta el fondo del alma, y fue precisamente allí, frente a la intensidad de esos ojos tan brillosos, donde más me enamoré de ti. Desde entonces mi corazón vive tambaleando, sostenido por un propósito que para mí realmente vale la pena.`,
      },
    ],
  },
  {
    numero: 4,
    capitulo: 'Capítulo IV • La Excusa Perfecta',
    titulo: '“No me quedé por la gratificación; me quedé solo por admirar tu luz hasta el último día”',
    parrafos: [
      {
        html: `Teresa, a estas alturas ya sabes cuál fue mi verdadero propósito para quedarme, ¿verdad? Aquel día en el Ducto 6, cuando me propusiste quedarme por la gratificación, quiero confesarte con el corazón en la mano que a mí jamás me interesó la “grati”. Yo solo había entrado a trabajar hasta el 15 de noviembre con el único objetivo de cumplir con los pagos de mis estudios universitarios.`,
      },
      {
        html: `Si decidí quedarme más tiempo, no fue por dinero ni por ningún beneficio laboral: <span class="ink-highlight">la gratificación fue simplemente la excusa perfecta</span> para ocultar la única verdad. Y la verdad es que quería quedarme únicamente por ti, para poder coincidir contigo hasta el último día y seguir admirando el brillo de tus ojos y esa luz tan tuya que resulta completamente innegable.`,
      },
    ],
  },
  {
    numero: 5,
    capitulo: 'Capítulo V • El Valor de tu Corazón',
    titulo: '“No me enamoré de tu apariencia ni de tu edad, sino de la gran madre y mujer que llevas dentro”',
    parrafos: [
      {
        html: `Teresa, ¿qué pecado cometí al sentirme así? Siendo totalmente sincero contigo, al comienzo pensé que simplemente habíamos construido una bonita amistad, pero sin darme cuenta llegué a un punto en el que me enamoré profundamente. Y quiero que sepas que no fue por tu edad ni por tu belleza externa, sino por la nobleza que llevas en el corazón y que demuestras cada día como ser humano.`,
      },
      {
        html: `Eres una gran madre y una mujer extraordinaria. Dudo mucho que este sea el final definitivo de nuestras historias, pero aquel día en que te di ese abrazo solo quería ayudarte y sostenerte un poco, porque a mí también me dolió sentir tu tristeza y tu impotencia. Fue de lo último que pude presenciar de cerca, y lo único que deseaba era proteger esa hermosa sonrisa tuya a través de <span class="ink-highlight">un último abrazo sincero</span>. Eres verdaderamente grandiosa, Tere.`,
      },
    ],
  },
  {
    numero: 6,
    capitulo: 'Capítulo VI • Los Pequeños Detalles',
    titulo: '“Te observaba en cada pequeño detalle, porque verte aliviaba el peso de mi rutina”',
    parrafos: [
      {
        html: `Teresa, la felicidad no es eterna y sé bien que los días malos siempre existirán. Cometo errores igual que tú, porque tampoco soy perfecto, pero si hay algo que sé hacer es ponerme en el lugar de la otra persona. Quiero que sepas que todos los días te observaba en silencio, tanto en tus días buenos como en tus días grises, fijándome hasta en los detalles más pequeños: tus medias rosadas o negras, la colita con la que recogías tu cabello, tu pantalón rasgado…`,
      },
      {
        html: `Aunque parezcan cosas sencillas, <span class="ink-highlight">esos pequeños detalles eran mi mayor aliento</span> para distraerme y olvidar por un instante todo el estrés que nos rodeaba en el trabajo. Verte me quitaba un peso enorme de encima antes de volver a la realidad de la jornada. Y respecto a lo que duele: si alguna vez sientes un rechazo profundo hacia alguien que te falló, no te obligues a perdonar si no te nace, aunque se trate de un amigo; si ni siquiera Dios perdonó la traición de Lucifer, yo jamás te juzgaré. En esta vida siempre debe prevalecer lo justo. Justicia.`,
      },
    ],
  },
  {
    numero: 7,
    capitulo: 'Capítulo VII • Mi Heroína en Silencio',
    titulo: '“En mis días más pesados, bastaban unos segundos mirándote para devolverme la calma”',
    parrafos: [
      {
        html: `Teresa, no eres la única que a veces carga con mal humor. Yo también tengo mis momentos difíciles, pero siempre prefiero guardar todo ese peso dentro de mí para no afectar a quienes me rodean. Han sido días sumamente agotadores por la universidad y las responsabilidades, pero cada vez que te veía, <span class="ink-highlight">tú te convertías en mi heroína</span>: bastaban apenas unos pocos segundos mirándote para sacarme de ese trance de cansancio y darme fuerzas para seguir pensando en ti.`,
      },
      {
        html: `Si en estas últimas semanas —como el día de la foto de la canasta— me viste agotado o con cara de haber dormido poco, fue porque me quedaba despierto hasta muy tarde. Nunca te conté el verdadero motivo: pasaba las madrugadas programando esta página web para ti y preparando con dedicación tu regalo de despedida, mientras al mismo tiempo rendía mis exámenes finales. Acepté cada desvelo y cada dificultad con responsabilidad, porque todo trabajo bien hecho debe terminarse con el corazón. Y cada hora sin dormir valió la pena, porque todo fue por ti, ¿sabes?`,
      },
    ],
  },
  {
    numero: 8,
    capitulo: 'Capítulo VIII • La Confesión',
    titulo: '“Tenías frente a ti a un ingeniero de sistemas completamente interesado en ti”',
    parrafos: [
      {
        html: `Techita, siempre estuve de tu lado, apoyándote en silencio hasta el final. A veces veía cómo bromeabas o coqueteabas con los muchachos de construcción y con otros ingenieros, sin tener la más mínima idea de que, todo este tiempo, <span class="ink-highlight">tenías justo frente a tus ojos a un ingeniero de sistemas</span> perdidamente interesado en ti, admirando cada paso que dabas.`,
      },
      {
        html: `Ahora ya lo sabes, ¿verdad?`,
        clase: 'font-serif italic text-xl text-burgundy text-center pt-2',
      },
    ],
  },
  {
    numero: 9,
    capitulo: 'Capítulo IX • La Despedida',
    titulo: '“No habrá otra mujer como tú; tan solo eres Ella ante mis ojos”',
    final: true,
    parrafos: [
      {
        html: `Teresa, se acerca el momento de despedirnos y de dejar de verte cada día. Eres la única mujer que conozco en toda mi vida con ese nombre: <em>Teresa</em>. Repetirlo en mi mente se ha vuelto como un suspiro que me da aliento para seguir adelante con mis metas. Jamás olvidaré cada detalle vivido contigo; sé que a partir de tu último día será la última vez que trabajemos juntos, pero te agradezco infinitamente el haberte cruzado en mi vida y haber compartido tantos momentos que atesoraré por siempre, porque sé que no habrá otra mujer como tú.`,
      },
      {
        html: `Me habría encantado haberte conocido mucho antes, pero solo le pregunto a Dios: <em>¿por qué pusiste en mi camino a esta mujer tan inolvidable?</em> Tal vez la respuesta esté escrita en <span class="ink-highlight">Juan 13:7</span>: <em>“Lo que yo hago, tú no lo comprendes ahora; mas lo entenderás después”</em>.`,
      },
      {
        html: `“Para el mundo podrás ser una mujer más, pero ante mis ojos… tan solo eres Ella.”`,
        clase: 'text-center font-serif italic text-xl sm:text-2xl text-burgundy pt-4 pb-2',
      },
    ],
  },
];