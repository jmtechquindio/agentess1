# Arquitectura de producción audiovisual — Colombia Fósil

**Versión:** 1.0  
**Fecha:** 2026-11-26  
**Estado:** diseño funcional; no implica que la automatización esté desplegada.

## 1. Objetivo

Convertir la base de conocimiento paleontológico en paquetes editoriales y audiovisuales reutilizables para:

- Sitio web Colombia Fósil.
- Instagram.
- Facebook.
- TikTok.
- YouTube (Shorts y, cuando el tema lo justifique, videos horizontales de mayor duración).

Una investigación validada debe ser la fuente única de todos los formatos. No crear cinco investigaciones distintas ni copiar el mismo archivo sin adaptar duración, encuadre, título, descripción y subtítulos.

## 2. Principios editoriales y científicos

1. La base de conocimiento es la fuente de verdad; el modelo generativo no es una fuente científica.
2. Cada afirmación factual del guion debe enlazar a uno o más identificadores de afirmación y referencias.
3. Separar explícitamente: hecho documentado, interpretación científica, hipótesis, reconstrucción artística y recurso ilustrativo.
4. No presentar una reconstrucción de IA como fotografía de un fósil real.
5. No inventar nombres taxonómicos, fechas, medidas, localidades, códigos de colección, citas, voces de investigadores ni declaraciones.
6. La publicación automática solo se habilita para paquetes que superen todas las validaciones técnicas, científicas, visuales, legales y de plataforma.
7. Un fallo o una incertidumbre esencial bloquea la publicación; no se resuelve mediante una puntuación promedio.

## 3. Flujo de producción

`INGESTA → NORMALIZACIÓN → VERIFICACIÓN → PLAN EDITORIAL → GUION → STORYBOARD → PRODUCCIÓN → CONTROL DE CALIDAD → ADAPTACIÓN → PUBLICACIÓN → MÉTRICAS`

### Etapa A. Ingesta

- Importar registros existentes del repositorio y nuevas fuentes institucionales/científicas.
- Guardar URL canónica, institución/autores, fecha de publicación, fecha de consulta, DOI/identificador y fragmento/página/figura de soporte.
- Detectar duplicados por DOI, URL, código de espécimen y nombre normalizado.
- No rastrear ni descargar material que prohíba el sitio de origen.

### Etapa B. Normalización y verificación

- Crear registros separados para taxones, especímenes, localidades, unidades estratigráficas, colecciones, fuentes, imágenes y afirmaciones.
- Evaluar cada afirmación de forma independiente.
- Contrastar taxonomía, edad, estratigrafía, localidad y contexto.
- Mantener discrepancias y niveles de incertidumbre.
- El registro solo puede alimentar publicación automática si está marcado `verificado` y no tiene bloqueos.

### Etapa C. Selección editorial

El planificador selecciona temas según:
- Calidad y completitud de evidencia.
- Relevancia educativa y diversidad temática/regional.
- Ausencia de publicación reciente del mismo tema.
- Disponibilidad de recursos visuales con derechos claros.
- Adecuación al formato y duración.

No seleccionar un tema solo por ser llamativo si la evidencia es débil.

### Etapa D. Guion y paquete narrativo

Generar:
- Objetivo de aprendizaje y audiencia.
- Gancho inicial sin exageraciones.
- Guion con marcas de tiempo y pronunciación de nombres científicos.
- Afirmaciones vinculadas a fuentes.
- Texto en pantalla, narración, subtítulos y llamada a la acción.
- Bibliografía/créditos visibles y descripción ampliada.
- Aviso de reconstrucción cuando se utilice arte generativo.

### Etapa E. Storyboard y activos

Cada escena debe indicar:
- Duración, plano, movimiento y función narrativa.
- Tipo de activo: fotografía documental, imagen de colección, mapa, gráfico, animación o reconstrucción.
- Fuente, crédito, licencia y restricciones del activo.
- Prompt de generación, si corresponde, con instrucción explícita de no falsificar evidencia.
- Texto alternativo y subtítulo.

**Regla visual:** fotografías de fósiles reales deben conservar su crédito y referencia junto a la imagen en el sitio web. En video, los créditos deben aparecer en pantalla cuando sea legible y siempre en la descripción o ficha asociada. Una reconstrucción no puede llevar pie de foto que la haga pasar por espécimen real.

### Etapa F. Producción audiovisual

Estilo mixto:
- Documental científico: piezas, estratos, mapas, contextos y fuentes.
- Divulgación dinámica: preguntas, comparaciones y explicaciones breves.
- Cinematográfico: reconstrucciones ambientales y animaciones, claramente rotuladas como interpretaciones visuales.

Narración mixta:
- Voz sintética con pronunciación revisada.
- Modalidad sin narrador: texto, música y efectos.
- Música y efectos solo con licencia compatible o creación original documentada.
- No clonar voces de personas reales sin autorización expresa.

### Etapa G. Control de calidad automático

Bloqueos obligatorios:
- Afirmación factual sin referencia verificable.
- Registro no verificado o con discrepancia crítica.
- Foto sin origen, crédito o licencia/permiso de uso.
- Reconstrucción confundible con fotografía documental.
- Nombre científico o cifra no presente en el registro validado.
- Subtítulos faltantes o desincronizados.
- Audio saturado, silencios/errores de render o archivo corrupto.
- Formato, duración, dimensiones o metadatos incompatibles con el canal.
- Duplicado o contenido ya publicado.
- Falta de credenciales, permisos o respuesta de la plataforma.

Pruebas recomendadas: revisión de guion, comparación de afirmaciones con fuentes, OCR de rótulos, comprobación de subtítulos, análisis de audio, inspección de fotogramas y reproducción completa del archivo final.

### Etapa H. Adaptación por canal

Crear derivados del mismo paquete, no copias idénticas sin adaptación:

| Canal | Entregable | Consideraciones |
|---|---|---|
| Web | Video + artículo + fuentes + créditos | Referencias completas, imagen con pie y licencia |
| Instagram | Reel vertical, portada, copy | Zona segura, subtítulos y descripción |
| Facebook | Reel y copy contextual | Enlace al artículo cuando corresponda |
| TikTok | Video vertical, copy y etiquetas | Gancho claro; evitar afirmaciones sensacionalistas |
| YouTube | Short vertical y, si aplica, video largo | Título, descripción, fuentes, capítulos y miniatura |

Los límites técnicos y políticas de publicación deben consultarse en la documentación oficial de cada plataforma al implementar el conector, porque pueden cambiar.

## 4. Estados del paquete

- `idea`: tema seleccionado.
- `investigacion`: recopilando evidencia.
- `bloqueado_ciencia`: evidencia insuficiente o conflicto.
- `guion_borrador`: guion generado.
- `bloqueado_derechos`: derechos de imagen/audio sin resolver.
- `listo_produccion`: evidencia y guion aprobados por reglas.
- `renderizando`: producción en curso.
- `qa_fallido`: uno o más controles fallaron.
- `listo_publicar`: todas las pruebas obligatorias aprobadas.
- `publicado_parcial`: publicado en algunos canales; otros fallaron.
- `publicado`: publicado en todos los canales habilitados.
- `retirado`: retirado por corrección, derechos o solicitud.

## 5. Publicación automática y seguridad

La opción elegida para Colombia Fósil es publicación automática condicionada por validaciones. Diseño recomendado:

1. Publicar únicamente el estado `listo_publicar`.
2. Usar credenciales oficiales y OAuth; nunca guardar tokens en el repositorio.
3. Guardar secretos en el gestor de secretos del entorno de ejecución.
4. Aplicar permisos mínimos y separar cuentas por plataforma.
5. Registrar ID/URL de cada publicación, fecha, canal, versión del archivo y respuesta de API.
6. Reintentar solo errores transitorios; no duplicar publicaciones.
7. Si un canal falla, registrar `publicado_parcial` y continuar con los demás sin volver a publicar los exitosos.
8. Disponer de mecanismo de pausa global y retirada/corrección.
9. No activar publicación real hasta verificar permisos, políticas, límites y cuentas de cada plataforma.

**Importante:** GitHub Pages es alojamiento estático; por sí solo no ejecuta procesos de render ni almacena secretos de publicación. La automatización necesita un servicio de backend/ejecución programada y almacenamiento de medios.

## 6. Cadencia y operación

La frecuencia debe ser configurable desde una cola editorial. Se puede iniciar con una meta de hasta dos piezas editoriales al día, pero no forzar dos videos si la evidencia, la calidad o el tiempo de render no alcanzan. Un paquete maestro puede producir varios derivados por canal.

La programación debe considerar:
- zona horaria `America/Bogota`;
- ventana y frecuencia por canal;
- límites de API y cuotas;
- cola, prioridad, reintentos y caducidad;
- no publicar dos veces el mismo tema/archivo.

## 7. Métricas y mejora

Registrar por canal:
- impresiones/alcance, reproducciones y retención;
- tiempo medio y porcentaje de visualización;
- interacciones, guardados, compartidos y clics al sitio;
- errores de publicación, reclamaciones y retiradas;
- temas, formatos y aperturas que funcionan mejor.

Las métricas optimizan distribución y narrativa, nunca modifican los hechos científicos.

## 8. Componentes técnicos propuestos

1. **Repositorio de conocimiento:** GitHub `colombia-fosil`; versionado de fuentes, afirmaciones, registros y guiones.
2. **Ingestor:** tareas programadas para consultar fuentes permitidas y detectar novedades.
3. **Validador:** reglas deterministas y lista de bloqueos.
4. **Planificador/editorial:** crea la cola de temas y paquetes.
5. **Generador:** LLM para guion/storyboard; herramientas audiovisuales para voz, imagen, animación y render.
6. **Almacenamiento de medios:** originales, proyectos, renders y miniaturas con versiones.
7. **Orquestador:** tareas, estados, reintentos y bitácora.
8. **Publicadores:** conectores oficiales de cada plataforma.
9. **Panel de control:** cola, estado, fuentes, licencias, errores y métricas.
10. **Sitio web:** consume artículos/videos publicados y expone bibliografía y créditos.

## 9. Fases de implementación

- **Fase 1 — Base:** normalizar registros, fuentes, afirmaciones, imágenes y licencias.
- **Fase 2 — Piloto editorial:** generar guiones/storyboards y un paquete de video; verificarlo manualmente.
- **Fase 3 — Render y QA:** producir versiones vertical/horizontal y automatizar controles.
- **Fase 4 — Publicación:** conectar primero un canal de prueba; después habilitar los demás.
- **Fase 5 — Operación:** programación, métricas, alertas, pausa y mantenimiento.

## 10. Criterio de aceptación del sistema

El sistema no se considera listo para publicación automática hasta demostrar con un piloto:
- trazabilidad de cada afirmación hasta la fuente;
- correspondencia y derechos de todos los activos;
- reproducción íntegra y calidad audiovisual;
- adaptación correcta a cada plataforma;
- publicación sin duplicados y registro de IDs;
- recuperación ante fallos parciales;
- pausa global funcional y mecanismo de corrección/retirada.

**Estado actual:** arquitectura documentada. No se han conectado cuentas sociales, generado videos ni activado publicaciones.
