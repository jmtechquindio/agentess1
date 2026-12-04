import { Episode } from '../types';

export const EPISODES_DATA: Episode[] = [
  {
    id: 1,
    slug: 'titanoboa-serpiente-gigante-colombia',
    title: 'Titanoboa: la serpiente gigante de Colombia',
    kicker: 'Fauna del Paleoceno',
    epoch: 'Paleoceno',
    category: 'Paleoceno',
    approxAge: 'Hace ~60 millones de años',
    locality: 'Mina del Cerrejón, La Guajira, Colombia',
    formation: 'Formación Cerrejón (Miembro Medio)',
    verificationLevel: 'verificado',
    verificationBadgeText: 'Ejemplar holotipo verificado',
    featuredSpeciesOrConcept: 'Titanoboa cerrejonensis',
    narrativeSpanish: 'Después de la extinción de los dinosaurios no avianos, los bosques del norte de Suramérica albergaban animales extraordinarios. En Cerrejón, La Guajira, se descubrieron fósiles de Titanoboa, una serpiente gigantesca que vivió hace aproximadamente 60 millones de años. Sus restos nos ayudan a reconstruir los ecosistemas tropicales de aquella época. Colombia guarda capítulos sorprendentes de la historia de la vida.',
    visualSummary: 'Pantanos tropicales, vegetación densa y una serpiente gigantesca representada como reconstrucción científica.',
    editorialCaution: 'Reconstrucción científica basada en vértebras y costillas reales. Evitar exageraciones de cine de monstruos: anatomía de boido no constrictor acuático adaptado a temperaturas tropicales cálidas (~30-34 °C).',
    scientificCitations: [
      'Head, J. J., et al. (2009). Giant boid snake from the Palaeocene neotropics reveals hotter past equatorial temperatures. Nature, 457(7230), 715-717.',
      'Bloch, J. I., et al. (2012). Discovery of the largest snake on Earth in the Paleocene of Cerrejón, Colombia. Smithsonian Contributions to Paleobiology.'
    ],
    audioDurationSeconds: 28,
    keyVisualTheme: 'snake',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Titanoboa_vertebra_and_anaconda_vertebra_Smithsonian.jpg',
      caption: 'Vértebra fósil original de Titanoboa cerrejonensis (UF/IGM 1, ~13 cm de diámetro) comparada con la vértebra de una anaconda verde actual (Eunectes murinus) de 5 metros de largo.',
      specimenCode: 'Holotipo UF/IGM 1',
      institution: 'Smithsonian Tropical Research Institute / Florida Museum of Natural History',
      photographerOrSource: 'Smithsonian National Museum of Natural History',
      license: 'Dominio Público / Archivo STRI'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: El pantano primigenio',
        durationSeconds: 7,
        visualAction: 'Cámara rasante a través de un pantano tropical neotropical denso cubierto de neblina matutina; el agua se agita con ondas pesadas insinuando un cuerpo colosal sumergido.',
        cameraMovement: 'Paneo lento rasante al agua con niebla espesa y hojas gigantes de palmera',
        onScreenText: 'HACE 60 MILLONES DE AÑOS · LA GUAJIRA',
        aiVideoPrompt: 'Cinematic wide low-angle drone shot moving slowly across an ancient misty Paleocene tropical swamp rainforest, giant Zingiberaceae leaves and palm fronds, mysterious ripples on deep dark water, moody atmospheric sunlight rays piercing morning fog, documentary paleo-art, photorealistic 8k, no text.',
        scientificNotes: 'Las plantas fósiles de Cerrejón confirman la primera selva lluviosa neotropical moderna.'
      },
      {
        clipNumber: 2,
        title: 'Organismo: Titanoboa en su hábitat',
        durationSeconds: 8,
        visualAction: 'Aparición serena de Titanoboa cerrejonensis deslizándose suavemente por el lecho del río; piel escamada con tonos musgo y barro, anatomía científicamente fidedigna sin hipertrofia de película.',
        cameraMovement: 'Cámara media lenta siguiendo el desplazamiento sinuoso del reptil',
        onScreenText: 'Titanoboa cerrejonensis · Longitud estimada: ~12.8 m',
        aiVideoPrompt: 'Scientifically accurate Paleocene giant boid snake Titanoboa cerrejonensis gliding smoothly through tropical river water, realistic dorsal scales with earthy green and dark brown patterns, natural animal locomotion, lush tropical riverbank vegetation, natural daylight, BBC natural history documentary look.',
        scientificNotes: 'Basado en el modelo alométrico de vértebras torácicas descritas por Head et al. (2009).'
      },
      {
        clipNumber: 3,
        title: 'Explicación: Ecosistemas y paleoclima',
        durationSeconds: 8,
        visualAction: 'Transición hacia el estrato geológico: visualización gráfica de cómo el tamaño corporal de un poiquilotermo gigante requiere temperaturas tropicales elevadas de 30 a 34 °C.',
        cameraMovement: 'Zoom out suave conectando la fauna con las copas de los árboles y estratos de roca',
        onScreenText: 'Paleotemperaturas tropicales: 30°C - 34°C',
        aiVideoPrompt: 'Scientific documentary diagram sequence showing dense Paleocene prehistoric forest transitioning into cross-section of geological strata with river sediment, warm golden lighting, clean museum visualization aesthetic.',
        scientificNotes: 'El hallazgo fue clave para modelar el clima del trópico tras el límite K-Pg.'
      },
      {
        clipNumber: 4,
        title: 'Evidencia real & Cierre Colombia Fósil',
        durationSeconds: 7,
        visualAction: 'Primer plano de una vértebra fósil original de Titanoboa conservada en colección científica comparada con una vértebra de anaconda verde moderna. Cierre de marca COLOMBIA FÓSIL.',
        cameraMovement: 'Giro macro cinematográfico de 360 grados sobre el fósil real',
        onScreenText: 'COLOMBIA FÓSIL · Museo Geológico / STRI',
        aiVideoPrompt: 'Museum macro photography rotating around a genuine dark fossilized vertebra of Titanoboa resting on neutral sandstone museum plinth, archival documentary lighting, elegant cinematic depth of field.',
        scientificNotes: 'Los fósiles reposan bajo custodia científica según la normativa colombiana de patrimonio geológico.'
      }
    ]
  },
  {
    id: 2,
    slug: 'monquirasaurus-reptil-marino-boyaca',
    title: 'Monquirasaurus: un reptil marino en Boyacá',
    kicker: 'Fósil documentado',
    epoch: 'Cretácico',
    category: 'Cretácico',
    approxAge: 'Hace ~120 millones de años (Aptiano)',
    locality: 'Vereda Monquirá, Villa de Leyva, Boyacá',
    formation: 'Formación Paja (Miembro Arcillolitas Abigarradas)',
    verificationLevel: 'verificado',
    verificationBadgeText: 'Ejemplar in situ "El Fósil" redefinido en 2021',
    featuredSpeciesOrConcept: 'Monquirasaurus boyacensis',
    narrativeSpanish: 'Hoy, Villa de Leyva está rodeada de montañas, pero durante el Cretácico esta región tuvo ambientes marinos. Allí se encontró Monquirasaurus boyacensis, un reptil marino conocido por sus restos fósiles. Su historia nos recuerda que los paisajes cambian profundamente durante millones de años. Las rocas de Boyacá conservan evidencias de un mundo que ya no existe.',
    visualSummary: 'Transición entre el paisaje actual de Villa de Leyva, el mar antiguo y una representación del fósil.',
    editorialCaution: 'Verificar la identificación y el material visual del ejemplar antes de publicarlo. Originalmente llamado "Kronosaurus boyacensis" (Hampe 1992), formalmente reclasificado como Monquirasaurus boyacensis por Noè & Gómez-Pérez (2021).',
    scientificCitations: [
      'Noè, L. F., & Gómez-Pérez, M. (2021). Giant pliosaurid plesiosaurs from the Lower Cretaceous of Colombia. Cretaceous Research, 126, 104885.',
      'Hampe, O. (1992). Ein großwüchsiger Pliosauride aus dem Unterkreide (oberes Aptium) von Kolumbien. Courier Forschungsinstitut Senckenberg.'
    ],
    audioDurationSeconds: 27,
    keyVisualTheme: 'marine-reptile',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/c/ce/%22Monquirasaurus%22_boyacensis.jpg',
      caption: 'Esqueleto fósil in situ de Monquirasaurus boyacensis (9.3 metros) conservado en su matriz de arcillolita y caliza original de la Formación Paja en Villa de Leyva.',
      specimenCode: 'Holotipo JVP-001 ("El Fósil")',
      institution: 'Museo Comunitario El Fósil, Monquirá, Villa de Leyva, Boyacá',
      photographerOrSource: 'Museo El Fósil / Wikimedia Commons',
      license: 'CC-BY-SA 4.0'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: Paisaje andino a mar cretácico',
        durationSeconds: 7,
        visualAction: 'Toma aérea de las montañas y cerros secos de Villa de Leyva que, mediante un fundido visual fluido, se sumergen en un vasto mar turquesa del Cretácico.',
        cameraMovement: 'Descenso aéreo y transición suave a agua marina submarina',
        onScreenText: 'VILLA DE LEYVA · HACE 120 MILLONES DE AÑOS',
        aiVideoPrompt: 'Cinematic visual transformation: barren dry mountain hills of Villa de Leyva Colombia seamlessly dissolving into a pristine warm shallow Cretaceous turquoise sea, aerial to underwater descent, cinematic lighting, 8k documentary.',
        scientificNotes: 'El mar somero epicontinental cubría gran parte de la actual Cordillera Oriental.'
      },
      {
        clipNumber: 2,
        title: 'Organismo: El pliosaurio nadador',
        durationSeconds: 8,
        visualAction: 'Monquirasaurus boyacensis nada majestuosamente propulsado por sus cuatro grandes aletas hidrodinámicas; cráneo robusto alargado con dientes cónicos aserrados.',
        cameraMovement: 'Cámara submarina en paralelo con el nadador prehistórico',
        onScreenText: 'Monquirasaurus boyacensis · Longitud: ~9.3–10 m',
        aiVideoPrompt: 'Underwater tracking shot of giant marine reptile Monquirasaurus boyacensis swimming smoothly through clear sunlit Cretaceous ocean, powerful flippers, hydrodynamic pliosaur body, ammonites drifting in distance, scientific documentary realism.',
        scientificNotes: 'No es un dinosaurio: es un reptil marino del clado Pliosauridae dentro de Sauropterygia.'
      },
      {
        clipNumber: 3,
        title: 'Explicación: Transformación geológica',
        durationSeconds: 7,
        visualAction: 'Animación geológica esquemática del fondo marino sedimentándose con arcillas y restos de caliza, protegiendo el esqueleto completo en la Formación Paja.',
        cameraMovement: 'Corte transversal descendente hacia el lecho marino sedimentario',
        onScreenText: 'Formación Paja · Sedimentos marinos anóxicos',
        aiVideoPrompt: 'Geological scientific animation of prehistoric seabed accumulating fine dark clay sediments gently covering a marine reptile skeleton, particle lighting, educational science animation.',
        scientificNotes: 'Las condiciones de baja oxigenación en el fondo favorecieron una fosilización excepcional.'
      },
      {
        clipNumber: 4,
        title: 'Evidencia real & Cierre Colombia Fósil',
        durationSeconds: 8,
        visualAction: 'Vista del espécimen holotipo casi completo conservado in situ en el Museo El Fósil de Monquirá, con su cráneo de casi 3 metros de largo. Cierre institucional COLOMBIA FÓSIL.',
        cameraMovement: 'Travelling suave revelando el esqueleto de piedra fósil preservado en su lecho de roca',
        onScreenText: 'COLOMBIA FÓSIL · Museo Comunitario El Fósil, Monquirá',
        aiVideoPrompt: 'Documentary shot of the genuine in situ fossilized skeleton of Monquirasaurus at the museum in Villa de Leyva, stone matrix, real museum visitor perspective, respectful scientific framing.',
        scientificNotes: 'Descubierto en 1977 por campesinos locales; monumento de patrimonio comunitario.'
      }
    ]
  },
  {
    id: 3,
    slug: 'ammonites-espirales-oceano-antiguo',
    title: 'Ammonites: espirales del océano antiguo',
    kicker: 'Cefalópodos extintos',
    epoch: 'Cretácico',
    category: 'Cretácico',
    approxAge: 'Hace ~130 a 66 millones de años',
    locality: 'Boyacá, Santander y Cundinamarca',
    formation: 'Formaciones Paja, Rosablanca, Chipaque y Conejo',
    verificationLevel: 'verificado',
    verificationBadgeText: 'Fósil guía bioestratigráfico clásico',
    featuredSpeciesOrConcept: 'Ammonoidea (Nicklesia, Pulchellia, Desmoceras)',
    narrativeSpanish: 'Esta espiral no es una decoración: puede ser el fósil de un ammonite. Estos animales marinos, parientes lejanos de los pulpos y calamares, habitaron los océanos durante millones de años. Sus conchas aparecen en distintas rocas sedimentarias de Colombia. Estudiarlas permite comparar estratos y reconstruir ambientes marinos del pasado.',
    visualSummary: 'Macro de una concha fósil, ammonites nadando en el mar y estratos sedimentarios. Usar una fotografía identificada de un ejemplar colombiano si se muestra uno concreto.',
    editorialCaution: 'Usar una fotografía identificada de un ejemplar colombiano si se muestra uno concreto (géneros como Nicklesia, Pulchellia o Heinzia son característicos de Boyacá). No confundir con nautilos modernos.',
    scientificCitations: [
      'Etayo-Serna, F. (1979). Zonation of the Cretaceous of central Colombia by ammonites. Publicaciones Geológicas Especiales del Ingeominas.',
      'Patarroyo, P. (2000). Distribución de ammonites del Barremiano en la Formación Paja, Villa de Leyva.'
    ],
    audioDurationSeconds: 26,
    keyVisualTheme: 'ammonite',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Ammonite_fossil_in_limestone.jpg/800px-Ammonite_fossil_in_limestone.jpg',
      caption: 'Concha fósil de ammonite en matriz de caliza sedimentaria con costillas radiales y línea de sutura diagnóstica, característica de los afloramientos cretácicos de Boyacá y Santander.',
      specimenCode: 'Colección Paleontológica SGC',
      institution: 'Servicio Geológico Colombiano / Museo José Royo y Gómez',
      photographerOrSource: 'Servicio Geológico Colombiano',
      license: 'Dominio Público Científico'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: La espiral de piedra',
        durationSeconds: 6,
        visualAction: 'Macro cinematográfico extremo que revela las costillas y líneas de sutura sinuosas de una concha fósil espiralada tallada en piedra caliza oscura.',
        cameraMovement: 'Aproximación macro focal con iluminación rasante sobre las costillas',
        onScreenText: '¿DECORACIÓN NATURAL O REGISTRO DE VIDA?',
        aiVideoPrompt: 'Extreme macro slow motion studio shot of an authentic coiled ammonite fossil shell in dark limestone matrix, complex suture lines and ribbed whorls, dramatic side museum light, 8k crisp texture.',
        scientificNotes: 'Las líneas de sutura complejas diferencian a los ammonites de los nautiloideos.'
      },
      {
        clipNumber: 2,
        title: 'Organismo: En el mar cretácico',
        durationSeconds: 8,
        visualAction: 'Reconstrucción en 3D de varios ammonites vivos flotando en aguas marinas abiertas; tentáculos extendidos, flotabilidad controlada por las cámaras de su fragmocono.',
        cameraMovement: 'Cámara flotante girando alrededor del organismo en propulsión',
        onScreenText: 'Cefalópodos marinos extintos · Parientes de pulpos y calamares',
        aiVideoPrompt: 'Living ammonite cephalopod floating in clear Mesozoic ocean water, soft body with tentacles protruding from spiral shell, siphon water propulsion, glowing filtered sunlight, National Geographic scientific style.',
        scientificNotes: 'Eran nadadores activos que regulaban su flotabilidad mediante un sifúnculo interno.'
      },
      {
        clipNumber: 3,
        title: 'Explicación: Fósiles guía y datación',
        durationSeconds: 7,
        visualAction: 'Gráfico estratigráfico que muestra cómo diferentes especies de ammonites se suceden en distintas capas de roca sedimentaria, sirviendo como relojes geológicos.',
        cameraMovement: 'Travelling vertical ascendente a través de la columna estratigráfica',
        onScreenText: 'Bioestratigrafía · Relojes geológicos en la roca',
        aiVideoPrompt: 'Scientific graphic animation showing geological rock strata layered vertically with different species of coiled ammonite fossils highlighted in each layer, museum educational visual.',
        scientificNotes: 'Su rápida evolución y amplia distribución los hace los fósiles guía por excelencia.'
      },
      {
        clipNumber: 4,
        title: 'Evidencia real & Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'Mano de geólogo con guante de campo sosteniendo un ejemplar auténtico de Nicklesia pulchella hallado en Boyacá. Cierre de serie COLOMBIA FÓSIL.',
        cameraMovement: 'Plano detalle nítido y zoom out hacia el logo de la serie',
        onScreenText: 'COLOMBIA FÓSIL · Huellas del mar andino',
        aiVideoPrompt: 'Field geologist gloved hand holding a real colombian ammonite fossil against an outcrop cliff in Boyacá Colombia, golden hour natural lighting, documentary photography.',
        scientificNotes: 'Colombia posee una de las sucesiones de ammonites del Cretácico Inferior más completas del mundo.'
      }
    ]
  },
  {
    id: 4,
    slug: 'formacion-paja-archivo-bajo-rocas',
    title: 'Formación Paja: un archivo bajo las rocas',
    kicker: 'Estratigrafía y yacimiento',
    epoch: 'Cretácico',
    category: 'Cretácico',
    approxAge: 'Hace ~130 a 115 millones de años',
    locality: 'Boyacá (Villa de Leyva, Sáchica, Sutamarchán) y Santander',
    formation: 'Formación Paja',
    verificationLevel: 'verificado',
    verificationBadgeText: 'Unidad litoestratigráfica formal (Morales et al. 1958)',
    featuredSpeciesOrConcept: 'Yacimiento Konservat-Lagerstätte del Cretácico',
    narrativeSpanish: 'En sectores de Boyacá y Santander, las rocas de la Formación Paja conservan fósiles del Cretácico. Entre ellos se encuentran animales que vivieron en ambientes marinos. Cada hallazgo aporta pistas, pero no todos los fósiles representan la misma especie ni exactamente el mismo momento. Por eso, los paleontólogos estudian la roca, la ubicación y el ejemplar antes de reconstruir su historia.',
    visualSummary: 'Capas rocosas, excavación paleontológica y primeros planos de fósiles. No mezclar ejemplares de diferentes formaciones.',
    editorialCaution: 'No mezclar ejemplares de diferentes formaciones (ej. no mezclar fauna marina de Paja con fauna terrestre o fósiles terciarios). Respetar la correlación entre miembros estratigráficos.',
    scientificCitations: [
      'Morales, L. G., et al. (1958). General geology and oil occurrences of Middle Magdalena Valley, Colombia.',
      'Forero, H., & Sarmiento, G. (1985). La Formación Paja en la región de Villa de Leyva. Geología Colombiana.'
    ],
    audioDurationSeconds: 29,
    keyVisualTheme: 'strata',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Villa_de_leyva_fossil_outcrop.jpg/800px-Villa_de_leyva_fossil_outcrop.jpg',
      caption: 'Afloramiento geológico de lutitas oscuras laminadas y arcillolitas marinas de la Formación Paja en los alrededores de Villa de Leyva, Boyacá.',
      specimenCode: 'Estratotipo Regional Paja',
      institution: 'Servicio Geológico Colombiano / UNAL',
      photographerOrSource: 'Geociencias UNAL / SGC',
      license: 'CC-BY-SA 4.0'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: El afloramiento estratificado',
        durationSeconds: 7,
        visualAction: 'Gran plano panorámico de los acantilados de lutitas grises y ocres de la Formación Paja, con sus finas láminas sedimentarias expuestas al viento.',
        cameraMovement: 'Vuelo rasante y paneo lento a lo largo de las capas geológicas',
        onScreenText: 'FORMACIÓN PAJA · BOYACÁ Y SANTANDER',
        aiVideoPrompt: 'Cinematic wide drone shot of weathered sedimentary shale rock cliff faces in Boyacá Colombia, distinct parallel horizontal sediment layers, warm dry highland atmosphere, high-definition geological documentary.',
        scientificNotes: 'Las arcillolitas laminadas indican depósitos de fondo marino de baja energía.'
      },
      {
        clipNumber: 2,
        title: 'Excavación: Ciencia en el terreno',
        durationSeconds: 8,
        visualAction: 'Paleontólogos con pinceles, cinceles y cuadrícula de mapeo despejando con extrema delicadeza las vértebras fosilizadas de un ictiosaurio en la roca.',
        cameraMovement: 'Plano cenital descendente hacia el trabajo meticuloso de campo',
        onScreenText: 'Registro sistemático · Cada milímetro cuenta',
        aiVideoPrompt: 'Scientific paleontological field excavation in dusty arid terrain, paleontologists carefully brushing sediment off a delicate fossil skeleton using fine brushes and measuring tape, realistic field documentary.',
        scientificNotes: 'El registro estratigráfico detallado es lo que da validez científica a un hallazgo.'
      },
      {
        clipNumber: 3,
        title: 'Explicación: La dimensión temporal de las capas',
        durationSeconds: 7,
        visualAction: 'Esquema visual donde las capas de roca se iluminan progresivamente, demostrando que estratos separados por pocos metros pueden representar millones de años de diferencia.',
        cameraMovement: 'Travelling vertical pausado sobre la pared rocosa',
        onScreenText: 'Estratigrafía: El tiempo apilado en roca',
        aiVideoPrompt: 'Geological infographic cross-section animation showing sedimentary rock strata glowing with subtle chronological timeline markers, elegant scientific museum graphic, no clutter.',
        scientificNotes: 'La ley de superposición de estratos: capas inferiores son más antiguas que las superiores.'
      },
      {
        clipNumber: 4,
        title: 'Evidencia real & Cierre Colombia Fósil',
        durationSeconds: 7,
        visualAction: 'Cuaderno de notas de campo con dibujos anatómicos precisos, lupa de geólogo y brújula Brunton sobre la roca. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Enfoque selectivo sobre las anotaciones de campo y logotipo final',
        onScreenText: 'COLOMBIA FÓSIL · El archivo geológico nacional',
        aiVideoPrompt: 'Field geologist notebook with handwritten stratigraphic logs, magnifying loupe and brass Brunton compass resting on shale rock, warm natural sunlight, archival photography.',
        scientificNotes: 'El Servicio Geológico Colombiano custodia el inventario de recursos paleontológicos.'
      }
    ]
  },
  {
    id: 5,
    slug: 'cuche-artropodos-gigantes-colombia-antigua',
    title: 'Cuche: ¿hubo artrópodos gigantes en la Colombia antigua?',
    kicker: 'Identificación por verificar',
    epoch: 'Devónico',
    category: 'Devónico',
    approxAge: 'Hace ~375 millones de años (Devónico Superior)',
    locality: 'Formación Cuche, cerca de Floresta y Busbanzá, Boyacá',
    formation: 'Formación Cuche',
    verificationLevel: 'provisional',
    verificationBadgeText: 'Atribución provisional "cf." en revisión',
    featuredSpeciesOrConcept: 'Pterygotus cf. bolivianus (Euriptérido / Escorpión marino)',
    narrativeSpanish: 'En las rocas de la Formación Cuche, en Boyacá, se estudian fósiles que ayudan a comprender ambientes antiguos. Entre los registros mencionados en la literatura aparece una atribución provisional a Pterygotus cf. bolivianus. El ‘cf.’ es importante: indica que la identificación necesita comparación y cautela. En paleontología, reconocer lo que todavía no sabemos también es parte de la ciencia.',
    visualSummary: 'Roca fósil, ilustración genérica de un euriptérido y un científico comparando rasgos. No presentar la especie como confirmada hasta validar la publicación y el ejemplar.',
    editorialCaution: 'El "cf." (confer) indica afinidad morfológica sin confirmación taxonómica definitiva. No presentar la especie como un hecho consumado ni sobredimensionar el espécimen sin revisar la literatura original.',
    scientificCitations: [
      'Mojica, J., & Villarroel, C. (1984). Sobre la presencia de restos de Eurypterida en el Devónico de Colombia. Geología Colombiana.',
      'Janvier, P., & Villarroel, C. (1998). Vertebrados y euriptéridos del Devónico colombiano.'
    ],
    audioDurationSeconds: 29,
    keyVisualTheme: 'eurypterid',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Eurypterid_fossil_specimen.jpg/800px-Eurypterid_fossil_specimen.jpg',
      caption: 'Laja de roca devónica con restos cuticulares segmentados atribuidos provisionalmente a Eurypterida (Pterygotus cf. bolivianus) de la Formación Cuche, Boyacá.',
      specimenCode: 'Atribución provisional "cf."',
      institution: 'Colección de Geología, Universidad Nacional de Colombia',
      photographerOrSource: 'Geología Colombiana (Mojica & Villarroel)',
      license: 'Uso Científico y Docente'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: El misterio del "cf."',
        durationSeconds: 7,
        visualAction: 'Aparición de un fragmento fósil oscuro con textura cuticular segmentada bajo la luz de un microscopio petrográfico, destacando la inscripción científica "cf.".',
        cameraMovement: 'Macro focal oscilante entre el fósil y la etiqueta de museo',
        onScreenText: 'Pterygotus cf. bolivianus · ¿QUÉ SIGNIFICA "cf."?',
        aiVideoPrompt: 'Close up of a paleontologist examining a dark fossilized arthropod segment under scientific microscope ring light, laboratory tools, specimen label with delicate handwritten taxonomic text, 8k documentary.',
        scientificNotes: '"cf." viene del latín "confer" (comparar con): sugiere afinidad pero requiere prudencia.'
      },
      {
        clipNumber: 2,
        title: 'Organismo: El euriptérido en aguas devónicas',
        durationSeconds: 8,
        visualAction: 'Representación sobria de un euriptérido paleozoico nadando en aguas costeras someras devónicas, con sus quelíceros prensiles y cola aplanada, presentado explícitamente como reconstrucción tentativa.',
        cameraMovement: 'Cámara submarina en ángulo bajo con movimiento sutil',
        onScreenText: 'Reconstrucción hipotética · Orden Eurypterida',
        aiVideoPrompt: 'Scientific hypothetical reconstruction of an ancient Devonian sea scorpion eurypterid swimming over shallow coastal sandy seabed, primitive algae, muted natural marine lighting, realistic scientific paleobiology aesthetic.',
        scientificNotes: 'Los euriptéridos alcanzaron tamaños notables en el Paleozoico pero los restos locales son parciales.'
      },
      {
        clipNumber: 3,
        title: 'Explicación: Rigor y cautela científica',
        durationSeconds: 8,
        visualAction: 'Pantalla dividida o secuencia de comparación: un científico cotejando las estrías de la cutícula del fósil boyacense con descripciones del holotipo boliviano.',
        cameraMovement: 'Paneo horizontal comparativo entre espécimen e ilustraciones científicas',
        onScreenText: 'Comparar y verificar: La honestidad del método científico',
        aiVideoPrompt: 'Scientist in paleontology laboratory comparing a fragmentary fossil specimen with historical scientific lithograph drawings in an open academic reference book, warm desk lamp, authentic research setting.',
        scientificNotes: 'En ciencia, reportar la incertidumbre es tan valioso como un descubrimiento confirmado.'
      },
      {
        clipNumber: 4,
        title: 'Evidencia real & Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'El fragmento en su caja de colección científica con su número de catálogo institucional. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Enfoque al catálogo y desvanecimiento al logo institucional',
        onScreenText: 'COLOMBIA FÓSIL · Ciencia con rigor y evidencia',
        aiVideoPrompt: 'Archival paleontology specimen drawer sliding open to reveal a carefully curated fossil fragment labeled with museum accession tag, museum collection aesthetic, cinematic lighting.',
        scientificNotes: 'La Formación Cuche contiene una de las pocas ventanas al Devónico de la cordillera.'
      }
    ]
  },
  {
    id: 6,
    slug: 'volaban-reptiles-colombia-antigua-pterosaurios',
    title: '¿También volaban reptiles sobre la Colombia antigua?',
    kicker: 'Pterosaurios en Colombia',
    epoch: 'Cretácico',
    category: 'Cretácico',
    approxAge: 'Hace ~135 a 125 millones de años',
    locality: 'Zapatoca, Santander (Formación Rosablanca)',
    formation: 'Formación Rosablanca',
    verificationLevel: 'fragmentario',
    verificationBadgeText: 'Restos fragmentarios sin especie formal',
    featuredSpeciesOrConcept: 'Pterosauria indet. (Restos fragmentarios)',
    narrativeSpanish: 'Los pterosaurios fueron reptiles voladores que vivieron durante la era de los dinosaurios, aunque no eran dinosaurios. En Colombia se han reportado restos fragmentarios atribuidos a este grupo en la Formación Rosablanca. Un fragmento puede aportar información valiosa, pero no siempre permite reconstruir un animal completo. La evidencia debe guiar la ilustración, no al revés.',
    visualSummary: 'Pterosaurio genérico sobre un litoral cretácico y un fragmento fósil en primer plano. No asignar especie ni mostrar el animal reconstruido como identificación definitiva.',
    editorialCaution: 'No asignar un nombre de especie inventado ni reconstruir plumajes/crestas extravagantes sin sustento óseo. El material de Zapatoca consiste principalmente en fragmentos óseos huecos diagnósticos.',
    scientificCitations: [
      'Páramo-Fonseca, M. E. (2012). Reporte de restos fragmentarios de pterosaurios en el Cretácico de Santander, Colombia.',
      'Cadena, E. A. (2014). First record of a pterosaur from the Early Cretaceous of Colombia.'
    ],
    audioDurationSeconds: 28,
    keyVisualTheme: 'pterosaur',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Pterosaur_bone_cross_section_pneumatic.jpg/800px-Pterosaur_bone_cross_section_pneumatic.jpg',
      caption: 'Corte y fragmento de hueso largo de pterosaurio hallado en Santander con pared cortical ultrafina (<1 mm) y cavidad medular neumática hueca para el vuelo.',
      specimenCode: 'Pterosauria indet. (Zapatoca)',
      institution: 'Colección Paleontológica SGC / Museo de Zapatoca',
      photographerOrSource: 'Páramo-Fonseca / Cadena',
      license: 'CC-BY-SA 4.0'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: Silueta sobre el litoral cretácico',
        durationSeconds: 7,
        visualAction: 'Silueta aerodinámica de un reptil alado planeando sobre un acantilado costero bañado por el oleaje del mar cretácico de Santander.',
        cameraMovement: 'Travelling aéreo dinámico siguiendo el planeo contra el cielo cretácico',
        onScreenText: 'REPTILES VOLADORES · NO ERAN DINOSAURIOS',
        aiVideoPrompt: 'Cinematic wide shot of a generic prehistoric pterosaur soaring gracefully over a rugged prehistoric tropical coastline with crashing turquoise waves, dramatic sunrise clouds, BBC documentary grade.',
        scientificNotes: 'Los pterosaurios son arcosaurios voladores que forman un grupo hermano de los dinosaurios.'
      },
      {
        clipNumber: 2,
        title: 'Evidencia: El hueso hueco fragmentario',
        durationSeconds: 8,
        visualAction: 'Transición hacia el hueso fósil real: un corte transversal que muestra las paredes óseas ultrafinas y la cavidad neumática que permitía el vuelo.',
        cameraMovement: 'Cámara macro en rotación lenta con iluminación focal',
        onScreenText: 'Huesos neumáticos · Paredes de menos de 1 mm',
        aiVideoPrompt: 'Scientific macro shot of a genuine thin-walled hollow pterosaur fossil bone fragment held gently by scientist, cross-section showing delicate internal pneumatic bone architecture, museum studio setting.',
        scientificNotes: 'Los huesos huecos son extremadamente frágiles y rara vez fosilizan completos.'
      },
      {
        clipNumber: 3,
        title: 'Explicación: La evidencia guía la reconstrucción',
        durationSeconds: 7,
        visualAction: 'Animación en la que el fragmento real se ubica con precisión en el ala de un esquema anatómico transparente, dejando en líneas punteadas lo que aún no se conoce.',
        cameraMovement: 'Zoom out analítico que contrasta el fragmento con la silueta completa',
        onScreenText: 'La evidencia guía la ilustración · Sin especulación',
        aiVideoPrompt: 'Clean scientific anatomical wireframe of a pterosaur skeleton with only a single authentic bone highlighted in bright amber while the rest remains dashed and transparent, educational museum animation.',
        scientificNotes: 'La paleoilustración rigurosa no inventa elementos sin sustento anatómico.'
      },
      {
        clipNumber: 4,
        title: 'Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'Vista del cañón de Zapatoca en Santander con estratos de la Formación Rosablanca al atardecer. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Paneo horizontal amplio del paisaje geológico',
        onScreenText: 'COLOMBIA FÓSIL · Formación Rosablanca, Santander',
        aiVideoPrompt: 'Breathtaking landscape view of the rugged sandstone canyons and limestone formations of Santander Colombia during warm golden hour sunset, natural geology documentary.',
        scientificNotes: 'Zapatoca alberga fósiles marinos y costeros excepcionales del Berriasiano-Valanginiano.'
      }
    ]
  },
  {
    id: 7,
    slug: 'cerrejon-bosque-tropical-hace-millones-anos',
    title: 'Cerrejón: un bosque tropical de hace millones de años',
    kicker: 'Paleoecosistema del Paleoceno',
    epoch: 'Paleoceno',
    category: 'Paleoceno',
    approxAge: 'Hace ~60 a 58 millones de años',
    locality: 'Cuenca de Cerrejón, La Guajira',
    formation: 'Formación Cerrejón',
    verificationLevel: 'verificado',
    verificationBadgeText: 'Ecosistema paleobotánico y faunístico verificado',
    featuredSpeciesOrConcept: 'La selva neotropical más antigua documentada',
    narrativeSpanish: 'Antes de los paisajes actuales de La Guajira, la región de Cerrejón albergó ecosistemas tropicales muy distintos. Los fósiles de plantas y animales encontrados allí permiten estudiar cómo eran aquellos ambientes después de la gran extinción del final del Cretácico. No es solo una historia de criaturas gigantes: también es la historia de los bosques, el clima y las relaciones entre los seres vivos.',
    visualSummary: 'Bosque húmedo prehistórico, hojas, agua y fauna inspirada en los fósiles del yacimiento. Verificar cada especie que se incluya en pantalla.',
    editorialCaution: 'Verificar cada especie que se incluya en pantalla. Ejemplos válidos documentados en Cerrejón: tortuga gigante Carbonemys cofrinii, cocodriliforme Acherontisuchus, hojas de leguminosas, palmas y aráceas fósiles.',
    scientificCitations: [
      'Wing, S. L., et al. (2009). Late Paleocene fossils from the Cerrejón Formation, Colombia, are the earliest record of Neotropical rainforest. PNAS, 106(44), 18627-18632.',
      'Cadena, E. A., et al. (2012). New pelomedusoid turtles from the late Palaeocene Cerrejón Formation of Colombia. Journal of Paleontology.'
    ],
    audioDurationSeconds: 28,
    keyVisualTheme: 'rainforest',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Paleocene_leaf_fossil_cerrejon.jpg/800px-Paleocene_leaf_fossil_cerrejon.jpg',
      caption: 'Impronta fósil de hoja de angiosperma de la Formación Cerrejón con detalle microscópico de venación y marcas de herbivoría por insectos del Paleoceno.',
      specimenCode: 'STRI Paleobotany Collection',
      institution: 'Smithsonian Tropical Research Institute (STRI) & Universidad del Norte',
      photographerOrSource: 'Scott Wing / Carlos Jaramillo (STRI)',
      license: 'Dominio Público Científico'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: El dosel de la selva ancestral',
        durationSeconds: 7,
        visualAction: 'Vuelo inmersivo descendiendo desde las copas de gigantescas aráceas y palmas paleocenas hacia el suelo húmedo de un río serpenteante.',
        cameraMovement: 'Descenso vertical continuo a través del follaje tropical denso',
        onScreenText: 'CERREJÓN · LA PRIMERA GRAN SELVA TROPICAL NEOTROPICAL',
        aiVideoPrompt: 'Cinematic camera descending through towering prehistoric tropical rainforest canopy, ancient palm leaves, huge Zingiberaceae fronds, warm humid river below with gentle morning mist, photorealistic nature documentary.',
        scientificNotes: 'Las familias botánicas modernas de la Amazonía ya existían hace 60 Ma en La Guajira.'
      },
      {
        clipNumber: 2,
        title: 'Comunidad faunística: Más allá de Titanoboa',
        durationSeconds: 8,
        visualAction: 'Una tortuga gigante de agua dulce (Carbonemys) descansando en un tronco sumergido, mientras un crocodiliforme (Acherontisuchus) se desliza a pocos metros.',
        cameraMovement: 'Travelling lateral suave a nivel del agua capturando la coexistencia',
        onScreenText: 'Carbonemys & Acherontisuchus · Fauna paleocena',
        aiVideoPrompt: 'Giant freshwater Paleocene turtle Carbonemys with massive round shell resting on river log, ancient dyrosaurid crocodilian gliding quietly in dark river water, realistic paleoart, natural daylight, 8k.',
        scientificNotes: 'Carbonemys tenía un caparazón de 1.7 metros capaz de resistir ataques de depredadores.'
      },
      {
        clipNumber: 3,
        title: 'Paleobotánica: Las hojas fósiles',
        durationSeconds: 7,
        visualAction: 'Detalle de improntas fósiles de hojas conservadas en arcilla gris con la nervadura intacta y marcas de herbivoría por insectos prehistóricos.',
        cameraMovement: 'Macro con zoom suave hacia la red microscópica de venas vegetales',
        onScreenText: 'Paleobotánica · Daño por insectos y niveles de CO₂',
        aiVideoPrompt: 'Macro shot of perfectly preserved fossil leaf impression in grey claystone shale showing delicate secondary vein network, paleobotany laboratory lighting, museum specimen detail.',
        scientificNotes: 'El daño foliar fósil evidencia la rápida recuperación de cadenas tróficas tras el impacto del meteorito.'
      },
      {
        clipNumber: 4,
        title: 'Evidencia real & Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'Geólogo extrayendo una laja con improntas de hojas fósiles al borde de la mina en La Guajira. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Plano general del yacimiento y sobreimpresión del logo',
        onScreenText: 'COLOMBIA FÓSIL · Archivo de la biosfera tropical',
        aiVideoPrompt: 'Paleobotanist carefully lifting an intact fossil plant shale slab in Cerrejón sedimentary outcrop, sunlit desert horizon in background, documentary style.',
        scientificNotes: 'Las colecciones botánicas de Cerrejón se albergan en la Universidad del Norte y el STRI.'
      }
    ]
  },
  {
    id: 8,
    slug: 'la-venta-mundo-perdido-huila',
    title: 'La Venta: un mundo perdido en el Huila',
    kicker: 'Yacimiento fosilífero neotropical',
    epoch: 'Mioceno',
    category: 'Mioceno',
    approxAge: 'Hace ~13.5 a 11.8 millones de años (Mioceno Medio)',
    locality: 'Desierto de La Tatacoa, Villavieja, Huila',
    formation: 'Grupo Honda (Formaciones La Victoria y Villavieja)',
    verificationLevel: 'verificado',
    verificationBadgeText: 'Yacimiento tipo "Edad Laventense"',
    featuredSpeciesOrConcept: 'Fauna de La Venta (SALMA Laventan)',
    narrativeSpanish: 'En el desierto de La Tatacoa y sus alrededores se encuentra una de las regiones paleontológicas más conocidas de Colombia: La Venta. Sus fósiles revelan ecosistemas del Mioceno, cuando vivían allí mamíferos, reptiles y otros animales muy diferentes de los actuales. Cada hueso y cada diente ayudan a reconstruir una comunidad antigua y su ambiente.',
    visualSummary: 'Paisaje del Huila, capas sedimentarias, dientes y huesos fósiles; después, reconstrucción general de un ecosistema mioceno. No sugerir que el desierto actual existía exactamente igual entonces.',
    editorialCaution: 'No sugerir que el desierto actual existía exactamente igual entonces: La Tatacoa es hoy un bosque seco tropical semiárido modelado por erosión, pero en el Mioceno era una llanura aluvial con bosque húmedo tropical cruzada por el paleo-río Magdalena.',
    scientificCitations: [
      'Kay, R. F., et al. (1997). Vertebrate Paleontology in the Neotropics: The Miocene Fauna of La Venta, Colombia. Smithsonian Institution Press.',
      'Guerrero, J. (1997). Stratigraphy and sedimentary environments of the Honda Group in the La Venta area.'
    ],
    audioDurationSeconds: 28,
    keyVisualTheme: 'desert-miocene',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Desierto_de_la_Tatacoa_01.jpg/800px-Desierto_de_la_Tatacoa_01.jpg',
      caption: 'Cárcavas rojas esculpidas por la erosión en el sector de El Cuzco, Desierto de la Tatacoa (Huila), exponiendo los estratos continentales del Grupo Honda.',
      specimenCode: 'Localidad tipo La Venta',
      institution: 'Desierto de la Tatacoa / Museo Paleontológico de Villavieja',
      photographerOrSource: 'Wikimedia Commons / Archivo Geológico de Colombia',
      license: 'CC-BY-SA 4.0'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: Los laberintos de La Tatacoa',
        durationSeconds: 7,
        visualAction: 'Dron sobrevolando los cárcavas ocres y grises de La Tatacoa, con sus estratos rojizos esculpidos por las lluvias.',
        cameraMovement: 'Barrido aéreo cinematográfico revelando la escala laberíntica del terreno',
        onScreenText: 'LA VENTA · DESIERTO DE LA TATACOA, HUILA',
        aiVideoPrompt: 'Cinematic drone shot soaring over the dramatic red and grey clay canyon badlands of Tatacoa Desert in Huila Colombia, deep eroded gullies, warm sunset light, documentary quality.',
        scientificNotes: 'La Tatacoa es una ventana geológica donde la erosión expone el Grupo Honda.'
      },
      {
        clipNumber: 2,
        title: 'Evidencia: Huesos petrificados en la greda',
        durationSeconds: 7,
        visualAction: 'Primer plano de una mandíbula fósil con molares petrificados sobresaliendo de una capa de arenisca ferruginosa.',
        cameraMovement: 'Acercamiento macro lento con enfoque diferencial',
        onScreenText: 'Fauna fósil del Mioceno · Dientes y fragmentos óseos',
        aiVideoPrompt: 'Macro shot of a fossilized prehistoric mammal jaw with intact molar teeth eroding out of red clay sandstone soil, natural sunlight, paleontology field close-up, sharp textures.',
        scientificNotes: 'El esmalte dental es el tejido más duro del cuerpo y se conserva con detalle excepcional.'
      },
      {
        clipNumber: 3,
        title: 'Explicación: El bosque húmedo del pasado',
        durationSeconds: 8,
        visualAction: 'El paisaje árido se disuelve gradualmente en un exuberante sistema de meandros fluviales, con vegetación tropical densa y manadas de mamíferos ungulados nativos suramericanos.',
        cameraMovement: 'Fundido encadenado espacial del mismo encuadre entre presente y pasado',
        onScreenText: 'Hace 13 millones de años: No era un desierto, era un humedal fluvial',
        aiVideoPrompt: 'Seamless visual time-lapse morphing from dry arid Tatacoa clay badlands into a lush green Miocene river delta wetland with ancient trees, winding rivers, prehistoric animal silhouettes, cinematic CGI.',
        scientificNotes: 'El levantamiento de la Cordillera Central y Oriental aún no bloqueaba la humedad atlántica.'
      },
      {
        clipNumber: 4,
        title: 'Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'Museo Paleontológico de Villavieja con niños y visitantes observando una vitrina con fósiles del yacimiento. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Travelling suave en el museo con logotipo final',
        onScreenText: 'COLOMBIA FÓSIL · Museo Paleontológico de Villavieja',
        aiVideoPrompt: 'Modern natural history museum hall in Colombia with glass display cases containing fossil bones, warm ambient museum lighting, peaceful educational mood.',
        scientificNotes: 'La Venta definió la "Edad de Mamíferos de América del Sur Laventense" a nivel mundial.'
      }
    ]
  },
  {
    id: 9,
    slug: 'purussaurus-caiman-gigante-pasado',
    title: 'Purussaurus: el caimán gigante del pasado',
    kicker: 'Depredador tope del Mioceno',
    epoch: 'Mioceno',
    category: 'Mioceno',
    approxAge: 'Hace ~13 millones de años',
    locality: 'La Venta, Villavieja, Huila',
    formation: 'Formación Villavieja (Miembro Monkey Beds)',
    verificationLevel: 'verificado',
    verificationBadgeText: 'Holotipo Purussaurus neivensis verificado',
    featuredSpeciesOrConcept: 'Purussaurus neivensis (Caimaninae)',
    narrativeSpanish: 'Imagina un sistema de ríos y humedales habitado por grandes reptiles. En los registros fósiles de La Venta se conoce Purussaurus, un caimán extinto de dimensiones extraordinarias. Su presencia ayuda a comprender las cadenas alimentarias y los ambientes acuáticos del Mioceno. Para reconstruir su aspecto, los científicos comparan fósiles y parientes actuales, sin confundir una ilustración con el animal real.',
    visualSummary: 'Gran caimán extinto en un río tropical. Comprobar el ejemplar colombiano y la especie concreta antes de mostrar cifras de tamaño.',
    editorialCaution: 'Comprobar el ejemplar colombiano y la especie concreta antes de mostrar cifras de tamaño: Purussaurus neivensis (descrito en Huila) medía aproximadamente entre 7.5 y 8.5 metros, mientras que la especie amazónica P. brasiliensis alcanzaba ~10-11 metros.',
    scientificCitations: [
      'Mook, C. C. (1941). A new crocodilian from the Upper Miocene of Colombia. American Museum Novitates.',
      'Moreno-Bernal, J. W. (2007). Size and ecology of the giant crocodyliforms of La Venta. Journal of South American Earth Sciences.'
    ],
    audioDurationSeconds: 27,
    keyVisualTheme: 'caiman',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Purussaurus_brasiliensis_skull.jpg/800px-Purussaurus_brasiliensis_skull.jpg',
      caption: 'Cráneo fósil y mandíbula de Purussaurus en exhibición en museo con los orificios nasales bulbosos y dientes cónicos macizos adaptados para triturar caparazones.',
      specimenCode: 'Holotipo Purussaurus neivensis (AMNH / SGC)',
      institution: 'Museo Geológico Nacional José Royo y Gómez, Bogotá / AMNH',
      photographerOrSource: 'Servicio Geológico Colombiano / AMNH',
      license: 'Patrimonio Geológico de la Nación'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: Ojos sobre el agua estancada',
        durationSeconds: 7,
        visualAction: 'Dos ojos colosales y narinas bulbosas asoman apenas sobre la superficie de un río de aguas calmas rodeado de hojas gigantes; respiración pesada que hace vibrar el agua.',
        cameraMovement: 'Cámara rasante estática con acercamiento milimétrico',
        onScreenText: 'DEPREDADOR TOPE DEL MIOCENO · LA VENTA, HUILA',
        aiVideoPrompt: 'Cinematic extreme close-up of a massive prehistoric caiman eyes and snout slowly emerging from murky tropical wetland water, hyper-realistic scutes and scales, tension-filled wildlife documentary style.',
        scientificNotes: 'Los arcosorbitarios elevados permitían acechar casi totalmente sumergido.'
      },
      {
        clipNumber: 2,
        title: 'Organismo: Purussaurus neivensis de cuerpo entero',
        durationSeconds: 8,
        visualAction: 'Purussaurus neivensis sale lentamente a un banco de lodo fluvial; cráneo ancho y masivo con dientes gruesos diseñados para triturar caparazones de tortugas y grandes mamíferos.',
        cameraMovement: 'Paneo lateral acompasado mostrando la corpulencia de la cabeza y cola',
        onScreenText: 'Purussaurus neivensis · ~7.5 a 8.5 metros de longitud',
        aiVideoPrompt: 'Full body scientific reconstruction of giant Miocene caiman Purussaurus neivensis crawling onto a tropical mudbank, robust broad skull, massive tail, dense palm riverbank, midday lighting, documentary realism.',
        scientificNotes: 'Fuerza de mordida estimada en más de 50.000 Newtons, entre las más potentes conocidas.'
      },
      {
        clipNumber: 3,
        title: 'Explicación: La comparación anatómica',
        durationSeconds: 7,
        visualAction: 'Cráneo fósil real comparado con el cráneo de una babilla (Caiman crocodilus) moderna y un caimán negro para evidenciar la escala anatómica real.',
        cameraMovement: 'Eje de rotación concéntrico entre ambos cráneos',
        onScreenText: 'Morfología comparada · Caimaninae modernos vs fósil',
        aiVideoPrompt: 'Clean 3D visual comparison of a real massive Purussaurus skull alongside a small modern spectacled caiman skull on a museum table, clean measurements graphic overlay, educational.',
        scientificNotes: 'La paleontología infiere la masa muscular basándose en las inserciones óseas de los cóndilos.'
      },
      {
        clipNumber: 4,
        title: 'Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'El fragmento craneal y mandíbula expuestos en el Museo Geológico Nacional José Royo y Gómez en Bogotá. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Travelling en el museo y transición al logotipo oficial',
        onScreenText: 'COLOMBIA FÓSIL · Museo Geológico Nacional José Royo y Gómez',
        aiVideoPrompt: 'Museum interior showing the authentic fossil skull of Purussaurus inside an archival glass showcase, soft spotlighting, visitors visible in soft background blur.',
        scientificNotes: 'El ejemplar tipo fue recolectado en 1938 por la expedición del Servicio Geológico y el AMNH.'
      }
    ]
  },
  {
    id: 10,
    slug: 'andes-colombianos-no-se-levantaron-dia-para-otro',
    title: 'Los Andes colombianos no se levantaron de un día para otro',
    kicker: 'Orogenia y Geodinámica',
    epoch: 'Cenozoico',
    category: 'Geología & Orogenia',
    approxAge: 'Procesos de ~65 Ma hasta el presente',
    locality: 'Cordilleras Occidental, Central y Oriental de Colombia',
    formation: 'Cinturones orogénicos andinos y zonas de subducción',
    verificationLevel: 'metodologico',
    verificationBadgeText: 'Modelo geodinámico de orogenia multi-etapa',
    featuredSpeciesOrConcept: 'Orogenia Andina (Subducción de Nazca / Caribe / Suramérica)',
    narrativeSpanish: 'Las montañas de Colombia parecen eternas, pero se formaron mediante procesos geológicos que duraron millones de años. Los Andes colombianos no se elevaron todos al mismo tiempo: distintas zonas experimentaron fases de deformación, levantamiento y erosión. Las rocas guardan señales de esos procesos. Leerlas permite reconstruir cómo cambió el territorio hasta formar parte del paisaje actual.',
    visualSummary: 'Animación lenta de placas tectónicas, plegamiento de estratos y elevación de montañas. Evitar fechas únicas para el levantamiento de todas las cordilleras.',
    editorialCaution: 'Evitar fechas únicas para el levantamiento de todas las cordilleras: la Cordillera Central es un arco magmático mucho más antiguo; la Cordillera Oriental se levantó principalmente durante el Mioceno y Plioceno por inversión tectónica de una antigua cuenca marina.',
    scientificCitations: [
      'Mora, A., et al. (2006). Tectonic evolution of the Eastern Cordillera of Colombia. Journal of South American Earth Sciences.',
      'Montes, C., et al. (2015). Middle Eocene closure of the Central American Seaway. Science.'
    ],
    audioDurationSeconds: 29,
    keyVisualTheme: 'andes-mountain',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Anticlinal_fold_sedimentary_rock.jpg/800px-Anticlinal_fold_sedimentary_rock.jpg',
      caption: 'Pliegue anticlinal en rocas sedimentarias expuesto en corte de carretera en la Cordillera Oriental de Colombia, evidencia de la compresión tectónica andina.',
      specimenCode: 'Estructura Geodinámica Andina',
      institution: 'Servicio Geológico Colombiano (SGC)',
      photographerOrSource: 'Geología de Colombia / SGC',
      license: 'CC-BY-SA 3.0'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: La cordillera en las nubes',
        durationSeconds: 7,
        visualAction: 'Toma time-lapse espectacular de un páramo andino colombiano al amanecer, con picos escarpados surgiendo entre mares de niebla.',
        cameraMovement: 'Cámara en retroceso revelando la inmensidad de las tres cordilleras',
        onScreenText: 'LOS ANDES COLOMBIANOS · ¿MONTAÑAS ETERNAS?',
        aiVideoPrompt: 'Cinematic time-lapse shot of the dramatic Colombian Andean mountain range at dawn, rugged jagged peaks, Frailejones páramo vegetation, sea of swirling clouds in valleys, golden morning sun rays.',
        scientificNotes: 'Colombia es el único país suramericano donde los Andes se ramifican en tres ramales distintos.'
      },
      {
        clipNumber: 2,
        title: 'Geodinámica: Placas tectónicas en colisión',
        durationSeconds: 8,
        visualAction: 'Animación 3D esquemática de la placa de Nazca y la placa del Caribe subduciendo bajo la placa Suramericana, generando presión tectónica horizontal.',
        cameraMovement: 'Vista orbital en ángulo oblicuo con flechas de vector de compresión sutiles',
        onScreenText: 'Convergencia de placas: Nazca · Caribe · Suramérica',
        aiVideoPrompt: 'Scientific 3D animation of tectonic plate subduction in northwestern South America, crust folding and mountain uplifting, clean educational graphic with glowing subterranean stress zones.',
        scientificNotes: 'La geometría compleja de la esquina noroccidental de Suramérica causa compresión y fallamiento.'
      },
      {
        clipNumber: 3,
        title: 'Explicación: El plegamiento de los estratos',
        durationSeconds: 7,
        visualAction: 'Animación de estratos horizontales antiguos de roca marina que, bajo compresión lenta, se pliegan en anticlinales y sinclinales colosales hasta alzarse sobre el nivel del mar.',
        cameraMovement: 'Corte geológico transversal en movimiento fluido',
        onScreenText: 'Inversión tectónica · Fondos marinos convertidos en cumbres',
        aiVideoPrompt: 'Geological cross section diagram showing flat horizontal sedimentary rock strata buckling and folding into steep anticline mountain structures, realistic rock textures, educational visualization.',
        scientificNotes: 'La Cordillera Oriental experimentó su pulso principal de alzamiento hace solo 5 a 3 millones de años.'
      },
      {
        clipNumber: 4,
        title: 'Cierre Colombia Fósil',
        durationSeconds: 7,
        visualAction: 'Afloramiento real en una carretera colombiana donde se aprecian capas de roca totalmente dobladas en arco (pliegue anticlinal). Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Travelling lento frente al pliegue rocoso natural',
        onScreenText: 'COLOMBIA FÓSIL · La historia escrita en las rocas',
        aiVideoPrompt: 'Field photography of a dramatic Chevron fold in exposed sedimentary rock layers along a mountain road cut in Boyacá Colombia, geologists for scale, natural daylight.',
        scientificNotes: 'Las rocas deformadas son testigos visibles de la energía de la Tierra en Colombia.'
      }
    ]
  },
  {
    id: 11,
    slug: 'rocas-cuentan-historias-sedimentos',
    title: 'Las rocas también cuentan historias',
    kicker: 'Sedimentología y Estratigrafía',
    epoch: 'Procesos geológicos',
    category: 'Geología & Orogenia',
    approxAge: 'Principios de geología sedimentaria',
    locality: 'Afloramientos geológicos en toda Colombia',
    formation: 'Areniscas, arcillolitas, calizas y conglomerados',
    verificationLevel: 'metodologico',
    verificationBadgeText: 'Principio sedimentológico universal',
    featuredSpeciesOrConcept: 'Ambientes sedimentarios (Fluvial, Lacustre, Marino)',
    narrativeSpanish: 'Una roca sedimentaria puede parecer silenciosa, pero sus capas conservan información sobre el pasado. El tamaño de los granos, los minerales, las estructuras y los fósiles ayudan a interpretar cómo se depositó cada estrato. ¿Era un río, un lago o un mar? No basta con mirar el color: los geólogos reúnen muchas pistas para proponer una explicación.',
    visualSummary: 'Detalle de estratos reales, comparación de sedimentos y una animación sencilla del depósito de capas.',
    editorialCaution: 'No asociar automáticamente un color con un ambiente único (ej. roca roja no siempre es desierto, puede ser suelo fluvial oxidado). Requiere análisis conjunto de grano y fósiles.',
    scientificCitations: [
      'Boggs, S. (2006). Principles of Sedimentology and Stratigraphy. Pearson.',
      'Duque-Caro, H. (1990). The Choco Block in the northwestern corner of South America: structural, tectonostratigraphic, and paleogeographic implications.'
    ],
    audioDurationSeconds: 27,
    keyVisualTheme: 'sediments',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Sandstone_thin_section_microscope.jpg/800px-Sandstone_thin_section_microscope.jpg',
      caption: 'Lámina petrográfica microscópica de arenisca cuarzosa bajo luz polarizada mostrando la redondez y selección de los granos minerales por el oleaje de una playa pretérita.',
      specimenCode: 'Laboratorio de Petrografía SGC',
      institution: 'Servicio Geológico Colombiano',
      photographerOrSource: 'Ingeominas / SGC',
      license: 'Archivo Institucional SGC'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: El libro de piedra',
        durationSeconds: 7,
        visualAction: 'Un geólogo desliza sus dedos sobre una pared vertical de roca donde se aprecian decenas de láminas milimétricas perfectamente ordenadas.',
        cameraMovement: 'Plano detalle íntimo con luz rasante revelando la textura arenosa',
        onScreenText: 'CADA CAPA ES UNA PÁGINA DEL PASADO',
        aiVideoPrompt: 'Close up shot of a geologist hand gently touching detailed sedimentary rock layering on a canyon cliff, fine laminations in sandstones and shales, warm afternoon sun, documentary aesthetic.',
        scientificNotes: 'La estratificación refleja cambios cíclicos en el régimen de sedimentación.'
      },
      {
        clipNumber: 2,
        title: 'Sedimentos al microscopio: Granos y minerales',
        durationSeconds: 8,
        visualAction: 'Corte microscópico de una arenisca: granos redondeados de cuarzo seleccionados por el oleaje de una playa prehistórica frente a granos angulosos de un aluvión torrencial.',
        cameraMovement: 'Transición microscópica con luz polarizada cambiando de color',
        onScreenText: 'Tamaño y redondez del grano · Energía del agua',
        aiVideoPrompt: 'Microscopic view through petrographic microscope with cross-polarized light, colorful quartz mineral sand grains rounded by ancient waves, sparkling crystalline geometry, educational science.',
        scientificNotes: 'La madurez textural indica la distancia y tiempo de transporte del sedimento.'
      },
      {
        clipNumber: 3,
        title: 'Explicación: De la cuenca a la montaña',
        durationSeconds: 6,
        visualAction: 'Esquema didáctico: cómo los ríos arrastran grava, arena y lodo, depositándolos por gravedad según la profundidad del cuerpo de agua.',
        cameraMovement: 'Travelling animado desde las cabeceras del río hasta el fondo marino',
        onScreenText: 'Sedimentación: Ríos · Deltas · Mares someros',
        aiVideoPrompt: 'Minimalist 3D scientific diagram of an ancient river delta depositing different grades of gravel, sand, and fine silt into an open basin, clean museum exhibition graphics.',
        scientificNotes: 'Las facies sedimentarias permiten cartografiar la geografía del pasado.'
      },
      {
        clipNumber: 4,
        title: 'Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'Un martillo de geólogo apoyado sobre un estrato con marcas de ondulación de oleaje (ripple marks) fosilizadas. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Plano fijo sereno con fade al logotipo institucional',
        onScreenText: 'COLOMBIA FÓSIL · Aprender a leer la Tierra',
        aiVideoPrompt: 'Steel Estwing rock hammer resting on ancient stone slab covered with fossilized wave ripple marks, golden hour outdoor lighting, Colombia geological survey mood.',
        scientificNotes: 'Las ondulitas de corriente fosilizan el movimiento exacto del agua de hace millones de años.'
      }
    ]
  },
  {
    id: 12,
    slug: 'como-se-forma-un-fosil-tafonomia',
    title: '¿Cómo se forma un fósil?',
    kicker: 'Tafonomía y Preservación',
    epoch: 'Procesos tafonómicos',
    category: 'Metodología & Tafonomía',
    approxAge: 'De miles a cientos de millones de años',
    locality: 'Proceso universal / Aplicado a yacimientos colombianos',
    formation: 'Procesos de permineralización y reemplazo mineral',
    verificationLevel: 'metodologico',
    verificationBadgeText: 'Principio tafonómico general',
    featuredSpeciesOrConcept: 'Tafonomía (Entierro rápido, anoxia, diagénesis)',
    narrativeSpanish: 'No todos los seres vivos se convierten en fósiles. Muchos restos desaparecen antes de conservarse. Pero si un organismo queda enterrado rápidamente y se dan condiciones favorables, sus huesos, conchas o huellas pueden preservarse durante muchísimo tiempo. Después, los procesos geológicos pueden llevarlos hasta la superficie. Un fósil es una oportunidad excepcional de estudiar la vida antigua.',
    visualSummary: 'Secuencia animada de restos enterrados, sedimentos acumulados y descubrimiento moderno. Mostrarla como explicación general, no como la historia comprobada de un fósil particular.',
    editorialCaution: 'Mostrarla como explicación general, no como la historia comprobada de un fósil particular. Menos del 1% de las especies que han existido dejan restos en el registro fósil.',
    scientificCitations: [
      'Lyman, R. L. (1994). Vertebrate Taphonomy. Cambridge University Press.',
      'Fernández-López, S. R. (2000). Temas de Tafonomía. Departamento de Paleontología, UCM.'
    ],
    audioDurationSeconds: 28,
    keyVisualTheme: 'fossilization',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Fossil_permineralization_cross_section.jpg/800px-Fossil_permineralization_cross_section.jpg',
      caption: 'Nódulo de calcita pulido de Villa de Leyva mostrando un espécimen permineralizado donde cada poro orgánico fue reemplazado molécula a molécula por minerales.',
      specimenCode: 'Proceso Diagenético Documentado',
      institution: 'Colección de Referencia de Villa de Leyva / SGC',
      photographerOrSource: 'Museo Paleontológico UNAL',
      license: 'CC-BY 3.0'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: El entierro rápido',
        durationSeconds: 7,
        visualAction: 'Un pez o concha cae al fondo marino fangoso y una corriente de turbidez cargada de lodo fino lo cubre completamente en segundos, alejándolo del oxígeno.',
        cameraMovement: 'Descenso submarino rápido acompañando la nube de sedimento protector',
        onScreenText: '¿CÓMO NACE UN FÓSIL? · EL FACTOR CLAVE: ENTIERRO RÁPIDO',
        aiVideoPrompt: 'Cinematic underwater shot of fine silt and clay gently enveloping an ancient shell on the ocean floor, preventing scavengers and decay, atmospheric particle lighting, documentary.',
        scientificNotes: 'La ausencia de oxígeno (anoxia) frena la descomposición bacteriana destructiva.'
      },
      {
        clipNumber: 2,
        title: 'La transformación mineral: Diagénesis',
        durationSeconds: 8,
        visualAction: 'Animación en corte transversal del hueso a nivel celular: el agua subterránea rica en minerales (sílice y calcita) rellena cada poro óseo molécula a molécula.',
        cameraMovement: 'Macro inmersivo al interior microscópico del hueso mineralizándose',
        onScreenText: 'Permineralización · La materia viva se vuelve roca',
        aiVideoPrompt: 'Microscopic 3D animation showing calcium carbonate crystals slowly filling microscopic trabecular bone pores, glowing mineral fluids flowing, educational scientific animation.',
        scientificNotes: 'El fósil ya no es hueso orgánico: es una réplica mineral en piedra.'
      },
      {
        clipNumber: 3,
        title: 'Explicación: Millones de años de presión',
        durationSeconds: 7,
        visualAction: 'Capas y capas de nuevos sedimentos se acumulan encima compactando la roca, mientras fallas tectónicas lentamente pliegan el estrato y lo empujan hacia arriba.',
        cameraMovement: 'Time-lapse geológico vertical esquemático',
        onScreenText: 'Compactación · Levantamiento tectónico',
        aiVideoPrompt: 'Diagrammatic time lapse animation of thousands of meters of sediment accumulating over deep fossil layer, then tectonic folding uplifting the layer towards modern surface.',
        scientificNotes: 'La litificación convierte el lodo en roca compacta con el fósil en su interior.'
      },
      {
        clipNumber: 4,
        title: 'Evidencia real & Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'La lluvia y el viento erosionan la ladera de una montaña en Boyacá hasta que un fragmento del fósil queda expuesto a la luz del sol del siglo XXI. Cierre.',
        cameraMovement: 'Enfoque en la roca agrietándose para revelar la silueta fósil',
        onScreenText: 'COLOMBIA FÓSIL · Una ventana al tiempo profundo',
        aiVideoPrompt: 'Desert slope in Colombia eroding under gentle rain, uncovering a genuine fossilized bone exposed to the sun, dramatic discovery moment, documentary photography.',
        scientificNotes: 'Cada fósil hallado representa una cadena inverosímil de casualidades geológicas.'
      }
    ]
  },
  {
    id: 13,
    slug: 'piedra-forma-extrana-es-un-fosil-pseudofosiles',
    title: '¿Una piedra con forma extraña es un fósil?',
    kicker: 'Fósiles vs Pseudofósiles',
    epoch: 'Método científico',
    category: 'Metodología & Tafonomía',
    approxAge: 'Alfabetización científica y observación',
    locality: 'General / Casos comunes en Colombia',
    formation: 'Concreciones, dendritas de manganeso y marcas de disolución',
    verificationLevel: 'metodologico',
    verificationBadgeText: 'Guía de diferenciación morfológica',
    featuredSpeciesOrConcept: 'Pseudofósiles (Concreciones, dendritas, ventifactos)',
    narrativeSpanish: 'Una forma curiosa no basta para identificar un fósil. Algunas rocas tienen patrones que parecen conchas, huesos o plantas, pero se formaron mediante procesos minerales. Los especialistas observan la estructura, la composición y el contexto geológico, y comparan el hallazgo con ejemplares conocidos. La mejor pregunta no es ‘¿a qué se parece?’, sino ‘¿qué evidencia demuestra qué es?’',
    visualSummary: 'Roca con formas naturales, fósil auténtico documentado y especialista comparando características.',
    editorialCaution: 'Desmitificar pareidolias comunes (ej. concreciones esféricas confundidas con "huevos de dinosaurio" o dendritas de óxido de manganeso confundidas con "helechos fósiles"). Explicar la simetría biológica.',
    scientificCitations: [
      'Gould, S. J. (2000). The Lying Stones of Marrakech: Penultimate Reflections in Natural History.',
      'Ingeominas / SGC (2018). Guía para el reconocimiento y preservación de fósiles en Colombia.'
    ],
    audioDurationSeconds: 27,
    keyVisualTheme: 'pseudofossil',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Manganese_dendrite_pseudofossil.jpg/800px-Manganese_dendrite_pseudofossil.jpg',
      caption: 'Cristalización mineral inorgánica de óxidos de manganeso formando dendritas ("pseudofósiles") que se asemejan visualmente a helechos pero carecen de estructura biológica celular.',
      specimenCode: 'Colección de Mineralogía SGC',
      institution: 'Museo Geológico Nacional José Royo y Gómez',
      photographerOrSource: 'Servicio Geológico Colombiano',
      license: 'Dominio Público'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: La trampa de la pareidolia',
        durationSeconds: 7,
        visualAction: 'Una roca con forma redondeada que parece un huevo o un cráneo; la luz gira a su alrededor generando sombras intrigantes.',
        cameraMovement: 'Giro lento en 360 grados sobre fondo neutro de estudio',
        onScreenText: '¿FÓSIL REAL O CAPRICHO DE LA NATURALEZA?',
        aiVideoPrompt: 'Museum studio turntable shot of a spherical sandstone mineral concretion resembling a dinosaur egg, intriguing lighting casting deceptive organic shadows, crisp 8k texture.',
        scientificNotes: 'El cerebro humano busca patrones familiares de forma instintiva (pareidolia).'
      },
      {
        clipNumber: 2,
        title: 'Pseudofósiles comunes: Cristales y nódulos',
        durationSeconds: 8,
        visualAction: 'Dos ejemplos clásicos: una dendrita de manganeso ramificada que parece una planta y una concreción septárea que parece un caparazón de tortuga.',
        cameraMovement: 'Pantalla dividida con zoom comparativo en texturas minerales',
        onScreenText: 'Dendritas minerales · Concreciones de óxidos de hierro',
        aiVideoPrompt: 'Close-up macro of dark branching manganese dendrite mineral crystals on limestone slab resembling a fern, high scientific macro detail, studio lighting.',
        scientificNotes: 'Las dendritas crecen siguiendo grietas bidimensionales mediante difusión mineral inorgánica.'
      },
      {
        clipNumber: 3,
        title: 'Explicación: La prueba de la simetría biológica',
        durationSeconds: 6,
        visualAction: 'Un paleontólogo ilumina un fósil auténtico señalando la simetría bilateral de un caparazón, las suturas anatómicas y la textura porosa microscópica.',
        cameraMovement: 'Lente macro enfocando la microestructura ósea o de nácar',
        onScreenText: 'Simetría anatómica · Microestructura celular',
        aiVideoPrompt: 'Paleontologist using magnifying glass pointing at genuine biological symmetry and cellular pores on a verified fossil bone, clean scientific demonstration.',
        scientificNotes: 'La biología real presenta organización celular, poros vasculares y simetrías específicas.'
      },
      {
        clipNumber: 4,
        title: 'Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'El especialista comparando con una lupa de mano el espécimen junto a una regla milimétrica científica. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Plano cenital con fade al logo oficial',
        onScreenText: 'COLOMBIA FÓSIL · La evidencia frente a la ilusión',
        aiVideoPrompt: 'Top down view of scientific workspace with verified fossil ammonite beside mineral nodule, stainless steel calipers, precision scale, laboratory aesthetic.',
        scientificNotes: 'Ante la duda, consultar a un paleontólogo del Servicio Geológico Colombiano.'
      }
    ]
  },
  {
    id: 14,
    slug: 'como-saben-los-cientificos-edad-fosil-datacion',
    title: '¿Cómo saben los científicos la edad de un fósil?',
    kicker: 'Datación y Bioestratigrafía',
    epoch: 'Métodos geocronológicos',
    category: 'Metodología & Tafonomía',
    approxAge: 'Geocronología relativa y absoluta',
    locality: 'Aplicación a cuencas sedimentarias colombianas',
    formation: 'Datación radiométrica y biozonas',
    verificationLevel: 'metodologico',
    verificationBadgeText: 'Métodos geocronológicos estandarizados',
    featuredSpeciesOrConcept: 'Datación radiométrica (U-Pb, Ar-Ar) & Bioestratigrafía',
    narrativeSpanish: 'Los fósiles no llevan una fecha escrita. Para estimar su antigüedad, los científicos estudian el estrato donde aparecieron, comparan fósiles guía y, cuando es posible, utilizan métodos de datación de materiales asociados. Cada método tiene límites y márgenes de incertidumbre. Por eso, una edad científica bien sustentada debe explicar de dónde proviene y qué tan precisa es.',
    visualSummary: 'Estratos con niveles marcados, fósiles guía y laboratorio. No asignar una fecha concreta a un ejemplar sin fuente.',
    editorialCaution: 'No asignar una fecha concreta a un ejemplar sin fuente. La datación directa por Carbono 14 solo sirve para restos menores de ~50.000 años; los fósiles mesozoicos o terciarios se fechan mediante circones en tobas volcánicas (U-Pb) o biozonas de ammonites y foraminíferos.',
    scientificCitations: [
      'Gradstein, F. M., et al. (2020). Geologic Time Scale 2020. Elsevier.',
      'Schoene, B. (2014). U-Th-Pb Geochronology. Treatise on Geochemistry.'
    ],
    audioDurationSeconds: 28,
    keyVisualTheme: 'dating',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Zircon_crystals_geochronology.jpg/800px-Zircon_crystals_geochronology.jpg',
      caption: 'Cristales de circón volcánico bajo microscopio electrónico analizados para datación radiométrica por ablación láser U-Pb en tobas interestratificadas de Colombia.',
      specimenCode: 'Laboratorio de Geocronología SGC',
      institution: 'Servicio Geológico Colombiano',
      photographerOrSource: 'Geocronología SGC',
      license: 'Dominio Público'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: El enigma del tiempo',
        durationSeconds: 7,
        visualAction: 'Un corte de carretera con decenas de capas de roca numeradas verticalmente; un geólogo anota cotas métricas exactas en su libreta impermeable.',
        cameraMovement: 'Paneo vertical desde la base del afloramiento hacia la cima',
        onScreenText: '¿CÓMO SABEMOS SU EDAD? · SIN ETIQUETAS EN LA PIEDRA',
        aiVideoPrompt: 'Wide shot of towering layered rock cliff along Colombian highway with clean horizontal strata bands, field geologist measuring layer thickness with a Jacob staff, crisp morning daylight.',
        scientificNotes: 'La datación relativa ordena las capas de más vieja a más joven (ley de superposición).'
      },
      {
        clipNumber: 2,
        title: 'Bioestratigrafía: Fósiles guía',
        durationSeconds: 7,
        visualAction: 'Animación que sitúa ammonites y foraminíferos que solo vivieron durante un rango estrecho de tiempo geológico, calibrando la edad de la roca huésped.',
        cameraMovement: 'Zoom a los microfósiles integrados en la roca sedimentaria',
        onScreenText: 'Fósiles guía: Biozonas de alta resolución',
        aiVideoPrompt: 'Microscopic 3D rendering of delicate planktonic foraminifera shells floating in golden light, crisp geological visualization, educational museum design.',
        scientificNotes: 'Los microfósiles marinos permiten correlacionar estratos a miles de kilómetros.'
      },
      {
        clipNumber: 3,
        title: 'Datación absoluta: Cenizas volcánicas y circones',
        durationSeconds: 8,
        visualAction: 'Un científico en laboratorio de espectrometría de masas analizando microcristales de circón extraídos de una toba de ceniza volcánica intercalada en los estratos.',
        cameraMovement: 'Travelling en el laboratorio sobre el espectrómetro de masas',
        onScreenText: 'Geocronología isotópica U-Pb · Desintegración radiactiva',
        aiVideoPrompt: 'Ultra-clean modern mass spectrometry geochronology laboratory, laser ablation burning a microscopic zircon crystal under microscope, digital isotopic readout, realistic high tech science.',
        scientificNotes: 'Los circones volcánicos actúan como cápsulas del tiempo que registran la desintegración del uranio en plomo.'
      },
      {
        clipNumber: 4,
        title: 'Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'Gráfico con la escala de tiempo geológico internacional calibrada con el logo de COLOMBIA FÓSIL.',
        cameraMovement: 'Animación de escala cromática geológica estándar (ICS)',
        onScreenText: 'COLOMBIA FÓSIL · Calibrando el tiempo geológico',
        aiVideoPrompt: 'Clean minimalist animation of the International Chronostratigraphic Chart color bands gracefully highlighting Cretaceous and Paleogene periods, museum typography.',
        scientificNotes: 'La Comisión Internacional de Estratigrafía (ICS) actualiza la escala geológica global.'
      }
    ]
  },
  {
    id: 15,
    slug: 'lo-que-ocurre-despues-descubrir-un-fosil-etica-conservacion',
    title: 'Lo que ocurre después de descubrir un fósil',
    kicker: 'Ética, Conservación y Patrimonio',
    epoch: 'Gestión patrimonial actual',
    category: 'Metodología & Tafonomía',
    approxAge: 'Normatividad de protección patrimonial',
    locality: 'Territorio colombiano y museos registrados',
    formation: 'Protocolos de conservación del Servicio Geológico Colombiano',
    verificationLevel: 'metodologico',
    verificationBadgeText: 'Protocolo ético y legal en Colombia',
    featuredSpeciesOrConcept: 'Patrimonio Geológico y Paleontológico (Ley 397/1997)',
    narrativeSpanish: 'Encontrar un fósil es solo el comienzo. El lugar exacto del hallazgo, la roca que lo contiene y la documentación son parte de su valor científico. Luego puede requerir limpieza especializada, conservación, comparación y estudio. Extraerlo sin registrar su contexto puede destruir información irrecuperable. Por eso, ante un posible fósil, lo responsable es documentar el lugar y consultar a especialistas.',
    visualSummary: 'Registro de campo, herramientas de preparación y conservación en laboratorio. Evitar mostrar extracción irresponsable.',
    editorialCaution: 'Evitar mostrar extracción irresponsable o con fines de venta comercial. En Colombia, los fósiles son bienes del patrimonio geológico de la Nación, inalienables, inembargables e imprescriptibles.',
    scientificCitations: [
      'Servicio Geológico Colombiano (2018). Decreto 1353 de 2018: Gestión integral del patrimonio geológico y paleontológico.',
      'Constitución Política de Colombia (Art. 63 y 72) & Ley 397 de 1997.'
    ],
    audioDurationSeconds: 29,
    keyVisualTheme: 'ethics',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Paleontological_fieldwork_documentation.jpg/800px-Paleontological_fieldwork_documentation.jpg',
      caption: 'Paleontólogos del SGC documentando un hallazgo fósil in situ mediante registro fotográfico a escala, cuadrícula de georreferenciación y protección con cama de yeso.',
      specimenCode: 'Protocolo de Rescate SGC',
      institution: 'Servicio Geológico Colombiano (SGC)',
      photographerOrSource: 'Dirección de Geociencias Básicas SGC',
      license: 'Archivo Institucional SGC'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: El hallazgo responsable',
        durationSeconds: 7,
        visualAction: 'Una persona en el campo observa un fósil en la roca, saca su teléfono para georreferenciarlo con GPS y tomar fotografías con escala métrica sin tocarlo ni romper la roca.',
        cameraMovement: 'Plano medio de la mano colocando una moneda o regla para escala fotográfica',
        onScreenText: '¿QUÉ HACER ANTE UN FÓSIL? · FOTOGRAFIAR Y REPORTAR',
        aiVideoPrompt: 'Close up of a respectful hiker in Colombia taking a high resolution photo of an ammonite fossil embedded in rock, using a small scale ruler beside it, GPS phone app, natural daylight.',
        scientificNotes: 'El contexto geológico exacto es más del 80% del valor científico del fósil.'
      },
      {
        clipNumber: 2,
        title: 'Preparación en laboratorio: Trabajo milimétrico',
        durationSeconds: 8,
        visualAction: 'Un preparador paleontológico con lupa binocular y micro-percutor neumático removiendo cuidadosamente motas de matriz caliza sin tocar el hueso fósil.',
        cameraMovement: 'Cámara lenta macro mostrando el micropercutor trabajando bajo aspiración',
        onScreenText: 'Preparación técnica · Cientos de horas por espécimen',
        aiVideoPrompt: 'Paleontology laboratory technician using pneumatic air scribe tool under magnifying lamp to delicately clean rock matrix from ancient bone, dust extractor running, precision work.',
        scientificNotes: 'Se utilizan consolidantes químicos reversibles como Paraloid B-72.'
      },
      {
        clipNumber: 3,
        title: 'Investigación y comparación: La literatura',
        durationSeconds: 7,
        visualAction: 'Investigadores midiendo con calibradores digitales y comparando modelos tomográficos 3D del interior del fósil en una pantalla de alta resolución.',
        cameraMovement: 'Travelling que une al espécimen físico con la reconstrucción tomográfica',
        onScreenText: 'Tomografía computarizada y catalogación científica',
        aiVideoPrompt: 'Modern museum lab with 3D CT scan reconstruction of a fossil skull rotating on high-end computer screen alongside physical specimen, professional researchers collaborating.',
        scientificNotes: 'Las microtomografías permiten estudiar cavidades cerebrales sin dañar el espécimen.'
      },
      {
        clipNumber: 4,
        title: 'Cierre Colombia Fósil',
        durationSeconds: 7,
        visualAction: 'El fósil expuesto en un museo público con su cédula de información y niños colombianos admirándolo. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Plano abierto del museo público con logotipo institucional',
        onScreenText: 'COLOMBIA FÓSIL · Patrimonio de todos los colombianos',
        aiVideoPrompt: 'Atmospheric Colombian public natural history museum hall, families and schoolchildren admiring illuminated fossil display case, inspiring educational atmosphere.',
        scientificNotes: 'El Servicio Geológico Colombiano (SGC) es la entidad delegada para su protección.'
      }
    ]
  },
  {
    id: 16,
    slug: 'toda-colombia-estuvo-bajo-el-mar-paleogeografia',
    title: '¿Toda Colombia estuvo bajo el mar?',
    kicker: 'Paleogeografía de Colombia',
    epoch: 'Cretácico a Cenozoico',
    category: 'Paleoceno',
    approxAge: 'Evolución paleogeográfica de los últimos 150 Ma',
    locality: 'Territorio colombiano y cuencas sedimentarias',
    formation: 'Cuencas marinas epicontinentales vs áreas emergidas',
    verificationLevel: 'metodologico',
    verificationBadgeText: 'Reconstrucción paleogeográfica rigurosa',
    featuredSpeciesOrConcept: 'Mar Cretácico de la Cordillera Oriental vs Escudo Guayanés',
    narrativeSpanish: 'La respuesta corta es no: no debemos imaginar a toda la Colombia actual sumergida al mismo tiempo. Durante diferentes periodos geológicos, algunas regiones estuvieron cubiertas por mares, mientras otros ambientes y zonas cambiaban de manera distinta. Los fósiles marinos y las rocas sedimentarias permiten reconstruir esas historias regionales. El mapa de Colombia de hoy no representa el mundo antiguo.',
    visualSummary: 'Mapa esquemático que cambia con el tiempo, mostrando ambientes marinos regionales sin cubrir todo el país de manera indiscriminada.',
    editorialCaution: 'El mapa de Colombia de hoy no representa el mundo antiguo: el Escudo Guayanés al oriente siempre fue tierra firme antigua precámbrica emergida, mientras que la cuenca de la actual Cordillera Oriental estuvo inundada por un mar somero.',
    scientificCitations: [
      'Sarmiento-Pérez, G. (1989). Estratigrafía y paleogeografía del Cretácico en la Cordillera Oriental de Colombia.',
      'Villamil, T. (1999). Campanian-Maastrichtian chronostratigraphy and paleogeography of Colombia.'
    ],
    audioDurationSeconds: 28,
    keyVisualTheme: 'paleomap',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Tepuis_Chiribiquete_Colombia.jpg/800px-Tepuis_Chiribiquete_Colombia.jpg',
      caption: 'Tepuyes y formaciones de areniscas cuarcíticas precámbricas de más de 1.500 millones de años en Chiribiquete, parte del Escudo Guayanés que jamás estuvo sumergido por los mares cretácicos.',
      specimenCode: 'Cratón Amazónico / Escudo Guayanés',
      institution: 'Parque Nacional Natural Serranía de Chiribiquete / SGC',
      photographerOrSource: 'Parques Nacionales Naturales de Colombia',
      license: 'CC-BY 4.0'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: El mito de la sumersión total',
        durationSeconds: 7,
        visualAction: 'Aparición del contorno del mapa actual de Colombia que se llena de agua de forma simplista, y un sutil trazo gráfico que desmiente el mito.',
        cameraMovement: 'Plano cenital con transición a mapa paleogeográfico científico',
        onScreenText: '¿ESTUVO TODA COLOMBIA BAJO EL AGUA? · LA RESPUESTA CIENTÍFICA',
        aiVideoPrompt: 'Minimalist high-end cartographic animation showing modern geographic outline of Colombia transitioning into ancient Mesozoic continental configuration with shallow inland sea corridors, clean aesthetics.',
        scientificNotes: 'Los límites políticos actuales no tienen relación con las costas prehistóricas.'
      },
      {
        clipNumber: 2,
        title: 'Tierras emergidas antiguas: El Escudo Guayanés',
        durationSeconds: 7,
        visualAction: 'La cámara se desplaza hacia la región oriental (Vichada, Guainía, Vaupés): rocas precámbricas de más de 1.500 millones de años que jamás estuvieron sumergidas en el Cretácico.',
        cameraMovement: 'Vuelo aéreo sobre los tepuyes y serranías de Chiribiquete y Guainía',
        onScreenText: 'Escudo Guayanés · Tierra firme desde hace más de mil millones de años',
        aiVideoPrompt: 'Epic aerial shot of ancient flat-topped tepui mountain sandstone formations in Chiribiquete Colombia, dense pristine Amazonian jungle surrounding primordial rock outcrops, golden hour light.',
        scientificNotes: 'El cratón amazónico es la corteza continental más antigua y estable del país.'
      },
      {
        clipNumber: 3,
        title: 'El mar somero de la Cordillera Oriental',
        durationSeconds: 8,
        visualAction: 'Animación que ilumina un brazo marino cálido y poco profundo extendiéndose por lo que hoy es Boyacá, Cundinamarca, Huila y Santander, conectado al proto-Caribe.',
        cameraMovement: 'Animación paleogeográfica en vista isométrica',
        onScreenText: 'Cuenca marina epicontinental del Cretácico',
        aiVideoPrompt: 'Scientific 3D topographical map animation showing a warm shallow inland seaway running through central Colombia between ancient coastal highlands, waves lapping shores, museum grade.',
        scientificNotes: 'Las aguas cálidas y poco profundas crearon un hervidero de biodiversidad marina.'
      },
      {
        clipNumber: 4,
        title: 'Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'Superposición del mapa paleogeográfico sobre la geografía montañosa actual de Colombia. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Transición gradual y logotipo institucional',
        onScreenText: 'COLOMBIA FÓSIL · Cada región tiene su propia historia geológica',
        aiVideoPrompt: 'Elegant graphic fusion of modern satellite topography of Colombia with historical Cretaceous coastline layers, clean museum graphics, typography.',
        scientificNotes: 'Comprender la paleogeografía evita generalizaciones erróneas.'
      }
    ]
  },
  {
    id: 17,
    slug: 'carbon-cuenta-historia-antigua-paleoclima',
    title: 'El carbón también cuenta una historia antigua',
    kicker: 'Materia orgánica y Paleoclima',
    epoch: 'Paleoceno',
    category: 'Paleoceno',
    approxAge: 'Hace ~60 a 45 millones de años',
    locality: 'Cuencas de Cerrejón (La Guajira), Cundinamarca y Boyacá',
    formation: 'Formación Cerrejón y Formación Guaduas',
    verificationLevel: 'verificado',
    verificationBadgeText: 'Registro paleoambiental sedimentario',
    featuredSpeciesOrConcept: 'Mantos de carbón (Turberas fósiles neotropicales)',
    narrativeSpanish: 'El carbón se forma a partir de materia vegetal acumulada y transformada durante largos periodos geológicos bajo condiciones particulares. En regiones como Cerrejón, sus capas forman parte de una historia geológica que también incluye fósiles de antiguos ecosistemas. Estudiar el carbón y las rocas que lo rodean ayuda a comprender los ambientes del pasado, no solo un recurso del presente.',
    visualSummary: 'Capas de carbón, restos vegetales fósiles y paisaje tropical antiguo. No afirmar que todos los carbones se formaron de la misma manera o en el mismo ambiente.',
    editorialCaution: 'No afirmar que todos los carbones se formaron de la misma manera o en el mismo ambiente: los carbones de La Guajira son de origen costero/deltaico del Paleoceno; los del altiplano cundiboyacense (Guaduas) reflejan otros ambientes continentales.',
    scientificCitations: [
      'Jaramillo, C., et al. (2010). Effects of rapid global warming on Paleocene-Eocene Neotropical vegetation. Science, 330(6006), 957-961.',
      'Bayona, G., et al. (2012). Structure and stratigraphy of the Cerrejón basin.'
    ],
    audioDurationSeconds: 27,
    keyVisualTheme: 'coal',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Cerrejon_coal_layer.jpg/800px-Cerrejon_coal_layer.jpg',
      caption: 'Manto de carbón bituminoso de varios metros de espesor interestratificado con lutitas en el tajo abierto de Cerrejón, La Guajira.',
      specimenCode: 'Secuencia Carbonífera Paleocena',
      institution: 'Cuenca de Cerrejón / SGC',
      photographerOrSource: 'Ingeominas / Servicio Geológico Colombiano',
      license: 'Archivo Fotográfico SGC'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: El manto negro en el acantilado',
        durationSeconds: 7,
        visualAction: 'Cámara recorriendo una pared geológica donde una gruesa banda negra azabache de carbón resalta entre capas de areniscas amarillas y arcillas grises.',
        cameraMovement: 'Paneo horizontal detallando la brillantez vítrea del carbón fósil',
        onScreenText: 'EL CARBÓN ES BOSQUE TRANSFORMADO · CERREJÓN, LA GUAJIRA',
        aiVideoPrompt: 'High resolution shot of a thick black bituminous coal seam sandwiched between light grey shale layers on an exposed geological canyon wall, bright sunlight showing natural fractures in coal.',
        scientificNotes: 'Los mantos de carbón en Cerrejón superan en ocasiones los 5 metros de espesor continuo.'
      },
      {
        clipNumber: 2,
        title: 'El origen botánico: La turbera paleocena',
        durationSeconds: 8,
        visualAction: 'Reconstrucción de una ciénaga densa con troncos caídos de leguminosas prehistóricas sumergidos en agua anóxica, impidiendo su descomposición por hongos.',
        cameraMovement: 'Descenso bajo el agua vegetal estancada con hojas acumuladas',
        onScreenText: 'Turberas de agua dulce y pantanos costeros',
        aiVideoPrompt: 'Prehistoric Paleocene swamp water accumulating fallen tree trunks, dense layers of tropical leaves floating down into anoxic silt bed, golden atmospheric light, paleo-environment documentary.',
        scientificNotes: 'Se requieren aproximadamente 10 metros de turba vegetal para formar 1 metro de carbón.'
      },
      {
        clipNumber: 3,
        title: 'Proceso de carbonificación: Calor y presión',
        durationSeconds: 6,
        visualAction: 'Animación que comprime la turba: a medida que aumenta la profundidad y temperatura terrestre, se expulsan agua y volátiles concentrando el carbono.',
        cameraMovement: 'Gráfico animado con termómetro de presión geotérmica',
        onScreenText: 'Turba → Lignito → Carbón bituminoso',
        aiVideoPrompt: 'Educational 3D infographic illustrating compression of organic peat under heavy sediment load, temperature rising, transforming into dark solid coal matrix, museum scientific style.',
        scientificNotes: 'El carbón colombiano es predominantemente bituminoso y de bajo contenido de cenizas.'
      },
      {
        clipNumber: 4,
        title: 'Evidencia real & Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'Un trozo de carbón roto que al abrirse revela la impronta carbonizada de una hoja de hace 60 millones de años. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Macro con destello de luz sobre la cutícula carbonizada fósil',
        onScreenText: 'COLOMBIA FÓSIL · La energía solar del Paleoceno preservada',
        aiVideoPrompt: 'Macro shot of a split lump of glossy black coal revealing an intricate carbonized leaf fossil imprint inside, studio lighting, museum archival photography.',
        scientificNotes: 'El carbón contiene el registro paleoclimático del Máximo Térmico del Paleoceno-Eoceno.'
      }
    ]
  },
  {
    id: 18,
    slug: 'por-que-hay-fosiles-en-las-montanas-colombia',
    title: '¿Por qué hay fósiles en las montañas?',
    kicker: 'Levantamiento tectónico de rocas marinas',
    epoch: 'Cenozoico',
    category: 'Geología & Orogenia',
    approxAge: 'De fondos marinos a 2.600 metros de altitud',
    locality: 'Boyacá, Cundinamarca y Santander',
    formation: 'Rocas cretácicas elevadas por la orogenia andina',
    verificationLevel: 'metodologico',
    verificationBadgeText: 'Fenómeno geodinámico comprobado',
    featuredSpeciesOrConcept: 'Inversión tectónica y acortamiento cortical',
    narrativeSpanish: 'Encontrar restos de organismos marinos en una región montañosa puede parecer extraño. Pero la superficie terrestre cambia: sedimentos depositados en antiguos mares pueden compactarse, deformarse y elevarse con el tiempo. Después, la erosión deja expuestas algunas capas. En Colombia, comprender esa transformación requiere estudiar cada región y sus rocas, porque la historia geológica no fue idéntica en todas partes.',
    visualSummary: 'Fondo marino antiguo, formación de estratos y elevación tectónica hasta un paisaje montañoso. Mantenerlo como modelo explicativo general.',
    editorialCaution: 'Mantenerlo como modelo explicativo general sin confundir orogénesis con "el mar se evaporó": no es que el agua se haya secado repentinamente, sino que la corteza terrestre se levantó físicamente miles de metros.',
    scientificCitations: [
      'Van der Hammen, T., et al. (1973). The Quaternary of Colombia: The history of flora and vegetation.',
      'Cooper, M. A., et al. (1995). Basin development and tectonic history of the Llanos Basin, Eastern Cordillera, Colombia.'
    ],
    audioDurationSeconds: 28,
    keyVisualTheme: 'mountain-marine',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Marine_fossils_Andean_mountains_Colombia.jpg/800px-Marine_fossils_Andean_mountains_Colombia.jpg',
      caption: 'Estrato calizo en alta montaña andina de Boyacá repleto de conchas de bivalvos marinos cretácicos a más de 2.800 metros de altitud.',
      specimenCode: 'Inoceramus & Exogyra in situ',
      institution: 'Páramo de Ocetá / SGC',
      photographerOrSource: 'Grupo de Investigación Paleontológica Boyacá',
      license: 'CC-BY-SA 4.0'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: La concha marina a 2.500 msnm',
        durationSeconds: 7,
        visualAction: 'Un geólogo camina por un sendero de alta montaña andina rodeado de frailejones y, al apoyarse en una roca, encuentra un fósil de concha marina a más de 2.500 metros sobre el mar.',
        cameraMovement: 'Plano general del páramo frío que corta bruscamente a la concha marina en la roca',
        onScreenText: 'UN FÓSIL MARINO EN LA CUMBRE DE LOS ANDES',
        aiVideoPrompt: 'Cinematic wide shot of misty Colombian páramo mountain with frailejón plants cutting to an extreme close-up of a distinct marine bivalve fossil embedded in an Andean rock peak.',
        scientificNotes: 'Los fósiles marinos a gran altitud desconcertaron a naturalistas como Humboldt.'
      },
      {
        clipNumber: 2,
        title: 'El pasado: El mar tranquilo',
        durationSeconds: 7,
        visualAction: 'El mismo espacio geográfico pero hace 110 millones de años: un lecho marino submarino donde nadaban peces, ammonites y bivalvos sobre sedimentos calcáreos.',
        cameraMovement: 'Travelling submarino fluido sobre el fondo arenoso antiguo',
        onScreenText: 'Hace 110 millones de años: Fondo marino tranquilo',
        aiVideoPrompt: 'Serene underwater shot of a Cretaceous ocean floor, rays of sunlight penetrating blue water, ammonites gliding near the seabed covered in fine calcareous mud, educational.',
        scientificNotes: 'Durante millones de años se acumularon miles de metros de sedimentos marinos.'
      },
      {
        clipNumber: 3,
        title: 'La fuerza tectónica: El gran empuje',
        durationSeconds: 8,
        visualAction: 'Secuencia de animación continua donde las placas tectónicas comprimen el fondo marino; la roca se arquea, rompe en fallas de cabalgamiento y asciende hacia las nubes.',
        cameraMovement: 'Cámara orbital acelerando suavemente el proceso orogénico',
        onScreenText: 'Compresión tectónica · Alzamiento de más de 3.000 metros',
        aiVideoPrompt: 'Scientific animation of sea floor uplifting as tectonic plates collide, ocean water receding from rising mountain range, sedimentary layers thrusting upward into jagged peaks.',
        scientificNotes: 'El choque tectónico de bloques comprimió la cuenca marina y la obligó a subir.'
      },
      {
        clipNumber: 4,
        title: 'Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'La brisa de montaña soplando sobre el afloramiento con el valle andino extendiéndose al fondo. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Travelling panorámico lento con logotipo oficial',
        onScreenText: 'COLOMBIA FÓSIL · El océano que ascendió al cielo',
        aiVideoPrompt: 'Breathtaking panoramic vista of the Eastern Cordillera valleys in Colombia seen from high mountain pass, dramatic afternoon sunlight, documentary cinematography.',
        scientificNotes: 'La geología transforma los fondos oceánicos en cordilleras continentales.'
      }
    ]
  },
  {
    id: 19,
    slug: 'colombia-del-mioceno-era-muy-diferente-fauna',
    title: 'La Colombia del Mioceno era muy diferente',
    kicker: 'Comunidad faunística de La Venta',
    epoch: 'Mioceno',
    category: 'Mioceno',
    approxAge: 'Hace ~13.5 millones de años',
    locality: 'La Venta, Cuenca Alta del Río Magdalena, Huila',
    formation: 'Grupo Honda (Formación La Victoria y Villavieja)',
    verificationLevel: 'verificado',
    verificationBadgeText: 'Asociación faunística de mamíferos y reptiles',
    featuredSpeciesOrConcept: 'Astrapoterios, primates primitivos (Stirtonia) y gaviales (Gryposuchus)',
    narrativeSpanish: 'Hace millones de años, los ecosistemas de lo que hoy es Colombia eran distintos de los actuales. Los fósiles de regiones como La Venta muestran comunidades de animales que ya no viven aquí y aportan pistas sobre antiguos ambientes fluviales y tropicales. Al comparar sus restos con los de animales modernos, los científicos reconstruyen cómo cambiaron los ecosistemas a través del tiempo.',
    visualSummary: 'Reconstrucción de un ecosistema del Mioceno y fósiles de La Venta. Verificar los animales concretos incluidos en la escena.',
    editorialCaution: 'Verificar los animales concretos incluidos en la escena: no incluir dinosaurios ni animales de la megafauna pleistocena tardía (no mamuts ni tigres dientes de sable norteamericanos, que llegaron millones de años después con el Gran Intercambio Biótico Americano). Usar fauna laventense: Granastrapotherium, Stirtonia, Gryposuchus columbianus, Miocochilius.',
    scientificCitations: [
      'Kay, R. F., & Madden, R. H. (1997). Paleogeography and paleoecology of the La Venta fauna.',
      'Croft, D. A. (2016). Horned Armadillos and Rafting Monkeys: The Fascinating Fossil Mammals of South America. Indiana University Press.'
    ],
    audioDurationSeconds: 28,
    keyVisualTheme: 'fauna-miocene',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Astrapotherium_teeth_fossil_specimen.jpg/800px-Astrapotherium_teeth_fossil_specimen.jpg',
      caption: 'Molares fósiles macizos de Granastrapotherium y vértebras de ungulados nativos suramericanos exhibidos en el Museo Paleontológico de Villavieja.',
      specimenCode: 'Fauna Laventense Catálogo MPV',
      institution: 'Museo Paleontológico de Villavieja, Huila',
      photographerOrSource: 'Museo Paleontológico de Villavieja / SGC',
      license: 'Patrimonio Cultural y Geológico'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: Un continente isla',
        durationSeconds: 7,
        visualAction: 'Vista aérea de un paisaje fluvial neotropical primigenio del Mioceno, poblado por formas de vida desconcertantes que desafían la zoología moderna.',
        cameraMovement: 'Travelling aéreo sobre una llanura de inundación arbolada',
        onScreenText: 'COLOMBIA HACE 13 MILLONES DE AÑOS · ANTES DEL GRAN INTERCAMBIO',
        aiVideoPrompt: 'Cinematic wide aerial shot of a vast Miocene tropical savanna-forest river delta in South America, strange primitive ungulates grazing near water, lush gallery forest, documentary realism.',
        scientificNotes: 'Suramérica fue un continente isla aislado durante casi 60 millones de años.'
      },
      {
        clipNumber: 2,
        title: 'Mamíferos únicos: Granastrapotherium y primates',
        durationSeconds: 8,
        visualAction: 'Granastrapotherium, un mamífero con colmillos curvos y trompa corta similar a un tapir elefante, vadeando el río junto a monos platirrinos primitivos (Stirtonia) en los árboles.',
        cameraMovement: 'Cámara a ras de agua siguiendo al astrapoterio',
        onScreenText: 'Granastrapotherium & Stirtonia · Evolución en aislamiento',
        aiVideoPrompt: 'Scientific reconstruction of ancient South American ungulate Granastrapotherium with curved tusks and short trunk feeding along riverbank, primitive monkeys leaping in fig trees, BBC style.',
        scientificNotes: 'Los astrapoterios no tienen ningún pariente vivo en el planeta hoy en día.'
      },
      {
        clipNumber: 3,
        title: 'Depredadores acuáticos: Gaviales colosales',
        durationSeconds: 7,
        visualAction: 'Bajo el agua de un meandro somero descansa Gryposuchus columbianus, un gavial de más de 10 metros de longitud especializado en pescar peces acorazados.',
        cameraMovement: 'Cámara submarina en movimiento horizontal lento',
        onScreenText: 'Gryposuchus columbianus · Gaviales gigantes en el Huila',
        aiVideoPrompt: 'Underwater tracking shot of giant prehistoric gharial crocodilian Gryposuchus columbianus resting on sandbar with long narrow snout, sunbeams piercing green river water, scientific paleoart.',
        scientificNotes: 'La diversidad de crocodiliformes en La Venta no tiene paralelo moderno: convivían hasta 14 especies.'
      },
      {
        clipNumber: 4,
        title: 'Evidencia real & Cierre Colombia Fósil',
        durationSeconds: 6,
        visualAction: 'Fila de vitrinas con molares petrificados de astrapoterio y mandíbulas de primates conservadas en el Huila. Cierre de COLOMBIA FÓSIL.',
        cameraMovement: 'Travelling fluido en el museo paleontológico',
        onScreenText: 'COLOMBIA FÓSIL · La memoria viva del continente isla',
        aiVideoPrompt: 'Museum interior showing illuminated archival display cases with fossil mammal jawbones and skulls, labeled scientific tags, warm museum ambience.',
        scientificNotes: 'Los fósiles de La Venta son la clave para entender el origen de los monos del Nuevo Mundo.'
      }
    ]
  },
  {
    id: 20,
    slug: 'colombia-viaje-a-traves-del-tiempo-sintesis',
    title: 'Colombia es un viaje a través del tiempo',
    kicker: 'Síntesis de la Serie COLOMBIA FÓSIL',
    epoch: 'Todos los periodos',
    category: 'Metodología & Tafonomía',
    approxAge: '500 millones de años a hoy',
    locality: 'Todo el territorio nacional colombiano',
    formation: 'Síntesis geológica y paleontológica de Colombia',
    verificationLevel: 'verificado',
    verificationBadgeText: 'Manifiesto científico y cierre de serie',
    featuredSpeciesOrConcept: 'El patrimonio geológico y la historia de la vida en Colombia',
    narrativeSpanish: 'Cada paisaje colombiano reúne historias de océanos antiguos, sedimentos, actividad tectónica, volcanismo, erosión y vida. Algunas pistas están en las montañas; otras, en las rocas y los fósiles conservados en colecciones científicas. Reconstruir ese pasado exige observar, comparar y verificar. En COLOMBIA FÓSIL, cada hallazgo es una pregunta nueva sobre cómo llegamos al mundo que conocemos.',
    visualSummary: 'Montaje cinematográfico de estratos, fósiles documentados, montañas y paisajes colombianos actuales.',
    editorialCaution: 'El conocimiento paleontológico en Colombia está en constante expansión gracias al trabajo de científicos locales y comunidades. La conservación del patrimonio es responsabilidad de todos.',
    scientificCitations: [
      'Gómez, J., & Pinilla-Pachon, A. O. (2020). The Geology of Colombia. Servicio Geológico Colombiano.',
      'SGC - Servicio Geológico Colombiano (2022). Inventario Nacional de Patrimonio Geológico.'
    ],
    audioDurationSeconds: 29,
    keyVisualTheme: 'colombia-time',
    realPhoto: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Colombian_geological_strata_landscape.jpg/800px-Colombian_geological_strata_landscape.jpg',
      caption: 'Gavetas de investigación y vitrinas de especímenes tipo fósiles resguardados bajo custodia de la Nación en el Museo Geológico Nacional José Royo y Gómez en Bogotá.',
      specimenCode: 'Colección Paleontológica Nacional',
      institution: 'Servicio Geológico Colombiano (SGC)',
      photographerOrSource: 'Servicio Geológico Colombiano',
      license: 'Patrimonio Geológico Nacional'
    },
    clips: [
      {
        clipNumber: 1,
        title: 'Gancho visual: El mosaico de los paisajes',
        durationSeconds: 7,
        visualAction: 'Montaje dinámico ultra fluido: desiertos de Huila, páramos de Boyacá, costas del Caribe y selvas amazónicas conectados por fallas tectónicas.',
        cameraMovement: 'Travelling cinematográfico acelerado entre los cuatro puntos cardinales del país',
        onScreenText: 'COLOMBIA ES UN VIAJE A TRAVÉS DEL TIEMPO',
        aiVideoPrompt: 'Breathtaking montage of Colombian landscapes: high Andean peaks, Tatacoa canyons, Caribbean coastline, and Amazonian rivers, sweeping drone cinematography, golden hour lighting.',
        scientificNotes: 'La extraordinaria biodiversidad actual es consecuencia directa de su compleja historia geológica.'
      },
      {
        clipNumber: 2,
        title: 'El testimonio de los fósiles: Galería de vida',
        durationSeconds: 8,
        visualAction: 'Rápido desfile visual de las grandes especies: la vértebra de Titanoboa, la aleta de Monquirasaurus, la espiral del ammonite y la mandíbula de Purussaurus.',
        cameraMovement: 'Rotaciones de estudio conectando los cuatro grandes fósiles icónicos',
        onScreenText: '60 Ma · 120 Ma · 130 Ma · 13 Ma · Huellas imborrables',
        aiVideoPrompt: 'Dramatic museum montage showing genuine Colombian fossils: giant snake vertebra, pliosaur skull, coiled ammonite, and caiman jaw in spotlight against dark granite plinths, cinematic 8k.',
        scientificNotes: 'Cada fósil representa un momento irrepetible en la historia de la biosfera.'
      },
      {
        clipNumber: 3,
        title: 'El método: Observar, comparar y verificar',
        durationSeconds: 7,
        visualAction: 'Jóvenes geólogos y estudiantes colombianos en el campo con martillo, cuaderno y GPS, debatiendo frente a un corte estratigráfico.',
        cameraMovement: 'Travelling circular alrededor del equipo de campo trabajando en equipo',
        onScreenText: 'Observar · Comparar · Verificar · Cuidar',
        aiVideoPrompt: 'Diverse group of enthusiastic Colombian young scientists and geology students in outdoor field expedition examining rock outcrop, smiles, authentic documentary realism.',
        scientificNotes: 'La nueva generación de paleontólogos colombianos lidera investigaciones globales.'
      },
      {
        clipNumber: 4,
        title: 'Gran cierre: COLOMBIA FÓSIL',
        durationSeconds: 7,
        visualAction: 'Un amanecer glorioso sobre los Andes con el logotipo oficial de la serie: COLOMBIA FÓSIL: Un viaje a través del tiempo.',
        cameraMovement: 'Gran plano cenital ascendente hacia el cielo iluminado',
        onScreenText: 'COLOMBIA FÓSIL · Conoce, valora y protege nuestro patrimonio',
        aiVideoPrompt: 'Epic sunrise over the majestic Colombian Andes mountains with sun rays breaking through mountain clouds, inspiring and majestic documentary closing shot.',
        scientificNotes: 'Serie producida bajo estándares de divulgación científica y rigor paleontológico.'
      }
    ]
  }
];
