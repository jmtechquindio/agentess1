# Base de conocimiento — Colombia Fósil

## Propósito y alcance
Repositorio editorial de datos paleontológicos colombianos para divulgación. Esta base documenta criterios y estructura; no reemplaza publicaciones científicas ni certifica por sí sola los registros existentes en `src/data/episodes.ts`.

## Principios
- Separar hechos documentados, interpretaciones, hipótesis y reconstrucciones visuales.
- No inferir localidad, edad, identificación taxonómica, código de espécimen, institución, autoría o licencia cuando la fuente no lo indique.
- Cada afirmación científica concreta debe enlazar a una fuente identificable.
- Las fotografías deben corresponder al ejemplar o contexto descrito; mostrar crédito y licencia junto a la imagen.
- Mantener fecha de consulta y estado de revisión. Los datos pendientes no deben presentarse como verificados.
- La aprobación editorial debe ser humana; la automatización puede preparar borradores, no certificar evidencia.

## Fuentes prioritarias para investigar
Consultar la ficha o publicación específica y registrar URL persistente, autor/institución, fecha y páginas/identificador. La mera pertenencia a una institución no valida una afirmación.

- Servicio Geológico Colombiano (SGC): https://www.sgc.gov.co/
- Museo Geológico Nacional José Royo y Gómez (SGC), colecciones: https://www2.sgc.gov.co/sgc/Museo/Colecciones/Paginas/default.aspx
- Inventario Nacional Geológico y Paleontológico (INGEP): https://www2.sgc.gov.co/patrimonio/decreto-1353-2018/Paginas/INGEP.aspx
- Patrimonio Geológico y Paleontológico (SGC): https://www2.sgc.gov.co/patrimonio/Paginas/patrimonio-geologico.aspx
- Decreto 1353 de 2018 y Resolución D-192 de 2022 (SGC): https://www2.sgc.gov.co/patrimonio/decreto-1353-2018/Paginas/Inicio.aspx
- Investigación y colecciones del Museo Geológico Nacional: https://www2.sgc.gov.co/museo-geologico/investigaciones/Paginas/que-hacemos.aspx
- Instituto de Investigación de Recursos Biológicos Alexander von Humboldt: https://www.humboldt.org.co/
- Smithsonian National Museum of Natural History: https://naturalhistory.si.edu/
- Florida Museum of Natural History: https://www.floridamuseum.ufl.edu/
- Publicaciones científicas: DOI, revista y artículo original; priorizar descripción/revisión taxonómica y literatura estratigráfica pertinente.
- Repositorios universitarios: usar tesis o informes como fuentes complementarias, identificando su naturaleza y estado de revisión.

## Esquema mínimo de cada registro
- `id` estable y `slug`
- nombre común y nombre científico (con autoría taxonómica si la fuente la ofrece)
- clasificación taxonómica y nivel de certeza
- edad/intervalo, unidad estratigráfica y localidad; indicar precisión geográfica permitida
- espécimen/código de colección, institución custodiante y tipo de material
- resumen divulgativo y afirmaciones clave, cada una vinculada a fuente
- referencias bibliográficas completas, DOI/URL y páginas o sección relevante
- evidencia visual: URL original, descripción, ejemplar asociado, institución, autor/crédito, licencia y condiciones de reutilización
- estado: `pendiente`, `en_revision`, `verificado` o `no_publicable`
- revisor, fecha de revisión, fecha de consulta y notas/contradicciones

## Estados editoriales
- **Pendiente:** faltan fuentes o metadatos esenciales.
- **En revisión:** fuentes reunidas; falta corroboración o revisión experta.
- **Verificado:** afirmaciones principales corroboradas por fuentes específicas y evidencia trazable.
- **No publicable:** evidencia insuficiente, conflicto no resuelto o derechos de imagen no claros.

No usar “verificado” como sinónimo de “el dato parece plausible” ni por el solo hecho de incluir una cita bibliográfica.

## Revisión inicial de la base existente
La revisión estática encontró 20 episodios en `src/data/episodes.ts`. Cada uno contiene citas y un objeto `realPhoto`, pero la presencia de esos campos no demuestra su exactitud. Antes de reutilizarlos como conocimiento validado, comprobar individualmente:
1. que la cita existe y respalda la afirmación exacta;
2. que la identificación, edad, formación y localidad concuerdan con la fuente;
3. que código de espécimen e institución corresponden a la imagen;
4. que el enlace de imagen funciona y su licencia/crédito permiten el uso previsto;
5. que las afirmaciones de guion y notas científicas no exceden la evidencia.

Se observó además que algunas fichas editoriales están marcadas como pendientes. Conservar ese estado hasta completar la revisión.

## Flujo de incorporación
1. Registrar el tema o espécimen y la pregunta científica.
2. Buscar primero fuente primaria o catálogo institucional.
3. Capturar la referencia completa y el fragmento/página que respalda cada afirmación.
4. Contrastar taxonomía, edad, estratigrafía y localidad con una segunda fuente cuando sea posible.
5. Verificar por separado derechos y atribución de la imagen.
6. Redactar divulgación sin añadir detalles no sustentados.
7. Revisión humana; cambiar estado solo con evidencia registrada.
8. Registrar cambios y fecha de revisión.

## Registro maestro normalizado
- `docs/REGISTRO_MAESTRO.md`: inventario normalizado de los 20 episodios, campos canónicos, líneas de ampliación identificadas en INGEP y reglas de aceptación.

## Documentos complementarios
- `docs/INVENTARIO_EPISODIOS.md`: revisión de los 20 registros actuales y prioridades de corrección.
- `docs/CATALOGO_FUENTES.md`: fuentes institucionales consultadas, alcance y uso recomendado.

## Pendientes para ampliar el corpus
- Crear un inventario por episodio con campos: afirmación, fuente que la respalda, evidencia visual, discrepancias y estado.
- Priorizar los registros con estado “verificado” que no tengan respaldo documental individual comprobado.
- Resolver metadatos de fotografías y licencias antes de publicación.
- Añadir nuevos fósiles/regiones solo cuando exista documentación suficiente; no completar el corpus con datos inferidos.

## Límite de esta versión
Este documento establece el método y la estructura de conocimiento. No certifica científicamente los 20 episodios ni valida licencias, enlaces o especímenes. La validación requiere revisión registro por registro contra las fuentes originales.


## Integración con producción audiovisual

La base de conocimiento también alimenta el sistema de producción audiovisual multicanal. La producción debe derivar guiones y piezas de afirmaciones y fuentes ya verificadas; no debe tratar el texto generado por IA como evidencia.

- `docs/ARQUITECTURA_PRODUCCION_AUDIOVISUAL.md`: flujo desde ingesta hasta publicación, controles, estados, seguridad y fases.
- `docs/ESQUEMA_REGISTRO_CONOCIMIENTO.json`: esquema normalizado para estructurar taxones, especímenes, fuentes, afirmaciones y evidencia visual.
- `docs/PLANTILLA_PAQUETE_AUDIOVISUAL.md`: plantilla de guion, storyboard, activos, adaptaciones y control de calidad.

La publicación automática se habilita únicamente para paquetes `listo_publicar`. El diseño está documentado, pero no hay todavía generación, render, cuentas sociales ni publicación conectados.
