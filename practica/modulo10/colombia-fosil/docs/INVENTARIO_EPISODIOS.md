# Inventario de revisión — 20 episodios Colombia Fósil

**Fecha de corte:** 2026-11-26  
**Alcance:** inspección estática de `src/data/episodes.ts`; no equivale a validación paleontológica ni a verificación de derechos de imagen.  
**Regla de lectura:** todos los episodios quedan en estado operativo **EN REVISIÓN** hasta contrastar cada afirmación con su fuente primaria. El campo `verificationLevel` del código es un dato heredado, no una certificación de esta auditoría.

## Resumen

- Registros inspeccionados: 20.
- Registros con citas bibliográficas declaradas: 20.
- Registros con metadatos de imagen declarados: 20.
- Registros cuya identificación del espécimen, correspondencia foto-fósil, crédito y licencia quedaron comprobados de forma individual en esta revisión: **0**.
- Aprobación científica de los 20 episodios: **no otorgada**.

La existencia de una URL, un código de colección o una licencia escrita en el código no demuestra que el dato sea correcto. Las imágenes genéricas, reconstrucciones, fotografías de ejemplares de otros países y fotografías de paisajes deben diferenciarse claramente de evidencia directa de un fósil colombiano.

## Inventario por registro

| ID | Tema / taxón | Datos que deben contrastarse | Riesgo o tarea prioritaria | Estado |
|---:|---|---|---|---|
| 1 | Titanoboa cerrejonensis | Edad, Formación Cerrejón, localidad, estimación de tamaño y temperatura; código UF/IGM 1; custodios y licencia de la fotografía | La ficha mezcla instituciones y atribuye una licencia amplia sin adjuntar ficha de derechos. Revisar artículo original y registro del espécimen/foto | En revisión |
| 2 | Monquirasaurus boyacensis | Combinación taxonómica vigente, historia nomenclatural, longitud, edad, localidad y código JVP-001 | Verificar directamente Noè & Gómez-Pérez (2021), la ficha del Museo El Fósil y la licencia exacta de Wikimedia | En revisión |
| 3 | Ammonoidea | Taxones, biozonas, edades y formaciones citadas | La imagen genérica de ammonite no prueba procedencia colombiana ni representa necesariamente los géneros nombrados. Reemplazar o rotular como ilustrativa | En revisión |
| 4 | Formación Paja | Edad, extensión, litología, unidades internas y condición de Lagerstätte | Las citas declaradas requieren comprobación bibliográfica; verificar que la foto sea del afloramiento descrito y no una imagen genérica | En revisión |
| 5 | Pterygotus cf. bolivianus / euriptéridos | Existencia del registro colombiano, determinación taxonómica, Formación Cuche y edad | La atribución `cf.` debe conservarse; verificar el artículo primario y el ejemplar. La foto genérica no prueba que sea el fósil colombiano citado | En revisión |
| 6 | Pterosauria indet. | Registro de Santander, localidad, formación y descripción anatómica | Confirmar la publicación primaria y el número de colección. No asociar una imagen genérica de hueso neumático al ejemplar sin trazabilidad | En revisión |
| 7 | Bosque paleoceno de Cerrejón | Edad, flora, registro de hojas, interacciones planta-insecto y citas | Confirmar el artículo de PNAS y el material fotográfico concreto. Distinguir reconstrucción de evidencia fósil | En revisión |
| 8 | Fauna de La Venta | Edad, unidades del Grupo Honda, intervalo Laventense, localidades y composición faunística | Separar fotografía del paisaje de evidencia fósil. Contrastar estratigrafía y bioestratigrafía con fuentes primarias | En revisión |
| 9 | Purussaurus neivensis | Identificación, edad, localidad, unidad estratigráfica y medidas | La URL de imagen menciona *Purussaurus brasiliensis*, mientras el registro trata *P. neivensis*: posible discordancia taxonómica/fotográfica que debe resolverse antes de publicar | En revisión |
| 10 | Orogenia Andina | Cronología, mecanismos tectónicos y evolución diferenciada de las cordilleras | Las citas generales no bastan para respaldar cada afirmación. Una foto de pliegue no demuestra por sí sola su ubicación ni edad | En revisión |
| 11 | Sedimentología | Definiciones de ambientes, estructuras y ejemplos colombianos | La leyenda atribuye procesos concretos a una lámina petrográfica; revisar si la imagen y la interpretación realmente los permiten | En revisión |
| 12 | Tafonomía | Definiciones de permineralización, reemplazo, diagénesis y ejemplos locales | La descripción de la foto afirma un caso de Villa de Leyva y una colección concreta; requiere catálogo y derechos verificables | En revisión |
| 13 | Pseudofósiles | Criterios para diferenciar dendritas, concreciones y fósiles | No presentar una imagen genérica como pieza de una colección SGC sin número o ficha. Verificar la referencia normativa/bibliográfica citada | En revisión |
| 14 | Geocronología | Alcance de U-Pb, Ar-Ar, bioestratigrafía y aplicación a Colombia | La imagen de circones no prueba que procedan de una muestra colombiana ni del laboratorio indicado | En revisión |
| 15 | Patrimonio y conservación | Normativa vigente, procedimientos, autoridad competente y protocolos | Corregir cualquier atribución normativa imprecisa: el Decreto 1353 de 2018 y la Resolución D-192 de 2022 deben consultarse en su texto oficial. No inferir protocolos desde una foto | En revisión |
| 16 | Paleogeografía | Distribución de mares y tierras emergidas en diferentes intervalos | Evitar la afirmación absoluta “jamás estuvo sumergido” sin delimitar área, intervalo y evidencia. La foto de paisaje no sustituye un mapa paleogeográfico | En revisión |
| 17 | Carbón paleoceno | Edad de mantos, unidades, paleovegetación y relación con eventos climáticos | Revisar si las referencias respaldan todas las edades y cuencas nombradas. La imagen debe identificarse como afloramiento colombiano concreto | En revisión |
| 18 | Fósiles en montañas | Estratigrafía, paleogeografía y levantamiento tectónico | Confirmar la localidad y procedencia de la imagen de fósiles marinos; evitar usar una foto genérica como evidencia in situ | En revisión |
| 19 | Fauna del Mioceno | Taxones, cronología, Grupo Honda y localidad de cada hallazgo | La imagen de dientes atribuida a taxones concretos requiere catálogo y procedencia. Revisar nomenclatura y referencias primarias | En revisión |
| 20 | Síntesis geológica de Colombia | Escala temporal, unidades, inventarios y alcance de la síntesis | La referencia “The Geology of Colombia” debe completarse con volumen/capítulo/autores y enlace; la fotografía de vitrinas no acredita por sí sola una colección nacional | En revisión |

## Orden de trabajo recomendado

### Prioridad 1 — Resolver riesgos de evidencia
1. Episodio 9: discordancia visible entre el taxón del artículo y el nombre incluido en la URL de la imagen.
2. Episodios 3, 5 y 6: imágenes genéricas o atribuciones taxonómicas que necesitan asociación con un ejemplar colombiano.
3. Episodios 1 y 2: comprobar códigos de espécimen, custodios, identificación, créditos y permisos.
4. Episodios 7, 8, 12, 14, 15, 17, 18, 19 y 20: revisar procedencia y derechos de cada imagen.

### Prioridad 2 — Verificación científica
Para cada episodio, desglosar el texto en afirmaciones atómicas (taxón, edad, localidad, formación, medidas, ambiente y paleoecología). Registrar para cada afirmación la fuente que la respalda, página/sección y cita literal breve o paráfrasis precisa.

### Prioridad 3 — Actualizar el código
- No cambiar `verificationLevel` a `verificado` por la sola presencia de referencias.
- Añadir a cada imagen: URL de página de origen, autor, licencia identificable, fecha de consulta y evidencia de correspondencia con el ejemplar.
- Cuando la imagen sea ilustrativa o de otro ejemplar, rotularla expresamente como tal y no como “fotografía real del fósil colombiano”.
- Si no se consigue evidencia suficiente, retirar la imagen o dejar la ficha sin imagen.

## Criterio de cierre

Un episodio solo puede pasar a **VERIFICADO** cuando las afirmaciones centrales están respaldadas por publicaciones o registros institucionales específicos, la identificación/localidad/edad son consistentes, y los derechos de cualquier imagen están documentados. Si la fuente no permite confirmar una afirmación, debe rebajarse su precisión o eliminarse.
