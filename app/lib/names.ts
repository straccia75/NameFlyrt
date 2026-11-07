export type NameReading = {
  name: string;
  origin: string;
  script: string;
  meaning: string;
  archetype: string;
  key: string;
};

type Entry = Omit<NameReading, 'name'>;

/** Archivo de muestra para la demo (etimologías generales; arquetipos y llaves son texto de marca). */
export const NAMES: Record<string, Entry> = {
  maria: { origin: 'Hebreo', script: 'מִרְיָם', meaning: 'La amada, la deseada', archetype: 'La Musa Serena', key: 'No la impresiones: hazla sentir vista. Pregúntale qué la hace olvidar la hora.' },
  sofia: { origin: 'Griego', script: 'Σοφία', meaning: 'Sabiduría', archetype: 'La Sabia', key: 'La mente es su puerta. Llega con una pregunta que no tenga respuesta fácil.' },
  lucia: { origin: 'Latín', script: 'Lux · Lucia', meaning: 'La que nace con la luz', archetype: 'La Luminosa', key: 'Invítala de día: un mercado, un mirador, el primer café. Ella brilla en la luz.' },
  valentina: { origin: 'Latín', script: 'Valens', meaning: 'Valiente, llena de fuerza', archetype: 'La Guerrera', key: 'Rétala. Una apuesta pequeña vale más que cien cumplidos.' },
  isabel: { origin: 'Hebreo', script: 'אֱלִישֶׁבַע', meaning: 'Promesa de Dios', archetype: 'La Fiel', key: 'Cumple lo que dices, aunque sea mínimo. La constancia es su idioma del amor.' },
  elena: { origin: 'Griego', script: 'Ἑλένη', meaning: 'Antorcha, la resplandeciente', archetype: 'La Llama', key: 'Pasión con propósito: háblale de lo que te quita el sueño.' },
  camila: { origin: 'Latín', script: 'Camilla', meaning: 'La que asiste en el templo', archetype: 'La Guardiana', key: 'Cuida los detalles: recuerda lo que te contó la semana pasada.' },
  daniela: { origin: 'Hebreo', script: 'דָּנִיֵּאל', meaning: 'Dios es mi juez', archetype: 'La Justa', key: 'Honestidad sin filtro. Ella detecta un guion a kilómetros.' },
  daniel: { origin: 'Hebreo', script: 'דָּנִיֵּאל', meaning: 'Dios es mi juez', archetype: 'El Justo', key: 'Ve al grano. Valora la verdad más que el misterio.' },
  ana: { origin: 'Hebreo', script: 'חַנָּה', meaning: 'Gracia, favor', archetype: 'La Gracia', key: 'Sencillez elegante: un paseo, una canción compartida, nada forzado.' },
  sara: { origin: 'Hebreo', script: 'שָׂרָה', meaning: 'Princesa, señora', archetype: 'La Soberana', key: 'Trátala como igual, nunca como premio. La reverencia la aburre.' },
  laura: { origin: 'Latín', script: 'Laurus', meaning: 'Laurel, la victoriosa', archetype: 'La Vencedora', key: 'Celebra sus logros antes que su apariencia.' },
  martina: { origin: 'Latín', script: 'Martius', meaning: 'Consagrada a Marte', archetype: 'La Indomable', key: 'Aventura real: algo que ninguno de los dos haya hecho antes.' },
  paula: { origin: 'Latín', script: 'Paulus', meaning: 'Pequeña, humilde', archetype: 'La Discreta', key: 'Menos ruido, más profundidad. Las conversaciones largas la conquistan.' },
  gabriel: { origin: 'Hebreo', script: 'גַּבְרִיאֵל', meaning: 'Fuerza de Dios', archetype: 'El Mensajero', key: 'Escríbele bien. Las palabras son su terreno sagrado.' },
  mateo: { origin: 'Hebreo', script: 'מַתִּתְיָהוּ', meaning: 'Regalo de Dios', archetype: 'El Generoso', key: 'Déjalo darte algo: tiempo, un plan, una sorpresa. Recibir también seduce.' },
  miguel: { origin: 'Hebreo', script: 'מִיכָאֵל', meaning: '¿Quién como Dios?', archetype: 'El Protector', key: 'Muéstrale tu mundo y deja que quiera defenderlo.' },
  juan: { origin: 'Hebreo', script: 'יוֹחָנָן', meaning: 'Dios es misericordioso', archetype: 'El Compasivo', key: 'Vulnerabilidad a tiempo: una confesión pequeña abre su puerta.' },
  david: { origin: 'Hebreo', script: 'דָּוִד', meaning: 'El amado', archetype: 'El Poeta', key: 'Música. Pregúntale qué canción lo describe y escúchala de verdad.' },
  alejandro: { origin: 'Griego', script: 'Ἀλέξανδρος', meaning: 'Protector de los hombres', archetype: 'El Conquistador', key: 'No te dejes conquistar rápido. El reto lo enciende.' },
  andres: { origin: 'Griego', script: 'Ἀνδρέας', meaning: 'Varonil, valiente', archetype: 'El Valiente', key: 'Propón tú el plan. Admira a quien toma la iniciativa.' },
  sebastian: { origin: 'Griego', script: 'Σεβαστός', meaning: 'Venerable, digno de respeto', archetype: 'El Noble', key: 'Elegancia y palabra. Llega puntual y cumple lo prometido.' },
  lucas: { origin: 'Griego', script: 'Λουκᾶς', meaning: 'El que viene de Lucania, tierra de luz', archetype: 'El Viajero', key: 'Háblale de lugares. Un mapa compartido es su primera cita ideal.' },
  carlos: { origin: 'Germánico', script: 'Karl', meaning: 'Hombre libre', archetype: 'El Libre', key: 'Nada de presión ni de etiquetas. La libertad es lo que lo ata.' },
  pablo: { origin: 'Latín', script: 'Paulus', meaning: 'Pequeño, humilde', archetype: 'El Sencillo', key: 'Autenticidad total. Ríete de ti y lo tendrás.' },
  carmen: { origin: 'Hebreo', script: 'כַּרְמֶל', meaning: 'Jardín, viñedo de Dios', archetype: 'El Jardín', key: 'Paciencia y cuidado: lo que siembres con ella florece despacio, pero florece.' },
  rosa: { origin: 'Latín', script: 'Rosa', meaning: 'Rosa, la flor', archetype: 'La Flor', key: 'Romanticismo clásico sin miedo: una nota escrita a mano vale oro.' },
  victoria: { origin: 'Latín', script: 'Victoria', meaning: 'Victoria, la que vence', archetype: 'La Triunfadora', key: 'Admira su ambición en voz alta. Quiere un aliado, no un espectador.' },
  gabriela: { origin: 'Hebreo', script: 'גַּבְרִיאֵל', meaning: 'Fuerza de Dios', archetype: 'La Mensajera', key: 'Escríbele bien. Un mensaje pensado la conquista más que diez rápidos.' },
  natalia: { origin: 'Latín', script: 'Natalis', meaning: 'Nacida en Navidad', archetype: 'La Renovadora', key: 'Propón algo nuevo para los dos: un plan que se convierta en tradición.' },
  andrea: { origin: 'Griego', script: 'Ἀνδρέας', meaning: 'Valiente, llena de coraje', archetype: 'La Valiente', key: 'Toma la iniciativa con naturalidad. La duda eterna la aburre.' },
  adriana: { origin: 'Latín', script: 'Hadriana', meaning: 'La que viene del mar Adriático', archetype: 'La Marea', key: 'Planes cerca del agua y conversaciones sin prisa.' },
  mariana: { origin: 'Latín', script: 'María + Ana', meaning: 'Amada y llena de gracia', archetype: 'La Gracia Serena', key: 'Gestos pequeños y constantes: un buenos días a tiempo dice mucho.' },
  alejandra: { origin: 'Griego', script: 'Ἀλεξάνδρα', meaning: 'Protectora de los suyos', archetype: 'La Protectora', key: 'Gánate a su gente: lo que importa a los suyos le importa a ella.' },
  fernanda: { origin: 'Germánico', script: 'Fardi + nanth', meaning: 'Audaz en el viaje', archetype: 'La Exploradora', key: 'Invítala a perderse contigo en una ciudad que ninguno conozca.' },
  carolina: { origin: 'Germánico', script: 'Karl', meaning: 'Mujer libre', archetype: 'La Libre', key: 'Espacio y confianza. Lo que no intentas atar, se queda.' },
  catalina: { origin: 'Griego', script: 'Αἰκατερίνη', meaning: 'Pura, asociada a katharós', archetype: 'La Pura', key: 'Transparencia total. Ella valora a quien no tiene doble fondo.' },
  beatriz: { origin: 'Latín', script: 'Beatrix', meaning: 'La que hace felices a otros', archetype: 'La Alegría', key: 'Hazla reír primero; el resto viene solo.' },
  clara: { origin: 'Latín', script: 'Clarus', meaning: 'Clara, ilustre, luminosa', archetype: 'La Transparente', key: 'Di lo que sientes sin rodeos. Los juegos la alejan.' },
  julia: { origin: 'Latín', script: 'Iulia', meaning: 'De la estirpe Julia, la juvenil', archetype: 'La Eterna Joven', key: 'Espontaneidad y juego. Un plan improvisado gana a uno perfecto.' },
  emma: { origin: 'Germánico', script: 'Ermen', meaning: 'Universal, completa', archetype: 'La Completa', key: 'No intentes llenar sus vacíos: compártele tu mundo.' },
  olivia: { origin: 'Latín', script: 'Oliva', meaning: 'Olivo, símbolo de paz', archetype: 'La Pacífica', key: 'Calma y buena compañía. Un lugar tranquilo es su mejor cita.' },
  irene: { origin: 'Griego', script: 'Εἰρήνη', meaning: 'Paz', archetype: 'La Serenidad', key: 'Escucha más de lo que hablas. Su confianza nace en el silencio cómodo.' },
  patricia: { origin: 'Latín', script: 'Patricius', meaning: 'Noble, de linaje patricio', archetype: 'La Noble', key: 'Modales y palabra: cumple lo que dices, siempre.' },
  veronica: { origin: 'Latín', script: 'Vera icon', meaning: 'Verdadera imagen', archetype: 'La Auténtica', key: 'Muéstrate como eres. Detecta las máscaras al instante.' },
  alba: { origin: 'Latín', script: 'Alba', meaning: 'Amanecer, la blanca', archetype: 'El Amanecer', key: 'Una cita temprana: ver salir el sol juntos es su idioma.' },
  abril: { origin: 'Latín', script: 'Aprilis', meaning: 'La que se abre, primavera', archetype: 'La Primavera', key: 'Planes al aire libre y energía nueva.' },
  renata: { origin: 'Latín', script: 'Renata', meaning: 'Renacida', archetype: 'La Renacida', key: 'Respeta su historia y apuesta por su versión de hoy.' },
  eva: { origin: 'Hebreo', script: 'חַוָּה', meaning: 'Vida, la que da vida', archetype: 'La Vital', key: 'Energía y movimiento: bailar, caminar, hacer.' },
  raquel: { origin: 'Hebreo', script: 'רָחֵל', meaning: 'Oveja, símbolo de ternura', archetype: 'La Tierna', key: 'Ternura sin cursilería. Un detalle suave la desarma.' },
  rebeca: { origin: 'Hebreo', script: 'רִבְקָה', meaning: 'Lazo, la que une', archetype: 'La Que Une', key: 'Integra tu mundo con el suyo: amigos, familia, planes en común.' },
  noemi: { origin: 'Hebreo', script: 'נָעֳמִי', meaning: 'Mi dulzura, mi delicia', archetype: 'La Dulce', key: 'Cuida el tono: las palabras amables la conquistan.' },
  miriam: { origin: 'Hebreo', script: 'מִרְיָם', meaning: 'La amada, la deseada', archetype: 'La Profetisa', key: 'Escucha sus intuiciones; suele tener razón.' },
  ester: { origin: 'Persa', script: 'אֶסְתֵּר', meaning: 'Estrella', archetype: 'La Estrella', key: 'Una noche despejada, lejos de la ciudad, mirando el cielo.' },
  diana: { origin: 'Latín', script: 'Diana', meaning: 'Divina, luminosa', archetype: 'La Cazadora', key: 'No la persigas: deja que ella elija acercarse.' },
  silvia: { origin: 'Latín', script: 'Silva', meaning: 'La del bosque', archetype: 'La Silvestre', key: 'Naturaleza y sencillez. Un sendero vale más que un restaurante caro.' },
  paloma: { origin: 'Latín', script: 'Palumba', meaning: 'Paloma', archetype: 'La Mensajera de Paz', key: 'Suavidad y constancia. La calma la hace quedarse.' },
  mercedes: { origin: 'Latín', script: 'Merces', meaning: 'Merced, gracia concedida', archetype: 'La Generosa', key: 'Agradece lo que hace por ti, en voz alta.' },
  ines: { origin: 'Griego', script: 'ἁγνή', meaning: 'Pura, casta', archetype: 'La Íntegra', key: 'Coherencia entre lo que dices y lo que haces.' },
  agustina: { origin: 'Latín', script: 'Augusta', meaning: 'Venerable, majestuosa', archetype: 'La Majestuosa', key: 'Elegancia en los detalles: la puntualidad también seduce.' },
  florencia: { origin: 'Latín', script: 'Florens', meaning: 'La que florece', archetype: 'La Floreciente', key: 'Apoya sus proyectos; crecer juntos es su fantasía.' },
  luna: { origin: 'Latín', script: 'Luna', meaning: 'Luna', archetype: 'La Nocturna', key: 'Las mejores conversaciones con ella empiezan después de medianoche.' },
  zoe: { origin: 'Griego', script: 'Ζωή', meaning: 'Vida', archetype: 'La Chispa', key: 'Ritmo y risa. Aburrirla es el único error imperdonable.' },
  gloria: { origin: 'Latín', script: 'Gloria', meaning: 'Gloria, fama', archetype: 'La Radiante', key: 'Celebra sus momentos como si fueran tuyos.' },
  alicia: { origin: 'Germánico', script: 'Adalheidis', meaning: 'De noble linaje', archetype: 'La Noble Curiosa', key: 'Llévala a un lugar raro y maravilloso. Ama lo inesperado.' },
  regina: { origin: 'Latín', script: 'Regina', meaning: 'Reina', archetype: 'La Reina', key: 'Trátala como igual. La reverencia excesiva le resta interés.' },
  valeria: { origin: 'Latín', script: 'Valerius', meaning: 'Sana y fuerte', archetype: 'La Fuerte', key: 'Apoyo sin rescate: confía en que ella puede sola.' },
  ximena: { origin: 'Hispánico', script: 'Xemena', meaning: 'De origen incierto, asociado a escuchar', archetype: 'La Atenta', key: 'Recuerda lo que te dijo. Ser escuchada es su debilidad.' },
  antonia: { origin: 'Latín', script: 'Antonia', meaning: 'De la estirpe Antonia', archetype: 'La Firme', key: 'Planes claros y decisiones firmes.' },
  jose: { origin: 'Hebreo', script: 'יוֹסֵף', meaning: 'Dios añadirá', archetype: 'El Que Suma', key: 'Muéstrale que contigo su vida suma, no resta.' },
  jesus: { origin: 'Hebreo', script: 'יֵשׁוּעַ', meaning: 'Dios salva', archetype: 'El Sanador', key: 'Deja que te cuide un poco. Cuidar es su forma de amar.' },
  antonio: { origin: 'Latín', script: 'Antonius', meaning: 'De la estirpe Antonia', archetype: 'El Firme', key: 'Sé clara con lo que quieres. Valora la franqueza.' },
  francisco: { origin: 'Latín', script: 'Franciscus', meaning: 'El franco, el libre', archetype: 'El Franco', key: 'Conversaciones honestas, sin filtros ni juegos.' },
  manuel: { origin: 'Hebreo', script: 'עִמָּנוּאֵל', meaning: 'Dios con nosotros', archetype: 'El Compañero', key: 'Presencia constante: estar vale más que impresionar.' },
  javier: { origin: 'Vasco', script: 'Etxeberri', meaning: 'Casa nueva', archetype: 'El Constructor', key: 'Háblale de futuro y de proyectos en común.' },
  luis: { origin: 'Germánico', script: 'Hlodowig', meaning: 'Guerrero ilustre', archetype: 'El Ilustre', key: 'Reconoce sus logros; le gusta saberse admirado.' },
  fernando: { origin: 'Germánico', script: 'Fardi + nanth', meaning: 'Audaz en el viaje', archetype: 'El Viajero Audaz', key: 'Propón una escapada improvisada de fin de semana.' },
  jorge: { origin: 'Griego', script: 'Γεώργιος', meaning: 'El que trabaja la tierra', archetype: 'El Arraigado', key: 'Planes sencillos y reales: cocinar juntos, un mercado.' },
  rafael: { origin: 'Hebreo', script: 'רְפָאֵל', meaning: 'Dios sana', archetype: 'El Sanador', key: 'Ábrete con algo verdadero. Le atrae la vulnerabilidad.' },
  pedro: { origin: 'Griego', script: 'Πέτρος', meaning: 'Piedra', archetype: 'La Roca', key: 'Constancia: él confía en lo que se repite y se cumple.' },
  santiago: { origin: 'Hebreo', script: 'יַעֲקֹב', meaning: 'Sant Iago, de Jacob: el que sigue los pasos', archetype: 'El Peregrino', key: 'Camina con él, literalmente: los paseos largos lo abren.' },
  diego: { origin: 'Latín', script: 'Didacus', meaning: 'El instruido (origen discutido)', archetype: 'El Maestro', key: 'Pregúntale por lo que domina y escucha de verdad.' },
  nicolas: { origin: 'Griego', script: 'Νικόλαος', meaning: 'Victoria del pueblo', archetype: 'El Líder', key: 'Rodéate de su gente: brilla en grupo.' },
  martin: { origin: 'Latín', script: 'Martinus', meaning: 'Consagrado a Marte', archetype: 'El Guerrero', key: 'Un reto deportivo o una competencia amistosa.' },
  adrian: { origin: 'Latín', script: 'Hadrianus', meaning: 'El que viene del Adriático', archetype: 'El Navegante', key: 'Un plan junto al mar o un viaje en el horizonte.' },
  hugo: { origin: 'Germánico', script: 'Hug', meaning: 'Mente, inteligencia', archetype: 'El Pensador', key: 'Debate con él. Una buena discusión lo enamora.' },
  leonardo: { origin: 'Germánico', script: 'Leon + hard', meaning: 'Fuerte como un león', archetype: 'El Creador', key: 'Ve con él a un museo o taller. Ama crear.' },
  tomas: { origin: 'Arameo', script: 'תְּאוֹמָא', meaning: 'Gemelo', archetype: 'El Gemelo', key: 'Busca coincidencias: quiere sentir que encontró a su par.' },
  samuel: { origin: 'Hebreo', script: 'שְׁמוּאֵל', meaning: 'Escuchado por Dios', archetype: 'El Que Escucha', key: 'Cuéntale algo íntimo. Sabe guardar secretos.' },
  emilio: { origin: 'Latín', script: 'Aemilius', meaning: 'El que se esfuerza, rival', archetype: 'El Perseverante', key: 'Valora su esfuerzo más que sus resultados.' },
  ricardo: { origin: 'Germánico', script: 'Rīc + hard', meaning: 'Rey poderoso', archetype: 'El Rey', key: 'Deja que él organice el plan… y sorpréndelo al final.' },
  eduardo: { origin: 'Germánico', script: 'Ēad + weard', meaning: 'Guardián de la riqueza', archetype: 'El Guardián', key: 'Seguridad y lealtad: muéstrale que eres de fiar.' },
  roberto: { origin: 'Germánico', script: 'Hrōd + beraht', meaning: 'Brillante por su fama', archetype: 'El Brillante', key: 'Ríete de sus historias. Le gusta tener público.' },
  alberto: { origin: 'Germánico', script: 'Adal + beraht', meaning: 'Noble y brillante', archetype: 'El Noble', key: 'Conversación inteligente y buen vino.' },
  victor: { origin: 'Latín', script: 'Victor', meaning: 'Vencedor', archetype: 'El Vencedor', key: 'Un pequeño reto con apuesta incluida.' },
  marcos: { origin: 'Latín', script: 'Marcus', meaning: 'Consagrado a Marte', archetype: 'El Combativo', key: 'Directa y sin rodeos: respeta la seguridad.' },
  felipe: { origin: 'Griego', script: 'Φίλιππος', meaning: 'Amigo de los caballos', archetype: 'El Libre', key: 'Aire libre y velocidad: una ruta en bici o un viaje en carretera.' },
  ignacio: { origin: 'Latín', script: 'Ignatius', meaning: 'Ardiente, asociado a ignis', archetype: 'El Fuego', key: 'Intensidad: conversaciones profundas a altas horas.' },
  joaquin: { origin: 'Hebreo', script: 'יְהוֹיָקִים', meaning: 'Dios establecerá', archetype: 'El Estable', key: 'Constancia y rutina compartida. La estabilidad lo enamora.' },
  benjamin: { origin: 'Hebreo', script: 'בִּנְיָמִין', meaning: 'Hijo de la mano derecha', archetype: 'El Predilecto', key: 'Hazlo sentir elegido, no una opción más.' },
  raul: { origin: 'Germánico', script: 'Rād + wulf', meaning: 'Consejo del lobo', archetype: 'El Lobo Sabio', key: 'Pídele consejo. Le encanta ser escuchado.' },
  angel: { origin: 'Griego', script: 'ἄγγελος', meaning: 'Mensajero', archetype: 'El Mensajero', key: 'Mensajes inesperados en el momento justo.' },
  cristian: { origin: 'Griego', script: 'Χριστιανός', meaning: 'Seguidor de Cristo, el ungido', archetype: 'El Devoto', key: 'Comparte tus valores. Busca profundidad, no apariencias.' },
  elias: { origin: 'Hebreo', script: 'אֵלִיָּהוּ', meaning: 'Mi Dios es Yahvé', archetype: 'El Profeta', key: 'Habla de sueños y de destino. Cree en las señales.' },
  isaac: { origin: 'Hebreo', script: 'יִצְחָק', meaning: 'Él reirá', archetype: 'El Risueño', key: 'Humor ante todo. Si ríe contigo, ya ganaste.' },
  leo: { origin: 'Latín', script: 'Leo', meaning: 'León', archetype: 'El León', key: 'Admira su valentía y déjale espacio para brillar.' },
  bruno: { origin: 'Germánico', script: 'Brun', meaning: 'Moreno, el de la coraza', archetype: 'El Protector Silencioso', key: 'Paciencia: tarda en abrirse, pero es para siempre.' },
  maximiliano: { origin: 'Latín', script: 'Maximus', meaning: 'El más grande', archetype: 'El Grande', key: 'Sueña en grande con él. Las ideas pequeñas lo aburren.' },
  valentin: { origin: 'Latín', script: 'Valens', meaning: 'Valiente, lleno de fuerza', archetype: 'El Valiente', key: 'Atrévete primero: admira a quien da el paso.' },
  ivan: { origin: 'Eslavo', script: 'Иван', meaning: 'Forma eslava de Juan: Dios es misericordioso', archetype: 'El Compasivo', key: 'Sinceridad y calidez. Un gesto amable lo desarma.' },
  emiliano: { origin: 'Latín', script: 'Aemilianus', meaning: 'De la estirpe de Emilio, el que se esfuerza', archetype: 'El Perseverante', key: 'Apoya sus metas; quiere a alguien que empuje con él.' },
  isabella: { origin: 'Hebreo', script: 'אֱלִישֶׁבַע', meaning: 'Promesa de Dios', archetype: 'La Fiel', key: 'Cumple lo pequeño. Para ella, la constancia es romance.' },
  antonella: { origin: 'Latín', script: 'Antonia', meaning: 'De la estirpe Antonia', archetype: 'La Firme', key: 'Decisión: propón día, hora y lugar. Las vaguedades la apagan.' },
  guadalupe: { origin: 'Árabe', script: 'وادي', meaning: 'Río escondido (origen discutido)', archetype: 'La Corriente Oculta', key: 'Paciencia: lo más hondo de ella sale a su ritmo.' },
  fatima: { origin: 'Árabe', script: 'فاطمة', meaning: 'La que desteta, la que cuida', archetype: 'La Cuidadora', key: 'Cuida de ella por una vez. Suele ser ella quien cuida a todos.' },
  leticia: { origin: 'Latín', script: 'Laetitia', meaning: 'Alegría', archetype: 'La Alegre', key: 'Planes ligeros y risa fácil. Nada de dramas al principio.' },
  lorena: { origin: 'Francés', script: 'Lorraine', meaning: 'De la tierra de Lotario', archetype: 'La Señora de su Tierra', key: 'Interésate por sus raíces y su lugar de origen.' },
  marta: { origin: 'Arameo', script: 'מָרְתָא', meaning: 'Señora de la casa', archetype: 'La Anfitriona', key: 'Acepta su invitación a cenar y ofrécete a cocinar la próxima.' },
  cecilia: { origin: 'Latín', script: 'Caecilia', meaning: 'De la estirpe Cecilia', archetype: 'La Musical', key: 'Música en vivo. Comparte con ella una canción que te marcó.' },
  monica: { origin: 'Griego', script: 'Μονική', meaning: 'La solitaria (origen discutido)', archetype: 'La Independiente', key: 'Respeta su espacio; quiere compañía, no dependencia.' },
  cristina: { origin: 'Griego', script: 'Χριστιανή', meaning: 'Seguidora de Cristo, la ungida', archetype: 'La Devota', key: 'Comparte tus valores, no solo tus planes.' },
  sandra: { origin: 'Griego', script: 'Ἀλεξάνδρα', meaning: 'Protectora de los suyos', archetype: 'La Guardiana', key: 'Gánate su confianza poco a poco; luego es incondicional.' },
  elisa: { origin: 'Hebreo', script: 'אֱלִישֶׁבַע', meaning: 'Promesa de Dios', archetype: 'La Promesa', key: 'Promete poco y cumple todo.' },
  lidia: { origin: 'Griego', script: 'Λυδία', meaning: 'La que viene de Lidia', archetype: 'La Viajera', key: 'Comida de otro país y una charla sobre lugares soñados.' },
  helena: { origin: 'Griego', script: 'Ἑλένη', meaning: 'Antorcha, la resplandeciente', archetype: 'La Llama', key: 'Háblale de lo que te apasiona; la pasión la contagia.' },
  emilia: { origin: 'Latín', script: 'Aemilia', meaning: 'La que se esfuerza', archetype: 'La Perseverante', key: 'Admira su disciplina en voz alta.' },
  amanda: { origin: 'Latín', script: 'Amanda', meaning: 'Digna de ser amada', archetype: 'La Amada', key: 'Dilo claro y pronto: le encanta saber dónde está.' },
  amelia: { origin: 'Germánico', script: 'Amal', meaning: 'Trabajadora, esforzada', archetype: 'La Hacedora', key: 'Construyan algo juntos, aunque sea un mueble.' },
  aurora: { origin: 'Latín', script: 'Aurora', meaning: 'Amanecer dorado', archetype: 'El Amanecer', key: 'Un desayuno largo vale más que una cena cara.' },
  celeste: { origin: 'Latín', script: 'Caelestis', meaning: 'Celestial, del cielo', archetype: 'La Celestial', key: 'Una azotea, una noche clara y tiempo de sobra.' },
  marina: { origin: 'Latín', script: 'Marinus', meaning: 'La del mar', archetype: 'La Marina', key: 'Una tarde de playa sin reloj.' },
  miranda: { origin: 'Latín', script: 'Miranda', meaning: 'Digna de admiración', archetype: 'La Admirable', key: 'Fíjate en lo que nadie elogia de ella y menciónalo.' },
  ariadna: { origin: 'Griego', script: 'Ἀριάδνη', meaning: 'Muy pura, santísima', archetype: 'La Guía del Laberinto', key: 'Déjala guiar el plan: sabe salir de cualquier laberinto.' },
  penelope: { origin: 'Griego', script: 'Πηνελόπη', meaning: 'La que teje (origen discutido)', archetype: 'La Paciente', key: 'Constancia en el tiempo. No le gustan las prisas.' },
  dafne: { origin: 'Griego', script: 'Δάφνη', meaning: 'Laurel', archetype: 'La Inalcanzable', key: 'No la persigas: provoca que ella quiera acercarse.' },
  selena: { origin: 'Griego', script: 'Σελήνη', meaning: 'Luna', archetype: 'La Lunar', key: 'Conversaciones nocturnas y mensajes a deshoras.' },
  iris: { origin: 'Griego', script: 'Ἶρις', meaning: 'Arcoíris, mensajera de los dioses', archetype: 'La Mensajera', key: 'Colores, arte, algo visual: un mural, una exposición.' },
  maya: { origin: 'Sánscrito', script: 'माया', meaning: 'Ilusión, magia', archetype: 'La Ilusionista', key: 'Sorprende con algo que parezca imposible.' },
  jazmin: { origin: 'Persa', script: 'یاسمین', meaning: 'Flor de jazmín', archetype: 'La Fragante', key: 'Un detalle con aroma: flores, un perfume, una vela.' },
  leila: { origin: 'Árabe', script: 'ليلى', meaning: 'Noche', archetype: 'La Noche', key: 'Las citas con ella empiezan tarde y terminan con el amanecer.' },
  ruth: { origin: 'Hebreo', script: 'רוּת', meaning: 'Amiga, compañera', archetype: 'La Leal', key: 'Sé su amigo primero. La amistad es su puerta.' },
  judith: { origin: 'Hebreo', script: 'יְהוּדִית', meaning: 'Mujer de Judea, la alabada', archetype: 'La Audaz', key: 'Admira su valentía; no intentes protegerla de más.' },
  debora: { origin: 'Hebreo', script: 'דְּבוֹרָה', meaning: 'Abeja', archetype: 'La Laboriosa', key: 'Ayúdala con algo concreto que tenga entre manos.' },
  tamara: { origin: 'Hebreo', script: 'תָּמָר', meaning: 'Palmera', archetype: 'La Erguida', key: 'Respeta su independencia. Se dobla, pero no se quiebra.' },
  dalia: { origin: 'Hebreo', script: 'דַּלְיָה', meaning: 'Rama', archetype: 'La Rama', key: 'Crece a su lado, no por encima.' },
  abigail: { origin: 'Hebreo', script: 'אֲבִיגַיִל', meaning: 'Alegría del padre', archetype: 'La Alegría', key: 'Hazla reír desde el primer mensaje.' },
  naomi: { origin: 'Hebreo', script: 'נָעֳמִי', meaning: 'Mi dulzura, mi delicia', archetype: 'La Dulce', key: 'Palabras amables y tono suave.' },
  susana: { origin: 'Hebreo', script: 'שׁוֹשַׁנָּה', meaning: 'Lirio, azucena', archetype: 'El Lirio', key: 'Delicadeza en los detalles. Una flor sin motivo.' },
  magdalena: { origin: 'Arameo', script: 'מַגְדָּלָא', meaning: 'La de Magdala, la torre', archetype: 'La Torre', key: 'Paciencia: tiene muros altos, pero vale la pena subir.' },
  micaela: { origin: 'Hebreo', script: 'מִיכָאֵל', meaning: '¿Quién como Dios?', archetype: 'La Protectora', key: 'Muéstrale lo que defiendes; le atraen las convicciones.' },
  rocio: { origin: 'Latín', script: 'Ros', meaning: 'Rocío de la mañana', archetype: 'La Fresca', key: 'Planes temprano y al aire libre.' },
  pilar: { origin: 'Latín', script: 'Pila', meaning: 'Pilar, columna', archetype: 'El Pilar', key: 'Apóyala tú también; suele sostener a todos.' },
  esperanza: { origin: 'Latín', script: 'Sperantia', meaning: 'Esperanza', archetype: 'La Esperanzada', key: 'Habla de futuro con ilusión.' },
  angela: { origin: 'Griego', script: 'ἄγγελος', meaning: 'Mensajera', archetype: 'La Mensajera', key: 'Un mensaje inesperado en el momento justo.' },
  barbara: { origin: 'Griego', script: 'βάρβαρος', meaning: 'La extranjera', archetype: 'La Forastera', key: 'Lugares desconocidos: llévala a donde nunca ha ido.' },
  teresa: { origin: 'Griego', script: 'Θηρασία', meaning: 'Cazadora (origen discutido)', archetype: 'La Cazadora', key: 'Deja que ella elija. Le gusta decidir el siguiente paso.' },
  francisca: { origin: 'Latín', script: 'Francisca', meaning: 'La franca, la libre', archetype: 'La Franca', key: 'Honestidad directa. Las indirectas la cansan.' },
  josefina: { origin: 'Hebreo', script: 'יוֹסֵף', meaning: 'Dios añadirá', archetype: 'La Que Suma', key: 'Muéstrale que contigo su vida suma.' },
  juana: { origin: 'Hebreo', script: 'יוֹחָנָן', meaning: 'Dios es misericordioso', archetype: 'La Compasiva', key: 'Abre un poco tu corazón; ella lo cuidará.' },
  jimena: { origin: 'Hispánico', script: 'Xemena', meaning: 'De origen incierto, asociado a escuchar', archetype: 'La Atenta', key: 'Recuerda lo que te dijo la última vez.' },
  nerea: { origin: 'Griego', script: 'Νηρηΐς', meaning: 'Ninfa del mar', archetype: 'La Ninfa', key: 'Agua, sol y conversación sin prisa.' },
  vanesa: { origin: 'Inglés literario', script: 'Vanessa', meaning: 'Nombre creado por Jonathan Swift', archetype: 'La Inventada', key: 'Escríbele algo original; ama lo que nadie más tiene.' },
  gisela: { origin: 'Germánico', script: 'Gisal', meaning: 'Prenda, promesa noble', archetype: 'La Promesa', key: 'Cumple tu palabra desde la primera cita.' },
  carla: { origin: 'Germánico', script: 'Karl', meaning: 'Mujer libre', archetype: 'La Libre', key: 'Cero presión. La libertad es lo que la acerca.' },
  paola: { origin: 'Latín', script: 'Paula', meaning: 'Pequeña, humilde', archetype: 'La Discreta', key: 'Conversación profunda en un lugar tranquilo.' },
  blanca: { origin: 'Germánico', script: 'Blank', meaning: 'Blanca, brillante', archetype: 'La Brillante', key: 'Claridad: di lo que sientes sin rodeos.' },
  estrella: { origin: 'Latín', script: 'Stella', meaning: 'Estrella', archetype: 'La Estrella', key: 'Una noche mirando el cielo lejos de la ciudad.' },
  violeta: { origin: 'Latín', script: 'Viola', meaning: 'Flor violeta', archetype: 'La Delicada', key: 'Sutileza. Los gestos pequeños valen más que los grandes.' },
  margarita: { origin: 'Griego', script: 'μαργαρίτης', meaning: 'Perla', archetype: 'La Perla', key: 'Valora lo que guarda dentro; no todos lo ven.' },
  ofelia: { origin: 'Griego', script: 'ὠφέλεια', meaning: 'Ayuda, auxilio', archetype: 'La Auxiliadora', key: 'Pídele ayuda con algo; le gusta sentirse útil.' },
  melisa: { origin: 'Griego', script: 'μέλισσα', meaning: 'Abeja', archetype: 'La Dulce Laboriosa', key: 'Un postre compartido y una charla sobre sus proyectos.' },
  matias: { origin: 'Hebreo', script: 'מַתִּתְיָהוּ', meaning: 'Regalo de Dios', archetype: 'El Regalo', key: 'Déjate sorprender. Disfruta dar más que recibir.' },
  thiago: { origin: 'Hebreo', script: 'יַעֲקֹב', meaning: 'Variante de Santiago: el que sigue los pasos', archetype: 'El Peregrino', key: 'Un paseo largo sin destino fijo.' },
  emmanuel: { origin: 'Hebreo', script: 'עִמָּנוּאֵל', meaning: 'Dios con nosotros', archetype: 'El Compañero', key: 'Presencia: estar ahí vale más que impresionar.' },
  dylan: { origin: 'Galés', script: 'Dylan', meaning: 'Hijo del mar', archetype: 'El Marino', key: 'Una escapada a la costa.' },
  liam: { origin: 'Irlandés', script: 'Uilliam', meaning: 'Protector decidido', archetype: 'El Protector', key: 'Muéstrale lo que te importa; querrá cuidarlo.' },
  guillermo: { origin: 'Germánico', script: 'Wilhelm', meaning: 'Protector decidido', archetype: 'El Decidido', key: 'Sé clara con lo que quieres; admira la seguridad.' },
  noe: { origin: 'Hebreo', script: 'נֹחַ', meaning: 'Descanso, consuelo', archetype: 'El Refugio', key: 'Calma: sé su lugar tranquilo.' },
  aaron: { origin: 'Hebreo', script: 'אַהֲרֹן', meaning: 'Montaña alta (origen discutido)', archetype: 'La Montaña', key: 'Una caminata con vista al final.' },
  abraham: { origin: 'Hebreo', script: 'אַבְרָהָם', meaning: 'Padre de multitudes', archetype: 'El Patriarca', key: 'Pregúntale por su familia y sus planes de futuro.' },
  jacob: { origin: 'Hebreo', script: 'יַעֲקֹב', meaning: 'El que sigue los pasos', archetype: 'El Perseverante', key: 'Admira su insistencia; no se rinde fácil.' },
  jonathan: { origin: 'Hebreo', script: 'יְהוֹנָתָן', meaning: 'Dios ha dado', archetype: 'El Amigo Fiel', key: 'Amistad primero: es leal hasta el final.' },
  josue: { origin: 'Hebreo', script: 'יְהוֹשֻׁעַ', meaning: 'Dios salva', archetype: 'El Líder', key: 'Déjalo proponer el plan y súmate con entusiasmo.' },
  ezequiel: { origin: 'Hebreo', script: 'יְחֶזְקֵאל', meaning: 'Dios fortalece', archetype: 'El Fuerte', key: 'Apóyalo en sus días difíciles; no lo olvidará.' },
  ismael: { origin: 'Hebreo', script: 'יִשְׁמָעֵאל', meaning: 'Dios escucha', archetype: 'El Escuchado', key: 'Escúchalo de verdad, sin mirar el móvil.' },
  simon: { origin: 'Hebreo', script: 'שִׁמְעוֹן', meaning: 'El que escucha', archetype: 'El Oyente', key: 'Cuéntale tus historias; es el mejor público.' },
  natan: { origin: 'Hebreo', script: 'נָתָן', meaning: 'Él dio', archetype: 'El Generoso', key: 'Agradece sus detalles; los nota todos.' },
  saul: { origin: 'Hebreo', script: 'שָׁאוּל', meaning: 'El pedido, el deseado', archetype: 'El Deseado', key: 'Hazle saber que lo elegiste.' },
  ruben: { origin: 'Hebreo', script: 'רְאוּבֵן', meaning: 'He aquí un hijo', archetype: 'El Primogénito', key: 'Valora su responsabilidad y aligérale la carga.' },
  moises: { origin: 'Hebreo', script: 'מֹשֶׁה', meaning: 'Sacado de las aguas', archetype: 'El Guía', key: 'Pídele que te muestre su lugar favorito.' },
  salvador: { origin: 'Latín', script: 'Salvator', meaning: 'El que salva', archetype: 'El Salvador', key: 'Déjalo ayudarte, pero también ayúdalo tú.' },
  agustin: { origin: 'Latín', script: 'Augustinus', meaning: 'Venerable, majestuoso', archetype: 'El Majestuoso', key: 'Elegancia: un buen lugar y buena conversación.' },
  alonso: { origin: 'Germánico', script: 'Adalfuns', meaning: 'Noble y dispuesto', archetype: 'El Noble Dispuesto', key: 'Proponle una aventura; casi siempre dice que sí.' },
  alfonso: { origin: 'Germánico', script: 'Adalfuns', meaning: 'Noble y dispuesto', archetype: 'El Caballero', key: 'Cortesía mutua; aprecia los buenos modales.' },
  gonzalo: { origin: 'Germánico', script: 'Gundisalvus', meaning: 'Dispuesto a la lucha', archetype: 'El Luchador', key: 'Una competencia amistosa: bolos, cartas, lo que sea.' },
  rodrigo: { origin: 'Germánico', script: 'Hrodric', meaning: 'Rico en gloria', archetype: 'El Glorioso', key: 'Pregúntale por sus logros y escucha con interés.' },
  alvaro: { origin: 'Germánico', script: 'Alwar', meaning: 'Guardián de todos (origen discutido)', archetype: 'El Guardián', key: 'Muéstrale confianza; se toma en serio cuidar.' },
  enrique: { origin: 'Germánico', script: 'Heimirich', meaning: 'Señor de la casa', archetype: 'El Señor del Hogar', key: 'Una cena en casa vale más que un restaurante.' },
  federico: { origin: 'Germánico', script: 'Fridurih', meaning: 'Príncipe de la paz', archetype: 'El Pacificador', key: 'Calma y buenas conversaciones. Evita los dramas.' },
  gustavo: { origin: 'Sueco', script: 'Gustaf', meaning: 'Apoyo de los godos', archetype: 'El Apoyo', key: 'Sé tú su apoyo por una vez.' },
  arturo: { origin: 'Celta', script: 'Artos', meaning: 'Oso', archetype: 'El Oso', key: 'Paciencia: es tímido al principio y tierno después.' },
  oscar: { origin: 'Gaélico', script: 'Oscar', meaning: 'Amigo de los ciervos (origen discutido)', archetype: 'El Amigo', key: 'Planes en la naturaleza.' },
  marcelo: { origin: 'Latín', script: 'Marcellus', meaning: 'Pequeño guerrero, de Marte', archetype: 'El Guerrero', key: 'Rétalo con algo divertido.' },
  julian: { origin: 'Latín', script: 'Iulianus', meaning: 'De la estirpe Julia', archetype: 'El Juvenil', key: 'Espontaneidad: cambia el plan a mitad de camino.' },
  cesar: { origin: 'Latín', script: 'Caesar', meaning: 'Melenudo (origen discutido)', archetype: 'El Emperador', key: 'Admira su ambición, pero no te pongas por debajo.' },
  octavio: { origin: 'Latín', script: 'Octavius', meaning: 'El octavo', archetype: 'El Estratega', key: 'Juegos de mesa y conversación ingeniosa.' },
  augusto: { origin: 'Latín', script: 'Augustus', meaning: 'Majestuoso, consagrado', archetype: 'El Augusto', key: 'Elegancia en los detalles.' },
  lorenzo: { origin: 'Latín', script: 'Laurentius', meaning: 'De Laurento, coronado de laurel', archetype: 'El Laureado', key: 'Celebra sus victorias, por pequeñas que sean.' },
  vicente: { origin: 'Latín', script: 'Vincens', meaning: 'El que vence', archetype: 'El Vencedor', key: 'Una apuesta divertida con premio para el ganador.' },
  esteban: { origin: 'Griego', script: 'Στέφανος', meaning: 'Corona', archetype: 'El Coronado', key: 'Hazlo sentir especial, no uno más.' },
  cristobal: { origin: 'Griego', script: 'Χριστόφορος', meaning: 'Portador de Cristo', archetype: 'El Portador', key: 'Un viaje juntos, aunque sea corto.' },
  alexis: { origin: 'Griego', script: 'Ἄλεξις', meaning: 'Defensor', archetype: 'El Defensor', key: 'Muéstrale tus causas; se suma a lo que le importa.' },
  dario: { origin: 'Persa', script: 'Dārayavauš', meaning: 'El que posee el bien', archetype: 'El Próspero', key: 'Habla de metas y de cómo lograrlas.' },
  teodoro: { origin: 'Griego', script: 'Θεόδωρος', meaning: 'Regalo de Dios', archetype: 'El Regalo', key: 'Un detalle sencillo y sincero lo conquista.' },
  felix: { origin: 'Latín', script: 'Felix', meaning: 'Feliz, afortunado', archetype: 'El Afortunado', key: 'Humor y planes sin complicaciones.' },
  gerardo: { origin: 'Germánico', script: 'Gerhard', meaning: 'Lanza fuerte', archetype: 'El Firme', key: 'Directa y sin rodeos; valora la claridad.' },
  hector: { origin: 'Griego', script: 'Ἕκτωρ', meaning: 'El que sostiene', archetype: 'El Sostén', key: 'Agradece lo que hace por los demás.' },
  orlando: { origin: 'Germánico', script: 'Hrodland', meaning: 'Gloria de la tierra', archetype: 'El Heroico', key: 'Escucha sus historias épicas, aunque las exagere.' },
  ramon: { origin: 'Germánico', script: 'Raginmund', meaning: 'Protector por el consejo', archetype: 'El Consejero', key: 'Pídele su opinión y tómala en serio.' },
  mauricio: { origin: 'Latín', script: 'Mauritius', meaning: 'De Mauritania, el moreno', archetype: 'El Exótico', key: 'Comida de un lugar lejano y una buena charla.' },
  patricio: { origin: 'Latín', script: 'Patricius', meaning: 'Noble', archetype: 'El Noble', key: 'Modales y palabra cumplida.' },
  omar: { origin: 'Árabe', script: 'عمر', meaning: 'Larga vida, el que vive mucho', archetype: 'El Longevo', key: 'Planes a futuro: le gusta lo que dura.' },
  karim: { origin: 'Árabe', script: 'كريم', meaning: 'Generoso, noble', archetype: 'El Generoso', key: 'Agradece su generosidad y devuélvela.' },
  amir: { origin: 'Árabe', script: 'أمير', meaning: 'Príncipe, comandante', archetype: 'El Príncipe', key: 'Trátalo como igual; los halagos vacíos no le sirven.' },
  ali: { origin: 'Árabe', script: 'علي', meaning: 'Elevado, sublime', archetype: 'El Elevado', key: 'Conversaciones con altura: ideas, no chismes.' },
  kevin: { origin: 'Irlandés', script: 'Caoimhín', meaning: 'Bien nacido, hermoso', archetype: 'El Gentil', key: 'Amabilidad sencilla; lo grandilocuente lo incomoda.' },
  brian: { origin: 'Celta', script: 'Brian', meaning: 'Noble, elevado', archetype: 'El Noble', key: 'Sé auténtica; detecta la pose rápido.' },
  erik: { origin: 'Nórdico', script: 'Eiríkr', meaning: 'Gobernante eterno', archetype: 'El Soberano', key: 'Deja que lleve el timón… a veces.' },
  axel: { origin: 'Escandinavo', script: 'Absalón', meaning: 'Padre de la paz', archetype: 'El Pacífico', key: 'Calma: su mejor cita es tranquila.' },
  lautaro: { origin: 'Mapuche', script: 'Lef-traru', meaning: 'Traro veloz, halcón rápido', archetype: 'El Halcón', key: 'Energía y movimiento: nada de planes quietos.' },
  facundo: { origin: 'Latín', script: 'Facundus', meaning: 'Elocuente', archetype: 'El Elocuente', key: 'Déjalo hablar y responde con ingenio.' },
  bautista: { origin: 'Griego', script: 'Βαπτιστής', meaning: 'El que bautiza', archetype: 'El Iniciador', key: 'Una primera vez juntos: algo que ninguno haya hecho.' },
  ian: { origin: 'Escocés', script: 'Iain', meaning: 'Forma escocesa de Juan: Dios es misericordioso', archetype: 'El Compasivo', key: 'Calidez sincera; los juegos lo alejan.' },
  angeles: { origin: 'Griego', script: 'ἄγγελοι', meaning: 'Los ángeles, mensajeros', archetype: 'La Mensajera', key: 'Un mensaje inesperado en el momento justo.' },
  dolores: { origin: 'Latín', script: 'Dolores', meaning: 'Advocación de la Virgen de los Dolores', archetype: 'La Empática', key: 'Escúchala sin intentar arreglarlo todo.' },
  belen: { origin: 'Hebreo', script: 'בֵּית לֶחֶם', meaning: 'Casa del pan', archetype: 'El Hogar', key: 'Cocinen juntos. La mesa compartida es su lugar.' },
  consuelo: { origin: 'Latín', script: 'Consolatio', meaning: 'Consuelo, alivio', archetype: 'La Consoladora', key: 'Pregúntale cómo está ella; siempre pregunta por los demás.' },
  soledad: { origin: 'Latín', script: 'Solitas', meaning: 'Soledad, advocación mariana', archetype: 'La Introspectiva', key: 'Respeta sus silencios; ahí se acerca.' },
  trinidad: { origin: 'Latín', script: 'Trinitas', meaning: 'Unión de tres en uno', archetype: 'La Unidad', key: 'Integra tus mundos: amigos, familia y pareja.' },
  concepcion: { origin: 'Latín', script: 'Conceptio', meaning: 'Concepción, origen', archetype: 'La Creadora', key: 'Hablen de ideas y de lo que quieren crear.' },
  inmaculada: { origin: 'Latín', script: 'Immaculata', meaning: 'Sin mancha, pura', archetype: 'La Íntegra', key: 'Coherencia total entre lo que dices y haces.' },
};

const ARCHETYPES: [string, string][] = [
  ['El Pionero', 'Ábrele camino a lo nuevo: es quien más disfruta una primera vez.'],
  ['La Armonía', 'Paciencia y ternura. Escucha el doble de lo que hablas.'],
  ['El Creador', 'Inspira su imaginación: un museo, un taller, una idea absurda.'],
  ['El Arquitecto', 'Planes claros y promesas cumplidas. La seguridad lo enamora.'],
  ['El Viento', 'Espontaneidad: cambia el plan a mitad de la noche.'],
  ['El Corazón', 'Cuida a quienes ama y verás cómo se abre contigo.'],
  ['El Místico', 'Profundidad. Pregúntale en qué cree cuando nadie mira.'],
  ['El Magnético', 'Ambición compartida: háblale de lo que quieres construir.'],
  ['El Alma Vieja', 'Nostalgia y verdad. Las historias de infancia lo desarman.'],
];

/** Partículas que se ignoran en nombres compuestos: "María de los Ángeles", "José y María". */
const PARTICLES = new Set(['de', 'del', 'la', 'las', 'los', 'y', 'e', 'da', 'das', 'do', 'dos', 'di', 'van', 'von']);

export function normalize(s: string) {
  return s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zñ\s-]/g, '');
}

function capitalize(w: string) {
  const lower = w.toLowerCase();
  return PARTICLES.has(normalize(lower)) ? lower : lower.charAt(0).toUpperCase() + lower.slice(1);
}

function numerology(key: string) {
  let sum = 0;
  for (const c of key) {
    const code = c.charCodeAt(0) - 96;
    if (code >= 1 && code <= 26) sum += ((code - 1) % 9) + 1;
  }
  let n = sum || 9;
  while (n > 9) n = String(n).split('').reduce((acc, d) => acc + Number(d), 0);
  return n;
}

export type NamePart = { name: string } & Entry;

export type FullReading = NameReading & {
  /** true si todas las partes del nombre están en el archivo */
  known: boolean;
  /** partes reconocidas (más de una = nombre compuesto) */
  parts: NamePart[];
  /** partes que no están en el archivo */
  missing: string[];
};

/**
 * Lectura de la demo. Soporta nombres simples y compuestos
 * ("María José", "Juan-Pablo", "María de los Ángeles"):
 * cada parte se busca en el archivo y las lecturas se combinan.
 * Si ninguna parte está, se usa numerología pitagórica sobre el nombre completo.
 */
export function readName(raw: string): FullReading {
  const words = raw.trim().split(/[\s-]+/).filter(Boolean).slice(0, 5);
  const pretty = words.map(capitalize).join(' ');

  const parts: NamePart[] = [];
  const missing: string[] = [];
  for (const w of words) {
    const k = normalize(w);
    if (!k || PARTICLES.has(k)) continue;
    const entry = NAMES[k];
    if (entry) parts.push({ name: capitalize(w), ...entry });
    else missing.push(capitalize(w));
  }

  // Nombre simple conocido
  if (parts.length === 1 && missing.length === 0) {
    return { ...parts[0], name: pretty, known: true, parts, missing };
  }

  // Compuesto (o parcialmente conocido)
  if (parts.length > 0) {
    const [first, ...rest] = parts;
    const origins = Array.from(new Set(parts.map((x) => x.origin)));
    const extra = rest.map((x) => `${x.name} aporta «${x.meaning}».`).join(' ');
    return {
      name: pretty,
      origin: origins.join(' + '),
      script: parts.map((x) => x.script).join(' · '),
      meaning: parts.map((x) => x.meaning).join(' · '),
      archetype: parts.map((x) => x.archetype).join(' × '),
      key: extra ? `${first.key} ${extra}` : first.key,
      known: missing.length === 0,
      parts,
      missing,
    };
  }

  // Nada en el archivo: numerología sobre todo el nombre
  const n = numerology(normalize(words.join('')));
  const [archetype, tip] = ARCHETYPES[n - 1];
  return {
    name: pretty,
    origin: 'Numerología pitagórica',
    script: `Vibración ${n}`,
    meaning: 'Su raíz etimológica aún no está en esta demo',
    archetype,
    key: tip,
    known: false,
    parts: [],
    missing,
  };
}

export const MARQUEE_A = ['Sofía · Sabiduría', 'Gabriel · Fuerza de Dios', 'Lucía · Luz', 'Mateo · Regalo', 'Elena · Antorcha', 'David · El amado', 'Valentina · Valiente', 'Miguel · ¿Quién como Dios?'];
export const MARQUEE_B = ['שָׂרָה', 'Σοφία', 'מִיכָאֵל', 'Ἑλένη', 'דָּוִד', 'Lux', 'חַנָּה', 'Ἀλέξανδρος', 'יוֹחָנָן', 'Laurus'];
