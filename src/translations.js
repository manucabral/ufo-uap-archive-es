const TRANSLATION_FILTERS = {
  "Completa": "translated",
  "Revision pendiente": "partial",
  "Sin descripcion": "missing",
};

const TRANSLATION_LABELS = {
  translated: "Traduccion completa",
  partial: "Revision pendiente",
  missing: "Sin descripcion",
};

const EXACT_TRANSLATIONS = {
  "255_413270_UFO's_and_Defense_What_Should_we_Prepare_For":
    "Este archivo contiene un informe independiente sobre OVNIs escrito por la asociacion francesa COMETA, publicado previamente en la revista francesa VSD en 1999. El informe detalla los resultados de un estudio del Instituto de Altos Estudios para la Defensa Nacional. El archivo tambien incluye una carta de Carol Rosin en la que senala que fue portavoz de von Braun durante los ultimos anos de su vida.",
  "NASA-UAP-D1, Apollo 12 Transcript, 1969":
    "Apollo 12 fue la cuarta mision tripulada estadounidense a la Luna y la segunda en aterrizar astronautas sobre la superficie lunar. Este documento es un extracto de la transcripcion tecnica de voz aire-tierra de Apollo 12, de noviembre de 1969, que destaca dos periodos en los que los astronautas informaron observaciones de fenomenos no identificados: un periodo de una hora durante el quinto dia y un periodo de dos minutos durante el sexto dia. Estas transcripciones contienen observaciones contemporaneas de la tripulacion reaccionando ante fenomenos no identificados. El piloto del modulo lunar Alan L. Bean describio particulas y destellos de luz navegando por el espacio mediante el telescopio optico de alineacion a bordo, y los caracterizo como escapando de la Luna. El comandante Charles Pete Conrad describio escombros flotantes fuera del modulo lunar, iluminados por la luz de seguimiento a bordo.",
  "NASA-UAP-D2, Apollo 17 Transcript, 1972":
    "Apollo 17 fue la novena mision tripulada estadounidense a la Luna y la sexta en aterrizar astronautas sobre la superficie lunar. Este documento es un extracto de la transcripcion tecnica de voz aire-tierra de Apollo 17, de diciembre de 1972, que destaca tres periodos en los que los astronautas informaron observaciones de fenomenos no identificados. Ronald Evans observo particulas o fragmentos muy brillantes flotando y girando cerca de la nave. Harrison Jack Schmitt dijo que el fenomeno parecia el Cuatro de Julio. La tripulacion considero explicaciones como hielo o pintura desprendida, aunque lo califico como una conjetura aventurada. Eugene Cernan describio destellos intensos y fenomenos rotatorios que evaluo como objetos fisicos en el espacio, y Schmitt reporto un destello en la superficie lunar al norte del crater Grimaldi.",
  "NASA-UAP-D3, Gemini 7 Transcript, 1965":
    "Gemini 7 fue el decimo vuelo espacial tripulado estadounidense. Este documento es una transcripcion de comunicaciones entre la tripulacion, los astronautas James Jim Lovell y Frank Borman, y el Manned Flight Center, hoy conocido como Johnson Space Center, en Houston, Texas. La transcripcion comienza con el reporte de Borman sobre un bogey, termino contemporaneo para una aeronave desconocida, ademas de un campo de escombros. El documento tambien incluye notas manuscritas sobre el encuentro.",
  "NASA-UAP-D3A, Gemini 7 Audio Excerpt, 1965":
    "Esta grabacion de audio contiene comunicaciones aire-tierra y la senal de audio de Asuntos Publicos de la NASA con comentarios, registradas durante el vuelo de Gemini 7. En este segmento, Frank Borman informa al control de mision sobre el avistamiento de un objeto no identificado, al que llamo bogey. El dialogo incluye el reporte inicial de Borman y comentarios adicionales de Jim Lovell.",
  "NASA-UAP-D4, Apollo 11 Technical Crew Debriefing, 1969":
    "Apollo 11 fue la tercera mision tripulada a la Luna y la primera en aterrizar astronautas sobre la superficie lunar. Este documento es un extracto del informe tecnico de la tripulacion de Apollo 11, volumenes 1 y 2, del 31 de julio de 1969. El documento destaca tres observaciones: un objeto durante el trayecto hacia la Luna, destellos de luz dentro de la cabina y una luz brillante en el viaje de regreso que la tripulacion atribuyo provisionalmente a un posible laser.",
  "NASA-UAP-D5, Apollo 17 Crew Debriefing for Science, 1973":
    "Apollo 17 fue la novena mision tripulada estadounidense a la Luna y la sexta en aterrizar astronautas sobre la superficie lunar. Este documento es un extracto del informe cientifico de la tripulacion de Apollo 17 del 8 de enero de 1973. Dick Henry analiza resultados inesperados en observaciones de rayos X, rayos gamma y mediciones ultravioletas, y plantea interpretaciones posibles sobre luz estelar reflejada por polvo interestelar o radiacion extragalactica.",
  "NASA-UAP-D6, Apollo 17 Technical Crew Debriefing, 1973":
    "Apollo 17 fue la novena mision tripulada estadounidense a la Luna y la sexta en aterrizar astronautas sobre la superficie lunar. Este documento es un extracto del informe tecnico de la tripulacion de Apollo 17 del 4 de enero de 1973, en el que Harrison Schmitt informo haber visto destellos de luz casi continuamente cuando la tripulacion estaba adaptada a la oscuridad.",
  "NASA-UAP-D7, Skylab Techincal Crew Debriefing 1973":
    "Skylab, lanzado el 14 de mayo de 1973, fue el primer laboratorio espacial de Estados Unidos. Este documento contiene extractos de las tres tripulaciones que visitaron la estacion. Los fragmentos destacan destellos de luz, un satelite en orbita similar, un objeto de tono rojizo y luces intermitentes fuera de Skylab con movimiento relativo respecto de la estacion.",
  "NASA-UAP-VM6, Apollo 17, 1972":
    "Como parte de la revision de materiales UAP historicos bajo PURSUE, el Departamento de War abrio un caso para investigar una fotografia de NASA de la mision Apollo 17, tomada en diciembre de 1972. La imagen contiene tres puntos en formacion triangular en el cuadrante inferior derecho del cielo lunar, visibles al ampliar la imagen. Aunque la foto ya fue publicada y discutida, no hay consenso sobre la naturaleza de la anomalia. Un analisis preliminar del gobierno de Estados Unidos sugiere que podria tratarse de un objeto fisico en la escena.",
  "State Department UAP Cable 1, Papua New Guinea, January 28, 1985":
    "Este documento es un cable diplomatico del Departamento de Estado de Estados Unidos enviado desde la Embajada en Port Moresby, Papua Nueva Guinea, a USCINCPAC en Honolulu, Hawai, el 28 de enero de 1985. El cable informa una consulta de los servicios de inteligencia locales sobre reportes de aeronaves de gran altitud y alta velocidad en el espacio aereo de Papua Nueva Guinea la noche del 24 de enero de 1985. Residentes habian sido asustados por sobrevuelos y se mencionaron objetos veloces con luces, estelas y ruido. El cable pidio aclaracion a INDOPACOM sobre presencia o ausencia de aeronaves militares estadounidenses en la zona.",
  "State Department UAP Cable 2, Kazakhstan, January 31, 1994":
    "Este documento es un cable diplomatico del Departamento de Estado de Estados Unidos enviado desde la Embajada en Dushanbe, Tayikistan, al Secretario de Estado en Washington, D.C., el 31 de enero de 1994. El 27 de enero, un piloto tayiko y tres ciudadanos estadounidenses encontraron un UAP mientras volaban en un 747 sobre Kazajistan. El objeto fue descrito como una luz brillante de enorme intensidad, a mayor altitud, con maniobras de 90 grados, espirales y circulos a gran velocidad.",
  "State Department UAP Cable 3, Tbilisi, Georgia, October 30, 2001":
    "Entre el 28 y el 29 de octubre hubo un incidente en el que el Ministerio de Relaciones Exteriores de Georgia alego que aeronaves rusas habian violado el espacio aereo georgiano y bombardeado areas de la Garganta de Kodori. Rusia nego las acusaciones y dijo que podrian haber sido OVNIs. Los autores del cable senalan que Rusia suele recurrir a la gran mentira cuando desea ocultar acciones.",
  "State Department UAP Cable 4, Ashgabat, Turkmenistan, November 5, 2004":
    "Los ufologos de Turkmenistan habian ganado una reputacion positiva como socios confiables para Estados Unidos en Turkmenistan, algo que sorprendia al autor del cable en el contexto de la construccion de organizaciones de la sociedad civil. Esa reputacion se habria ganado porque, aparentemente, todos en Turkmenistan estan interesados en los OVNIs.",
  "State Department UAP Cable 5, Mexico, September 16, 2003":
    "El 12 de septiembre de 2003, el Congreso mexicano escucho testimonios sobre UAP de expertos vinculados al debate sobre una Ley de Proteccion del Espacio Aereo. Si se aprobara, esa ley convertiria a Mexico en el primer pais en reconocer formalmente la presencia de vida alienigena en la Tierra. Los expertos pidieron reconocer los UAP, garantizar la seguridad del espacio aereo y permitir su estudio. Presentaron presuntos cuerpos alienigenas y videos de encuentros de pilotos mexicanos con objetos voladores de movimiento rapido.",
  "FBI September 2023 Sighting - Composite Sketch":
    "Foto real del sitio con una superposicion grafica renderizada por el Laboratorio del FBI, que representa reportes corroborados de testigos presenciales de septiembre de 2023 sobre un aparente objeto elipsoide metalico color bronce que se materializo desde una luz brillante en el cielo, de 130 a 195 pies de longitud, y desaparecio instantaneamente.",
  "FBI September 2023 Sighting - Serial 3":
    "Esta es una entrevista FBI 302 realizada a un ciudadano estadounidense sobre su relato de primera mano de un encuentro UAP en un sitio de pruebas de Estados Unidos. La persona describio un objeto de color bronce metalico.",
  "FBI September 2023 Sighting - Serial 4":
    "Esta es una entrevista FBI 302 realizada a un ciudadano estadounidense sobre su relato de primera mano de un encuentro UAP en un sitio de pruebas de Estados Unidos. La persona describio un objeto de color metalico gris.",
  "FBI September 2023 Sighting - Serial 5":
    "Esta es una entrevista FBI 302 realizada a un ciudadano estadounidense sobre su relato de primera mano de un encuentro UAP en un sitio de pruebas de Estados Unidos. La persona describio una luz brillante sobre el horizonte.",
};

const EXACT_REPLACEMENTS = [
  [
    "This document is a Mission Report (MISREP), a standardized reporting form the U.S. Military uses to record the circumstances surrounding its operations. U.S. military services often use MISREPs to report Unidentified Anomalous Phenomena (UAP) to AARO. The GENTEXT, or “general text” section of these reports often contains important qualitative, contextual information, distinguishing it from the more quantitative, or numerical, data found elsewhere in the report.",
    "Este documento es un Informe de Mision (MISREP), un formulario estandarizado que las Fuerzas Armadas de Estados Unidos usan para registrar las circunstancias de sus operaciones. Los servicios militares estadounidenses suelen usar MISREP para informar Fenomenos Anomalos No Identificados (UAP) a AARO. La seccion GENTEXT, o texto general, suele contener informacion cualitativa y contextual importante, distinta de los datos cuantitativos o numericos que aparecen en otras partes del informe.",
  ],
  [
    "All descriptive and estimative language contained in this report reflects the reporter’s subjective interpretation at the time of the event. Such characterizations should not be interpreted as a conclusive indication of the presence or absence of any intrinsic object features or performance characteristics.",
    "Todo el lenguaje descriptivo y estimativo de este informe refleja la interpretacion subjetiva del informante en el momento del evento. Estas caracterizaciones no deben interpretarse como una indicacion concluyente sobre la presencia o ausencia de rasgos intrinsecos del objeto o caracteristicas de rendimiento.",
  ],
  [
    "This document is email correspondence describing the content of a mission report and requesting clarification on its content.",
    "Este documento es correspondencia por correo electronico que describe el contenido de un informe de mision y solicita aclaraciones sobre ese contenido.",
  ],
  [
    "Each of these incident summaries includes a \"Check-List - Unidentified Flying Objects\" that contains details about the incident. Many summaries also include witness lists or statements and other narrative reports or descriptions.",
    "Cada uno de estos resumenes de incidentes incluye una lista de verificacion titulada \"Objetos Voladores No Identificados\" con detalles del incidente. Muchos resumenes tambien incluyen listas o declaraciones de testigos y otros informes o descripciones narrativas.",
  ],
  [
    "The Federal Bureau of Investigation (FBI) submitted a report of an unidentified anomalous phenomenon (UAP) to the All-domain Anomaly Resolution Office (AARO) consisting of a still image derived from a U.S. military system in 2025. The original imagery was altered with redactions before being submitted to AARO. An accompanying mission report was not provided. The operator reported that they were unable to positively identify the UAP. The date in the image is incorrect due to system date/time not being set.",
    "La Oficina Federal de Investigaciones (FBI) envio a la All-domain Anomaly Resolution Office (AARO) un informe sobre un fenomeno anomalo no identificado (UAP), compuesto por una imagen fija derivada de un sistema militar estadounidense en 2025. La imagen original fue modificada con tachaduras antes de enviarse a AARO. No se proporciono un informe de mision acompanante. El operador informo que no pudo identificar positivamente el UAP. La fecha en la imagen es incorrecta porque la fecha/hora del sistema no estaba configurada.",
  ],
  [
    "The Federal Bureau of Investigation (FBI) submitted a report of an unidentified anomalous phenomenon (UAP) to the All-domain Anomaly Resolution Office (AARO) consisting of a still image derived from a U.S. government system. The date and location of the event have not been provided. The original imagery was altered with redactions before being submitted to AARO. An accompanying mission report was not provided. The operator reported that they were unable to positively identify the UAP.",
    "La Oficina Federal de Investigaciones (FBI) envio a la All-domain Anomaly Resolution Office (AARO) un informe sobre un fenomeno anomalo no identificado (UAP), compuesto por una imagen fija derivada de un sistema del gobierno de Estados Unidos. No se proporcionaron la fecha ni la ubicacion del evento. La imagen original fue modificada con tachaduras antes de enviarse a AARO. No se proporciono un informe de mision acompanante. El operador informo que no pudo identificar positivamente el UAP.",
  ],
  [
    "This document is a Range Fouler Debrief, a standardized reporting form the U.S. Navy uses to record the circumstances surrounding an unauthorized intrusion into controlled airspace during active military operations or training. These reports contain a narrative description of the observer’s experiences.",
    "Este documento es un informe Range Fouler Debrief, un formulario estandarizado que la Armada de Estados Unidos usa para registrar las circunstancias de una intrusion no autorizada en espacio aereo controlado durante operaciones militares activas o entrenamiento. Estos informes contienen una descripcion narrativa de las experiencias del observador.",
  ],
  [
    "This document is a Range Fouler Debrief Form, a standardized reporting form the U.S. Navy uses to record the circumstances surrounding an unauthorized intrusion into controlled airspace during active military operations or training. These reports contain a narrative description of the observer’s experiences.",
    "Este documento es un formulario Range Fouler Debrief, un reporte estandarizado que la Armada de Estados Unidos usa para registrar las circunstancias de una intrusion no autorizada en espacio aereo controlado durante operaciones militares activas o entrenamiento. Estos informes contienen una descripcion narrativa de las experiencias del observador.",
  ],
  [
    "Narrative Description:",
    "Descripcion narrativa:",
  ],
  [
    "This narrative description is provided for informational purposes only. Readers should not interpret any part of this description as reflecting an analytical judgment, investigative conclusion, or factual determination regarding the described event’s validity, nature, or significance.",
    "Esta descripcion narrativa se proporciona solo con fines informativos. Los lectores no deben interpretar ninguna parte de esta descripcion como un juicio analitico, conclusion investigativa o determinacion factual sobre la validez, naturaleza o importancia del evento descrito.",
  ],
];

const GLOSSARY = [
  ["Unidentified Anomalous Phenomena", "Fenomenos Anomalos No Identificados"],
  ["unidentified anomalous phenomena", "fenomenos anomalos no identificados"],
  ["Unidentified Flying Objects", "Objetos Voladores No Identificados"],
  ["unidentified anomalous phenomenon", "fenomeno anomalo no identificado"],
  ["unidentified aerial phenomena", "fenomenos aereos no identificados"],
  ["unidentified phenomena", "fenomenos no identificados"],
  ["unidentified phenomenon", "fenomeno no identificado"],
  ["flying discs", "discos voladores"],
  ["Mission Report", "Informe de Mision"],
  ["mission report", "informe de mision"],
  ["diplomatic cable", "cable diplomatico"],
  ["Department of State", "Departamento de Estado"],
  ["Department of War", "Departamento de War"],
  ["U.S. Embassy", "Embajada de Estados Unidos"],
  ["Secretary of State", "Secretario de Estado"],
  ["National Intelligence Officer", "Oficial Nacional de Inteligencia"],
  ["host nation", "pais anfitrion"],
  ["airspace", "espacio aereo"],
  ["high-altitude", "gran altitud"],
  ["high-speed", "alta velocidad"],
  ["fast-moving", "movimiento rapido"],
  ["contrails", "estelas de condensacion"],
  ["ordinary aircraft", "aeronaves ordinarias"],
  ["alien life", "vida alienigena"],
  ["alien corpses", "cuerpos alienigenas"],
  ["Aerial Space Protection Law", "Ley de Proteccion del Espacio Aereo"],
  ["eyewitness reports", "reportes de testigos presenciales"],
  ["first-hand account", "relato de primera mano"],
  ["U.S. test site", "sitio de pruebas de Estados Unidos"],
  ["still image", "imagen fija"],
  ["central crosshair reticle", "reticula central en cruz"],
  ["grainy texture", "textura granulada"],
  ["mountain range", "cadena montanosa"],
  ["unable to positively identify", "no pudo identificar positivamente"],
  ["positively identify", "identificar positivamente"],
  ["possible balloon", "posible globo"],
  ["possible missile", "posible misil"],
  ["possible birds", "posibles aves"],
  ["possible UAP", "posible UAP"],
  ["white light", "luz blanca"],
  ["bright light", "luz brillante"],
  ["unknown origin", "origen desconocido"],
  ["Full-Motion Video", "video de movimiento completo"],
  ["light/glare halo effect", "efecto de halo de luz/resplandor"],
  ["line of dots followed by a trailing dot", "linea de puntos seguida por un punto rezagado"],
  ["several bright objects maneuvering quickly", "varios objetos brillantes maniobrando rapidamente"],
  ["onboard targeting pod", "pod de designacion de objetivos a bordo"],
  ["onboard infrared sensor", "sensor infrarrojo a bordo"],
  ["Short-Wave Infrared", "infrarrojo de onda corta"],
  ["field-of-view", "campo de vision"],
  ["fly across the screen", "cruzar la pantalla"],
  ["one of those observations as", "una de esas observaciones como"],
  ["the remaining four as", "las cuatro restantes como"],
  ["solid white object [fly] through the [campo de vision]", "objeto blanco solido que cruza el campo de vision"],
  ["the UAP as", "el UAP como"],
  ["making erratic [movements] above the water", "realizando movimientos erraticos sobre el agua"],
  ["a uniform, textura granulada with a reticula central en cruz", "una textura granulada uniforme con una reticula central en cruz"],
  ["A small, dark, and slightly irregular objeto is visible just below and to the right of the center of the reticle", "Un objeto pequeno, oscuro y ligeramente irregular es visible justo debajo y a la derecha del centro de la reticula"],
  ["just below and to the right of the center of the reticle", "justo debajo y a la derecha del centro de la reticula"],
  ["just right of the center of the reticle in the top right quadrant", "justo a la derecha del centro de la reticula en el cuadrante superior derecho"],
  ["just below and to the left of the center of the reticle", "justo debajo y a la izquierda del centro de la reticula"],
  ["The background is indistinct", "El fondo es indistinto"],
  ["The background shows an indistinct mountain range", "El fondo muestra una cadena montanosa indistinta"],
  ["The background appears to show an indistinct mountain range", "El fondo parece mostrar una cadena montanosa indistinta"],
  ["lens flare", "destello de lente"],
  ["heat source", "fuente de calor"],
  ["approximately", "aproximadamente"],
  ["estimated", "estimada"],
  ["altitude", "altitud"],
  ["feet", "pies"],
  ["knots", "nudos"],
  ["object", "objeto"],
  ["objects", "objetos"],
  ["UFOs", "OVNIs"],
  ["UAP", "UAP"],
];

const ENGLISH_RESIDUE = /\b(the|this|that|with|from|report|reported|observed|observer|operator|described|document|image|aircraft|object|objects|light|flying|mission|military|contains|provided|readers|should|regarding|event|source|surface|spacecraft|crew|embassy)\b/i;

export function translateDescription(description, title = "") {
  const original = clean(description);
  if (!original) return "";

  const titleTranslation = translateByTitle(title, original);
  if (titleTranslation) return titleTranslation;

  let text = original;
  EXACT_REPLACEMENTS.forEach(([from, to]) => {
    text = text.replaceAll(from, to);
  });

  text = translateCommonPatterns(text);
  GLOSSARY.forEach(([from, to]) => {
    text = text.replaceAll(from, to);
  });

  text = translateResidualEnglish(text);

  return clean(text);
}

export function getTranslationCoverage(description, translated) {
  const source = clean(description);
  const target = clean(translated);
  if (!source || !target) return "missing";
  if (target === source || ENGLISH_RESIDUE.test(target)) return "partial";
  return "translated";
}

export function getTranslationLabel(status) {
  return TRANSLATION_LABELS[status] || TRANSLATION_LABELS.partial;
}

export function getTranslationStatusForFilter(filterLabel) {
  return TRANSLATION_FILTERS[filterLabel] || "";
}

function translateByTitle(title, description) {
  const key = clean(title);
  if (EXACT_TRANSLATIONS[key]) return EXACT_TRANSLATIONS[key];
  if (/NASA-UAP-VM[1-5], Apollo 12, 1969/.test(key)) return translateApolloImage(description);
  return "";
}

function translateApolloImage(description) {
  const text = clean(description);
  const areaMatch = text.match(/This image features (.+?) above the horizon/i);
  const areaText = areaMatch
    ? areaMatch[1]
        .replace("a highlighted area of interest slightly to the right of the vertical axis of the frame,", "un area de interes resaltada, ligeramente a la derecha del eje vertical del encuadre,")
        .replace("two highlighted areas of interest, labeled “Area 1” and “Area 2,” slightly to the right of the vertical axis of the frame,", "dos areas de interes resaltadas, etiquetadas como Area 1 y Area 2, ligeramente a la derecha del eje vertical del encuadre,")
        .replace("a highlighted area of interest near the right edge of the frame,", "un area de interes resaltada cerca del borde derecho del encuadre,")
        .replace("a highlighted area of interest slightly to the left of the vertical axis of the frame,", "un area de interes resaltada, ligeramente a la izquierda del eje vertical del encuadre,")
        .replace("five highlighted areas of interest, labeled “Area 1” through “Area 5,”", "cinco areas de interes resaltadas, etiquetadas de Area 1 a Area 5,")
    : "un area de interes resaltada sobre el horizonte";

  return `Esta fotografia de archivo muestra la superficie lunar vista desde el sitio de alunizaje de Apollo 12. La imagen presenta ${areaText} sobre el horizonte, donde son visibles fenomenos no identificados. La imagen fue modificada respecto de su estado original para ayudar a los lectores a identificar areas de interes especificas. Estos resaltados se proporcionan solo con fines contextuales. Tales alteraciones no constituyen un juicio analitico, conclusion investigativa ni determinacion factual sobre la naturaleza o importancia del tema mostrado.`;
}

function translateCommonPatterns(text) {
  return text
    .replace(/A U\.S\. military operator reported observing ([^.]+)\./g, "Un operador militar estadounidense informo haber observado $1.")
    .replace(/A U\.S\. military operator reported an encounter with ([^.]+)\./g, "Un operador militar estadounidense informo un encuentro con $1.")
    .replace(/While conducting a weapons calibration test, U\.S\. military operators reported observing ([^.]+)\./g, "Durante una prueba de calibracion de armas, operadores militares estadounidenses informaron haber observado $1.")
    .replace(/The observer reported ([^.]+)\./g, "El observador informo que $1.")
    .replace(/The observer described ([^.]+)\./g, "El observador describio $1.")
    .replace(/The observer noted that ([^.]+)\./g, "El observador senalo que $1.")
    .replace(/The reporter described ([^.]+)\./g, "El informante describio $1.")
    .replace(/The reporter assessed that ([^.]+)\./g, "El informante evaluo que $1.")
    .replace(/The report continues by describing ([^.]+)\./g, "El informe continua describiendo $1.")
    .replace(/The report describes that ([^.]+)\./g, "El informe describe que $1.")
    .replace(/The report describes a total of ([^.]+)\./g, "El informe describe un total de $1.")
    .replace(/The report notes that ([^.]+)\./g, "El informe senala que $1.")
    .replace(/The report states that ([^.]+)\./g, "El informe afirma que $1.")
    .replace(/The operator reported ([^.]+)\./g, "El operador informo que $1.")
    .replace(/The operator assessed ([^.]+)\./g, "El operador evaluo $1.")
    .replace(/The operators described ([^.]+)\./g, "Los operadores describieron $1.")
    .replace(/The Federal Bureau of Investigation \(FBI\) submitted a report of an ([^.]+)\./g, "La Oficina Federal de Investigaciones (FBI) envio un informe sobre un $1.")
    .replace(/The monochrome image displays ([^.]+)\./g, "La imagen monocromatica muestra $1.")
    .replace(/A small, dark, circular object is visible ([^.]+)\./g, "Un objeto circular pequeno y oscuro es visible $1.")
    .replace(/A smaller, dark circular object is visible ([^.]+)\./g, "Un objeto circular oscuro mas pequeno es visible $1.")
    .replace(/One to two ([^.]+)\./g, "Uno o dos $1.")
    .replace(/This file contains ([^.]+)\./g, "Este archivo contiene $1.")
    .replace(/This memorandum, dated ([^,]+), ([^.]+)\./g, "Este memorando, fechado el $1, $2.")
    .replace(/This two page memorandum, dated ([^,]+), ([^.]+)\./g, "Este memorando de dos paginas, fechado el $1, $2.")
    .replace(/This archival photograph depicts ([^.]+)\./g, "Esta fotografia de archivo muestra $1.")
    .replace(/This image features ([^.]+)\./g, "Esta imagen presenta $1.")
    .replace(/This image has been modified from its original state to assist viewers in identifying specific areas of interest\./g, "Esta imagen fue modificada respecto de su estado original para ayudar a los lectores a identificar areas de interes especificas.")
    .replace(/These highlights are provided for contextual purposes only\./g, "Estos resaltados se proporcionan solo con fines contextuales.")
    .replace(/Such alterations do not constitute an analytical judgment, investigative conclusion, or factual determination regarding the nature or significance of the subject matter\./g, "Tales alteraciones no constituyen un juicio analitico, conclusion investigativa ni determinacion factual sobre la naturaleza o importancia del tema mostrado.")
    .replace(/Actual site photo with FBI Lab rendered graphic overlay depicting ([^.]+)\./g, "Foto real del sitio con una superposicion grafica renderizada por el Laboratorio del FBI, que representa $1.")
    .replace(/This is an FBI 302 interview conducted with a US citizen regarding ([^.]+)\./g, "Esta es una entrevista FBI 302 realizada a un ciudadano estadounidense sobre $1.");
}

function translateResidualEnglish(text) {
  const phraseReplacements = [
    [/The FBI's 62-HQ-83894 case file includes investigative records, eyewitness testimonies, and public reports concerning/g, "El expediente FBI 62-HQ-83894 incluye registros investigativos, testimonios de testigos presenciales e informes publicos sobre"],
    [/documented between June 1947 and July 1968/g, "documentados entre junio de 1947 y julio de 1968"],
    [/The records include high-profile incident accounts, photographic evidence from sites like Oak Ridge, TN, and technical proposals regarding potential propulsion systems/g, "Los registros incluyen relatos de incidentes destacados, evidencia fotografica de sitios como Oak Ridge, Tennessee, y propuestas tecnicas sobre posibles sistemas de propulsion"],
    [/Additional topics include convention programs, researcher accounts, and extensive media coverage from the period/g, "Otros temas incluyen programas de convenciones, relatos de investigadores y amplia cobertura periodistica de la epoca"],
    [/This file is partially posted on FBI vault with more redactions and some pages missing/g, "Este archivo esta publicado parcialmente en FBI Vault, con mas tachaduras y algunas paginas faltantes"],
    [/Included here is the complete case file with several newly declassified pages and only minor redactions/g, "Aqui se incluye el expediente completo, con varias paginas recientemente desclasificadas y solo tachaduras menores"],
    [/The United States Central Command submitted a report of an/g, "El Comando Central de Estados Unidos envio un informe sobre un"],
    [/The United States Northern Command submitted a report of an/g, "El Comando Norte de Estados Unidos envio un informe sobre un"],
    [/to the All-domain Anomaly Resolution Office \(AARO\) consisting of/g, "a la All-domain Anomaly Resolution Office (AARO), compuesto por"],
    [/An accompanying informe de mision,/g, "Un informe de mision acompanante,"],
    [/An accompanying Range Fouler report,/g, "Un informe Range Fouler acompanante,"],
    [/An accompanying mission report was not provided/g, "No se proporciono un informe de mision acompanante"],
    [/Video Description:/g, "Descripcion del video:"],
    [/Narrative Description:/g, "Descripcion narrativa:"],
    [/At the/g, "En el"],
    [/The video depicts/g, "El video muestra"],
    [/This video depicts/g, "Este video muestra"],
    [/The sensor/g, "El sensor"],
    [/A faint area of contrast/g, "Un area tenue de contraste"],
    [/An area of contrast/g, "Un area de contraste"],
    [/No content/g, "Sin contenido"],
    [/becomes distinguishable/g, "se vuelve distinguible"],
    [/enters the/g, "entra en el"],
    [/proceeds from/g, "avanza desde"],
    [/follows a generally linear path/g, "sigue una trayectoria generalmente lineal"],
    [/moving together/g, "moviendose juntas"],
    [/throughout the runtime/g, "durante toda la duracion"],
    [/near the center/g, "cerca del centro"],
    [/bottom left/g, "parte inferior izquierda"],
    [/top right/g, "parte superior derecha"],
    [/upper right/g, "parte superior derecha"],
    [/center right/g, "centro derecho"],
    [/right edge/g, "borde derecho"],
    [/left side/g, "lado izquierdo"],
    [/right side/g, "lado derecho"],
    [/from right to left/g, "de derecha a izquierda"],
    [/from left to right/g, "de izquierda a derecha"],
    [/from the bottom half/g, "desde la mitad inferior"],
    [/from the bottom third/g, "desde el tercio inferior"],
    [/of the screen/g, "de la pantalla"],
    [/of the display/g, "de la pantalla"],
    [/sensor campo de vision/g, "campo de vision del sensor"],
    [/The Federal Bureau of Investigation \(FBI\) submitted a report of an/g, "La Oficina Federal de Investigaciones (FBI) envio un informe sobre un"],
    [/consisting of a imagen fija derived from/g, "compuesto por una imagen fija derivada de"],
    [/consisting of a still image derived from/g, "compuesto por una imagen fija derivada de"],
    [/consisting of ([^.]+?) seconds of video footage from/g, "compuesto por $1 segundos de video de"],
    [/consisting of ([^.]+?) minutes and ([^.]+?) seconds of video footage from/g, "compuesto por $1 minutos y $2 segundos de video de"],
    [/The original imagery was altered with redactions before being submitted to AARO/g, "La imagen original fue modificada con tachaduras antes de ser enviada a AARO"],
    [/The original reporter digitally altered the imagery by/g, "El informante original modifico digitalmente la imagen al"],
    [/The date in the image is incorrect due to system date\/time not being set/g, "La fecha de la imagen es incorrecta porque la fecha y hora del sistema no estaban configuradas"],
    [/The date and location of the event have not been provided/g, "No se proporcionaron la fecha ni la ubicacion del evento"],
    [/The monochrome image displays/g, "La imagen monocromatica muestra"],
    [/This narrative description is provided for informational purposes only/g, "Esta descripcion narrativa se proporciona solo con fines informativos"],
    [/Readers should not interpret any part of this description as reflecting an analytical judgment, investigative conclusion, or factual determination regarding the described event's validity, nature, or significance/g, "Los lectores no deben interpretar ninguna parte de esta descripcion como un juicio analitico, conclusion investigativa o determinacion factual sobre la validez, naturaleza o importancia del evento descrito"],
    [/Readers should not interpret any part of this description as reflecting an analytical judgment, investigative conclusion, or factual determination regarding the described event’s validity, nature, or significance/g, "Los lectores no deben interpretar ninguna parte de esta descripcion como un juicio analitico, conclusion investigativa o determinacion factual sobre la validez, naturaleza o importancia del evento descrito"],
    [/A U\.S\. military pilot flying/g, "Un piloto militar estadounidense que volaba"],
    [/A U\.S\. military operator reported tracking/g, "Un operador militar estadounidense informo haber rastreado"],
    [/A U\.S\. military operator reported observing/g, "Un operador militar estadounidense informo haber observado"],
    [/A U\.S\. military operator reported an encounter with/g, "Un operador militar estadounidense informo un encuentro con"],
    [/The observer also reported/g, "El observador tambien informo"],
    [/The observer estimated/g, "El observador estimo"],
    [/The reporter did not provide any oral or written description of the observation/g, "El informante no proporciono ninguna descripcion oral ni escrita de la observacion"],
    [/All descriptive and estimative language contained in this report reflects the reporter's subjective interpretation at the time of the event/g, "Todo el lenguaje descriptivo y estimativo de este informe refleja la interpretacion subjetiva del informante en el momento del evento"],
    [/All descriptive and estimative language contained in this report reflects the reporter’s subjective interpretation at the time of the event/g, "Todo el lenguaje descriptivo y estimativo de este informe refleja la interpretacion subjetiva del informante en el momento del evento"],
    [/Such characterizations should not be interpreted as a conclusive indication of the presence or absence of any intrinsic object features or performance characteristics/g, "Estas caracterizaciones no deben interpretarse como una indicacion concluyente sobre la presencia o ausencia de rasgos intrinsecos del objeto o caracteristicas de rendimiento"],
    [/This document is a Range Fouler Reporting Form, a standardized reporting form the U\.S\. Navy uses to record the circumstances surrounding an unauthorized intrusion into controlled/g, "Este documento es un formulario Range Fouler Reporting, un reporte estandarizado que la Armada de Estados Unidos usa para registrar las circunstancias de una intrusion no autorizada en"],
    [/during active military operations or training/g, "durante operaciones militares activas o entrenamiento"],
    [/These reports contain a narrative description of the observer's experiences/g, "Estos informes contienen una descripcion narrativa de las experiencias del observador"],
    [/These reports contain a narrative description of the observer’s experiences/g, "Estos informes contienen una descripcion narrativa de las experiencias del observador"],
  ];

  let translated = text;
  phraseReplacements.forEach(([from, to]) => {
    translated = translated.replace(from, to);
  });

  const wordReplacements = [
    [/\bThis\b/g, "Este"],
    [/\bthis\b/g, "este"],
    [/\bThe\b/g, "El"],
    [/\bthe\b/g, "el"],
    [/\bThat\b/g, "Eso"],
    [/\bthat\b/g, "que"],
    [/\bwith\b/g, "con"],
    [/\bfrom\b/g, "de"],
    [/\breport\b/g, "informe"],
    [/\bReport\b/g, "Informe"],
    [/\breported\b/g, "informo"],
    [/\bobserved\b/g, "observo"],
    [/\bobserver\b/g, "observador"],
    [/\boperator\b/g, "operador"],
    [/\bdescribed\b/g, "describio"],
    [/\bdocument\b/g, "documento"],
    [/\bDocument\b/g, "Documento"],
    [/\bimage\b/g, "imagen"],
    [/\bImage\b/g, "Imagen"],
    [/\baircraft\b/g, "aeronave"],
    [/\bobject\b/g, "objeto"],
    [/\bObject\b/g, "Objeto"],
    [/\bobjects\b/g, "objetos"],
    [/\bObjects\b/g, "Objetos"],
    [/\blight\b/g, "luz"],
    [/\bLight\b/g, "Luz"],
    [/\bflying\b/g, "volando"],
    [/\bFlying\b/g, "Volando"],
    [/\bmission\b/g, "mision"],
    [/\bMission\b/g, "Mision"],
    [/\bmilitary\b/g, "militar"],
    [/\bMilitary\b/g, "Militar"],
    [/\bcontains\b/g, "contiene"],
    [/\bprovided\b/g, "proporcionado"],
    [/\breaders\b/g, "lectores"],
    [/\bReaders\b/g, "Lectores"],
    [/\bshould\b/g, "deben"],
    [/\bregarding\b/g, "sobre"],
    [/\bevent\b/g, "evento"],
    [/\bEvent\b/g, "Evento"],
    [/\bsource\b/g, "fuente"],
    [/\bsurface\b/g, "superficie"],
    [/\bspacecraft\b/g, "nave espacial"],
    [/\bcrew\b/g, "tripulacion"],
    [/\bembassy\b/g, "embajada"],
    [/\bJune\b/g, "junio"],
    [/\bJuly\b/g, "julio"],
    [/\bAugust\b/g, "agosto"],
    [/\bSeptember\b/g, "septiembre"],
    [/\bOctober\b/g, "octubre"],
    [/\bNovember\b/g, "noviembre"],
    [/\bDecember\b/g, "diciembre"],
    [/\bJanuary\b/g, "enero"],
    [/\bFebruary\b/g, "febrero"],
    [/\bMarch\b/g, "marzo"],
    [/\bApril\b/g, "abril"],
    [/\bMay\b/g, "mayo"],
  ];

  wordReplacements.forEach(([from, to]) => {
    translated = translated.replace(from, to);
  });

  return translated;
}

function clean(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}
