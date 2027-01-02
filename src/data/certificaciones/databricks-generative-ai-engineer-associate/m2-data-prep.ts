import type { QuestionRound } from '../types';

const O1 = 'Apply a chunking strategy for a given document structure and model constraints';
const O2 = 'Filter extraneous content in source documents that degrades quality of a RAG application';
const O3 = 'Choose the appropriate Python package to extract document content from provided source data and format';
const O4 = 'Define operations and sequence to write given chunked text into Delta Lake tables in Unity Catalog';
const O5 = 'Identify needed source documents that provide necessary knowledge and quality for a given RAG application';
const O6 = 'Use tools and metrics to evaluate retrieval performance';
const O7 = 'Design retrieval systems using advanced chunking strategies';
const O8 = 'Explain the role of re-ranking in the information retrieval process';

const DOCS = 'https://docs.databricks.com/aws/en';
const D_PIPELINE = `${DOCS}/agents/tutorials/ai-cookbook/quality-data-pipeline-rag`;
const D_MODELS = `${DOCS}/machine-learning/foundation-model-apis/supported-models`;
const D_PARSE = `${DOCS}/sql/language-manual/functions/ai_parse_document`;
const D_PREP = `${DOCS}/sql/language-manual/functions/ai_prep_search`;
const D_BINARY = `${DOCS}/query/formats/binary`;
const D_CREATE_INDEX = `${DOCS}/ai-search/create-ai-search`;
const D_CDF = `${DOCS}/tables/features/change-data-feed`;
const D_JUDGES = `${DOCS}/mlflow3/genai/eval-monitor/concepts/judges`;
const D_QUERY = `${DOCS}/ai-search/query-ai-search`;
const D_QUALITY = `${DOCS}/ai-search/retrieval-quality`;
const D_QUALITY_EVAL = `${DOCS}/ai-search/retrieval-quality-eval`;

export const m2: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm2-a1',
				objective: O1,
				kind: 'scenario',
				stem: 'A documentation team keeps product guides in Markdown. Each `##` section covers one procedure. Most sections have 200 to 400 tokens, and a few exceed 1,500 tokens. The embedding model is `databricks-bge-large-en`, which has a 512-token window.\n\nWhich chunking strategy fits best?',
				options: [
					'One chunk per document, so that no procedure is ever split across two different chunks',
					'Fixed chunks of 1,500 tokens with 200 tokens of overlap, ignoring the Markdown headers',
					'One chunk per sentence, so that every chunk stays far below the limit of the embedding model',
					'Split on headers, then split only oversized sections below 512 tokens with overlap, keeping the heading',
				],
				stemEs: 'Un equipo de documentación mantiene guías de producto en Markdown. Cada sección `##` cubre un procedimiento. La mayoría de las secciones tiene entre 200 y 400 tokens, y unas pocas superan los 1,500 tokens. El modelo de embeddings es `databricks-bge-large-en`, que tiene una ventana de 512 tokens.\n\n¿Qué estrategia de chunking encaja mejor?',
				optionsEs: [
					'Un chunk por documento, para que ningún procedimiento quede dividido entre dos chunks distintos',
					'Chunks fijos de 1,500 tokens con 200 tokens de solapamiento, ignorando los encabezados de Markdown',
					'Un chunk por oración, para que cada chunk quede muy por debajo del límite del modelo de embeddings',
					'Dividir por encabezados y luego dividir solo las secciones demasiado grandes por debajo de 512 tokens, con solapamiento y conservando el encabezado',
				],
				answer: 3,
				explanation:
					'Header-based splitting respects the structure (one procedure per chunk) and the second, recursive split keeps the few long sections inside the 512-token window, with overlap and the heading preserving context. A whole document or 1,500-token chunks exceed the window, so the text beyond it is not represented in the embedding. One chunk per sentence fits, but it destroys the context of each procedure.',
				trap: 'Check the embedding window first: any chunk above it loses content.',
				explanationEs:
					'Dividir por encabezados respeta la estructura (un procedimiento por chunk) y la segunda división, recursiva, mantiene las pocas secciones largas dentro de la ventana de 512 tokens, mientras el overlap y el encabezado conservan el contexto. Un documento completo o chunks de 1.500 tokens superan la ventana, así que el texto que queda fuera no se representa en el embedding. Un chunk por oración cabe, pero destruye el contexto de cada procedimiento.',
				trapEs: 'Revisa primero la ventana del modelo de embeddings: todo chunk que la supere pierde contenido.',
				docs: [D_PIPELINE, D_MODELS],
			},
			{
				id: 'm2-a2',
				objective: O2,
				kind: 'scenario',
				stem: 'A RAG assistant indexes policy PDFs from a shared drive, parsed with `ai_parse_document`. Retrieved chunks are often filled with the repeated page header, footer and page number, and the top results frequently contain several near-identical copies of the same policy, some of them old drafts.\n\nWhich TWO preprocessing steps address these problems?',
				options: [
					'Increase the number of retrieved chunks so that useful ones are more likely to appear',
					'Drop `page_header`, `page_footer` and `page_number` elements from the parsed output before chunking',
					'Increase the chunk overlap so that headers are shared between neighbouring chunks',
					'Deduplicate near-identical documents, for example with MinHash, and keep the latest approved version',
					'Replace the generation model with one that has a larger context window',
				],
				stemEs: 'Un asistente RAG indexa PDF de políticas de una unidad compartida, analizados con `ai_parse_document`. Los chunks recuperados suelen estar llenos del encabezado, el pie y el número de página repetidos, y los primeros resultados contienen con frecuencia varias copias casi idénticas de la misma política, algunas de ellas borradores antiguos.\n\n¿Qué DOS pasos de preprocesamiento resuelven estos problemas?',
				optionsEs: [
					'Aumentar el número de chunks recuperados para que sea más probable que aparezcan los útiles',
					'Eliminar los elementos `page_header`, `page_footer` y `page_number` de la salida analizada antes del chunking',
					'Aumentar el solapamiento de los chunks para que los encabezados se compartan entre chunks vecinos',
					'Deduplicar los documentos casi idénticos, por ejemplo con MinHash, y conservar la última versión aprobada',
					'Reemplazar el modelo de generación por uno con una ventana de contexto más grande',
				],
				answer: [1, 3],
				explanation:
					'`ai_parse_document` labels each element with a type, so page furniture can be removed before chunking. Near-duplicates can be found with locality-sensitive hashing such as MinHash, keeping the authoritative version. Retrieving more chunks or using a larger context window only sends more of the same noise to the model, and more overlap repeats the headers even more.',
				trap: 'Noise is removed in the data pipeline; retrieval and model settings only move it around.',
				explanationEs:
					'`ai_parse_document` etiqueta cada elemento con un tipo, así que se pueden quitar los encabezados, pies y números de página antes del chunking. Los documentos casi duplicados se detectan con locality-sensitive hashing, como MinHash, y se conserva la versión oficial. Recuperar más chunks o usar una ventana de contexto más grande solo le envía al modelo más del mismo ruido, y más overlap repite aún más los encabezados.',
				trapEs: 'El ruido se elimina en el pipeline de datos; los ajustes de recuperación y del modelo solo lo mueven de lugar.',
				docs: [D_PARSE, D_PIPELINE],
			},
			{
				id: 'm2-a3',
				objective: O3,
				kind: 'scenario',
				stem: 'The sources for a RAG application are HTML pages exported from an intranet. The article text is mixed with navigation menus, sidebars and scripts, and only the article body should be indexed.\n\nWhich Python package should the engineer use?',
				options: ['`BeautifulSoup`', '`pytesseract`', '`pypdf`', '`python-docx`'],
				stemEs: 'Las fuentes de una aplicación RAG son páginas HTML exportadas de una intranet. El texto del artículo está mezclado con menús de navegación, barras laterales y scripts, y solo se debe indexar el cuerpo del artículo.\n\n¿Qué paquete de Python debe usar el ingeniero?',
				answer: 0,
				explanation:
					'BeautifulSoup parses HTML, so the engineer can select the article element and discard navigation and script tags. `pytesseract` is OCR for images, `pypdf` reads PDF files and `python-docx` reads Word files; none of them parses HTML. The managed function `ai_parse_document` does not list HTML among its supported formats either.',
				trap: 'Choose by file format: HTML → BeautifulSoup, images → OCR, PDF → pypdf, Word → python-docx.',
				explanationEs:
					'BeautifulSoup procesa HTML, así que el ingeniero puede seleccionar el elemento del artículo y descartar la navegación y las etiquetas de script. `pytesseract` es OCR para imágenes, `pypdf` lee archivos PDF y `python-docx` lee archivos de Word; ninguno procesa HTML. La función administrada `ai_parse_document` tampoco incluye HTML entre sus formatos admitidos.',
				trapEs: 'Elige según el formato del archivo: HTML → BeautifulSoup, imágenes → OCR, PDF → pypdf, Word → python-docx.',
				docs: [D_PIPELINE, D_PARSE],
			},
			{
				id: 'm2-a4',
				objective: O4,
				kind: 'scenario',
				stem: 'A DataFrame holds chunked text and the path of each source file. The team needs a Databricks AI Search index on a standard endpoint that computes the embeddings and picks up new and changed chunks on every sync.\n\nWhich sequence should the engineer follow?',
				options: [
					'Write the chunks as Parquet files to a Unity Catalog volume, then create a Delta Sync index that points to the volume',
					'Create a Direct Vector Access index, then load the DataFrame into the index with `saveAsTable`',
					'Add a unique chunk ID, write to a Unity Catalog Delta table with change data feed enabled, then create a Delta Sync index on it',
					'Write to a Delta table without any key, collect it to pandas and create the index from the DataFrame in memory',
				],
				stemEs: 'Un DataFrame contiene texto dividido en chunks y la ruta de cada archivo de origen. El equipo necesita un índice de Databricks AI Search en un endpoint estándar que calcule los embeddings y tome los chunks nuevos y modificados en cada sincronización.\n\n¿Qué secuencia debe seguir el ingeniero?',
				optionsEs: [
					'Escribir los chunks como archivos Parquet en un volumen de Unity Catalog y luego crear un índice Delta Sync que apunte al volumen',
					'Crear un índice Direct Vector Access y luego cargar el DataFrame en el índice con `saveAsTable`',
					'Agregar un ID de chunk único, escribir en una tabla Delta de Unity Catalog con change data feed activado y luego crear un índice Delta Sync sobre ella',
					'Escribir en una tabla Delta sin ninguna clave, llevarla a pandas y crear el índice a partir del DataFrame en memoria',
				],
				answer: 2,
				explanation:
					'A Delta Sync index reads from a table in Unity Catalog, needs a primary key and, on standard endpoints, relies on the change data feed to process only what changed (tables with row tracking get it automatically). A volume with Parquet files is not an index source. A Direct Vector Access index is maintained by the application through the SDK or REST API, not with `saveAsTable`, and does not sync from a table. An in-memory DataFrame cannot be a source, and a primary key is required.',
				trap: 'Order: chunk ID → Delta table in UC → change data feed → endpoint and Delta Sync index.',
				explanationEs:
					'Un Delta Sync index lee de una tabla de Unity Catalog, necesita una clave primaria y, en endpoints estándar, usa el change data feed para procesar solo lo que cambió (las tablas con row tracking lo obtienen automáticamente). Un volumen con archivos Parquet no sirve como fuente del índice. Un Direct Vector Access index lo mantiene la aplicación con el SDK o la REST API, no con `saveAsTable`, y no se sincroniza desde una tabla. Un DataFrame en memoria no puede ser la fuente, y la clave primaria es obligatoria.',
				trapEs: 'Orden: ID del chunk → tabla Delta en UC → change data feed → endpoint y Delta Sync index.',
				docs: [D_CREATE_INDEX, D_CDF],
			},
			{
				id: 'm2-a5',
				objective: O6,
				kind: 'scenario',
				stem: 'A team has an evaluation dataset with user questions and the expected facts for each answer. Answers are often incomplete, and they want to measure whether the retriever returns all the information needed to produce those facts.\n\nWhich MLflow built-in judge should they use?',
				options: ['`RetrievalGroundedness`', '`RetrievalSufficiency`', '`RelevanceToQuery`', '`Safety`'],
				stemEs: 'Un equipo tiene un dataset de evaluación con preguntas de usuarios y los hechos esperados en cada respuesta. Las respuestas suelen estar incompletas, y quieren medir si el retriever devuelve toda la información necesaria para producir esos hechos.\n\n¿Qué judge integrado de MLflow deben usar?',
				answer: 1,
				explanation:
					'`RetrievalSufficiency` compares the retrieved context with the ground truth and checks that it contains what is needed, so it requires expectations. `RetrievalGroundedness` checks that the response is supported by whatever was retrieved, even if something is missing. `RelevanceToQuery` judges whether the response addresses the question. `Safety` looks for harmful content.',
				trap: 'Sufficiency = did we retrieve everything (needs ground truth). Groundedness = did the model stick to what was retrieved.',
				explanationEs:
					'`RetrievalSufficiency` compara el contexto recuperado con el ground truth y comprueba que contenga lo necesario, por eso requiere expectations. `RetrievalGroundedness` comprueba que la respuesta esté respaldada por lo que se recuperó, aunque falte algo. `RelevanceToQuery` evalúa si la respuesta atiende la pregunta. `Safety` busca contenido dañino.',
				trapEs: 'Sufficiency = ¿recuperamos todo? (necesita ground truth). Groundedness = ¿el modelo se ciñó a lo recuperado?',
				docs: [D_JUDGES],
			},
			{
				id: 'm2-a6',
				objective: O8,
				kind: 'scenario',
				stem: 'In a RAG chatbot, traces show that the chunk that answers the question is almost always among the top 50 results from AI Search, but often not among the 5 chunks sent to the LLM. The application can tolerate about one extra second of latency.\n\nWhat should the engineer do?',
				options: [
					'Enable reranking, so a second-stage model reorders the candidates before the best 5 are returned',
					'Send all 50 retrieved chunks to the LLM in the prompt of every single request',
					'Re-index all the documents with twice the current overlap between consecutive chunks',
					'Move the index to a storage-optimized endpoint and keep the same query settings',
				],
				stemEs: 'En un chatbot RAG, las trazas muestran que el chunk que responde la pregunta casi siempre está entre los 50 primeros resultados de AI Search, pero a menudo no está entre los 5 chunks que se envían al LLM. La aplicación tolera alrededor de un segundo extra de latencia.\n\n¿Qué debe hacer el ingeniero?',
				optionsEs: [
					'Activar el reranking, para que un modelo de segunda etapa reordene los candidatos antes de devolver los 5 mejores',
					'Enviar los 50 chunks recuperados al LLM en el prompt de cada solicitud',
					'Reindexar todos los documentos con el doble del solapamiento actual entre chunks consecutivos',
					'Mover el índice a un endpoint storage-optimized y mantener la misma configuración de consulta',
				],
				answer: 0,
				explanation:
					'Reranking is a second pass that scores each candidate against the query with a more precise model, which moves the right chunk into the few that reach the LLM, at a small latency cost. Sending 50 chunks raises cost and latency and adds distracting context. More overlap does not change how candidates are ordered. A storage-optimized endpoint is about capacity and cost, adds latency and does not improve ranking.',
				trap: 'Right document retrieved but ranked too low: rerank. Right document never retrieved: fix recall (chunking, hybrid search, filters).',
				explanationEs:
					'El reranking es una segunda pasada que puntúa cada candidato frente a la consulta con un modelo más preciso, y así el chunk correcto entra en los pocos que llegan al LLM, con un pequeño costo de latencia. Enviar 50 chunks sube el costo y la latencia y agrega contexto que distrae. Más overlap no cambia el orden de los candidatos. Un endpoint storage-optimized tiene que ver con capacidad y costo, agrega latencia y no mejora el ranking.',
				trapEs: 'Documento correcto recuperado pero muy abajo: rerank. Documento correcto que nunca se recupera: mejora el recall (chunking, búsqueda híbrida, filtros).',
				docs: [D_QUERY, D_QUALITY],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm2-b1',
				objective: O5,
				kind: 'scenario',
				stem: 'A company is building an assistant that answers repair and warranty questions about the appliances it sells today. Several document collections are available.\n\nWhich TWO should the engineer include in the corpus?',
				options: [
					'The service manuals for the current product models',
					'Marketing brochures that describe the history and values of the brand',
					'The warranty terms currently in force',
					'Draft warranty proposals that the legal team has not approved',
					'Manuals of products that were discontinued and are no longer supported',
				],
				stemEs: 'Una empresa construye un asistente que responde preguntas de reparación y garantía sobre los electrodomésticos que vende hoy. Hay varias colecciones de documentos disponibles.\n\n¿Cuáles DOS debe incluir el ingeniero en el corpus?',
				optionsEs: [
					'Los manuales de servicio de los modelos de producto actuales',
					'Folletos de marketing que describen la historia y los valores de la marca',
					'Los términos de garantía vigentes',
					'Borradores de propuestas de garantía que el equipo legal no ha aprobado',
					'Manuales de productos descontinuados que ya no tienen soporte',
				],
				answer: [0, 2],
				explanation:
					'The corpus must contain the authoritative, current knowledge that the expected questions need: service manuals for repairs and the warranty terms in force. Brochures add text that does not answer either kind of question. Unapproved drafts and manuals of unsupported products can be retrieved and produce confident but wrong answers.',
				trap: 'More documents is not better: keep what is relevant, current and approved.',
				explanationEs:
					'El corpus debe contener el conocimiento oficial y vigente que necesitan las preguntas esperadas: manuales de servicio para las reparaciones y los términos de garantía en vigor. Los folletos agregan texto que no responde ninguno de los dos tipos de pregunta. Los borradores sin aprobar y los manuales de productos sin soporte pueden recuperarse y producir respuestas seguras pero equivocadas.',
				trapEs: 'Más documentos no es mejor: conserva lo relevante, vigente y aprobado.',
				docs: [D_PIPELINE],
			},
			{
				id: 'm2-b2',
				objective: O7,
				kind: 'scenario',
				stem: 'In a RAG application over engineering standards, small chunks of about 200 tokens match user questions accurately, but the LLM often lacks the exceptions and conditions written in the surrounding paragraphs. Large chunks bring that context but retrieve much less precisely.\n\nWhich retrieval design solves both problems?',
				options: [
					'Use chunks of 100 tokens and retrieve a larger number of them for each question',
					'Index small child chunks and return the larger parent section of each match to the LLM',
					'Switch to semantic chunking and return only the chunk that matched the question',
					'Replace vector search with full-text keyword search over the large chunks',
				],
				stemEs: 'En una aplicación RAG sobre normas de ingeniería, los chunks pequeños de unos 200 tokens coinciden con precisión con las preguntas, pero al LLM suelen faltarle las excepciones y condiciones escritas en los párrafos de alrededor. Los chunks grandes aportan ese contexto, pero recuperan con mucha menos precisión.\n\n¿Qué diseño de recuperación resuelve ambos problemas?',
				optionsEs: [
					'Usar chunks de 100 tokens y recuperar una mayor cantidad para cada pregunta',
					'Indexar chunks hijos pequeños y devolver al LLM la sección padre, más grande, de cada coincidencia',
					'Cambiar a chunking semántico y devolver solo el chunk que coincidió con la pregunta',
					'Reemplazar la búsqueda vectorial por búsqueda de texto completo por palabras clave sobre los chunks grandes',
				],
				answer: 1,
				explanation:
					'Parent-child (small-to-big) retrieval searches over small, precise units and hands the model the bigger section they belong to. Smaller chunks lose even more context, and there is no guarantee the neighbours are retrieved. Semantic chunking improves boundaries, but the unit that is matched is still the only unit returned. Keyword search changes how matching works, not how much context comes back.',
				trap: '"Search small, return big" is parent-child retrieval.',
				explanationEs:
					'La recuperación parent-child (small-to-big) busca sobre unidades pequeñas y precisas y le entrega al modelo la sección más grande a la que pertenecen. Los chunks más pequeños pierden todavía más contexto, y nada garantiza que se recuperen los vecinos. El semantic chunking mejora los límites, pero lo que se devuelve sigue siendo solo la unidad que coincidió. La búsqueda por palabras clave cambia cómo se hace la coincidencia, no cuánto contexto regresa.',
				trapEs: '"Buscar en pequeño, devolver en grande" es recuperación parent-child.',
				docs: [D_QUALITY],
			},
			{
				id: 'm2-b3',
				objective: O7,
				kind: 'scenario',
				stem: 'An index holds chunks from the annual reports of many subsidiaries and years. A chunk such as "Operating costs fell 8% compared with the previous period" does not say which company or year it refers to, so the assistant often answers with figures from the wrong report.\n\nWhat should the engineer change in the data pipeline?',
				options: [
					'Increase the overlap until neighbouring chunks of the same report are almost identical',
					'Replace the embedding model with one that produces vectors with fewer dimensions',
					'Add the report title and section to each chunk before embedding, and keep company and year as filter columns',
					'Concatenate the reports of all subsidiaries and years into one document before chunking',
				],
				stemEs: 'Un índice contiene chunks de los informes anuales de muchas filiales y años. Un chunk como "Operating costs fell 8% compared with the previous period" ("Los costos operativos bajaron un 8% frente al periodo anterior") no dice a qué empresa ni a qué año se refiere, así que el asistente suele responder con cifras del informe equivocado.\n\n¿Qué debe cambiar el ingeniero en el pipeline de datos?',
				optionsEs: [
					'Aumentar el solapamiento hasta que los chunks vecinos del mismo informe sean casi idénticos',
					'Reemplazar el modelo de embeddings por uno que produzca vectores con menos dimensiones',
					'Agregar el título del informe y la sección a cada chunk antes del embedding, y mantener empresa y año como columnas de filtro',
					'Concatenar los informes de todas las filiales y años en un solo documento antes del chunking',
				],
				answer: 2,
				explanation:
					'Contextual enrichment puts the missing information inside the text that is embedded, and metadata columns let the query filter to the right company and year. `ai_prep_search` can generate this context-enriched text. More overlap still may not include the company name and multiplies records. Fewer dimensions do not add information. One giant document removes the boundaries between reports.',
				trap: 'A chunk must make sense on its own: add title, section and filterable metadata.',
				explanationEs:
					'El enriquecimiento contextual pone la información que falta dentro del texto que se convierte en embedding, y las columnas de metadatos permiten que la consulta filtre por la empresa y el año correctos. `ai_prep_search` puede generar este texto enriquecido con contexto. Más overlap puede seguir sin incluir el nombre de la empresa y multiplica los registros. Menos dimensiones no agregan información. Un único documento gigante elimina los límites entre informes.',
				trapEs: 'Un chunk debe entenderse por sí solo: agrega título, sección y metadatos filtrables.',
				docs: [D_QUALITY, D_PREP],
			},
			{
				id: 'm2-b4',
				objective: O1,
				kind: 'scenario',
				stem: 'An application uses an LLM with an 8,000-token context window. Instructions and the question of the user take up to 1,500 tokens, 1,000 tokens are reserved for the answer, and the retriever passes 10 chunks to the model.\n\nWhich is the largest of these chunk sizes that always fits?',
				options: ['256 tokens', '512 tokens', '800 tokens', '1,024 tokens'],
				stemEs: 'Una aplicación usa un LLM con una ventana de contexto de 8,000 tokens. Las instrucciones y la pregunta del usuario ocupan hasta 1,500 tokens, se reservan 1,000 tokens para la respuesta y el retriever pasa 10 chunks al modelo.\n\n¿Cuál es el mayor de estos tamaños de chunk que siempre cabe?',
				answer: 1,
				explanation:
					'The space left for context is 8,000 − 1,500 − 1,000 = 5,500 tokens, or 550 per chunk. 512 is the largest option under that limit (5,120 tokens in total). 256 also fits but is not the largest. 800 tokens need 8,000 tokens of context and 1,024 need 10,240, both far above the 5,500 available.',
				trap: 'Context budget = window − instructions − question − reserved output, then divide by the number of chunks.',
				explanationEs:
					'El espacio que queda para el contexto es 8.000 − 1.500 − 1.000 = 5.500 tokens, es decir, 550 por chunk. 512 es la opción más grande por debajo de ese límite (5.120 tokens en total). 256 también cabe, pero no es la más grande. Con 800 tokens se necesitan 8.000 tokens de contexto y con 1.024 se necesitan 10.240, ambos muy por encima de los 5.500 disponibles.',
				trapEs: 'Presupuesto de contexto = ventana − instrucciones − pregunta − salida reservada; luego divide entre el número de chunks.',
				docs: [D_QUALITY],
			},
			{
				id: 'm2-b5',
				objective: O6,
				kind: 'scenario',
				stem: 'A compliance team searches regulations with a RAG tool. Missing even one applicable clause is a serious problem, while a few irrelevant results are acceptable. The team has a labeled set of the relevant clauses for each test question.\n\nWhich retrieval metric should drive their experiments?',
				options: ['Time to first token', 'Precision@k', 'Mean reciprocal rank (MRR)', 'Recall@k'],
				stemEs: 'Un equipo de cumplimiento busca en regulaciones con una herramienta RAG. Omitir aunque sea una sola cláusula aplicable es un problema grave, mientras que unos pocos resultados irrelevantes son aceptables. El equipo tiene un conjunto etiquetado con las cláusulas relevantes para cada pregunta de prueba.\n\n¿Qué métrica de recuperación debe guiar sus experimentos?',
				optionsEs: [
					'Tiempo hasta el primer token',
					'Precision@k (precisión)',
					'Mean reciprocal rank (MRR, rango recíproco medio)',
					'Recall@k (exhaustividad)',
				],
				answer: 3,
				explanation:
					'Recall@k is the fraction of the known relevant documents that appear in the top k, which is what "do not miss any clause" means. Precision@k measures how clean the top k is, which matters less here. MRR only looks at the position of the first relevant result, so other missed clauses do not count. Time to first token is a latency metric.',
				trap: 'Cannot miss anything: recall. No junk at the top: precision. First good hit matters: MRR.',
				explanationEs:
					'Recall@k es la fracción de los documentos relevantes conocidos que aparece en los primeros k resultados, que es lo que significa "no omitir ninguna cláusula". Precision@k mide qué tan limpios están los primeros k resultados, algo menos importante aquí. MRR solo mira la posición del primer resultado relevante, así que no cuenta las demás cláusulas omitidas. Time to first token es una métrica de latencia.',
				trapEs: 'No se puede omitir nada: recall. Sin basura en los primeros resultados: precision. Importa el primer acierto: MRR.',
				docs: [D_QUALITY, D_QUALITY_EVAL],
			},
			{
				id: 'm2-b6',
				objective: O3,
				kind: 'scenario',
				stem: 'A volume contains thousands of supplier documents. Some are digital PDFs, others are scans, and many include multi-column layouts and tables that must keep their structure. The team wants a single, managed way to extract the content at scale.\n\nWhich should the engineer use?',
				options: [
					'`ai_parse_document` over the files read as binary content',
					'`pypdf`, calling `extract_text` on every page of every file',
					'`BeautifulSoup` with its built-in HTML parser inside a Python UDF',
					'`python-docx`, iterating over the paragraphs and tables of each file',
				],
				stemEs: 'Un volumen contiene miles de documentos de proveedores. Algunos son PDF digitales, otros son escaneos, y muchos incluyen diseños de varias columnas y tablas que deben conservar su estructura. El equipo quiere una única forma administrada de extraer el contenido a escala.\n\n¿Qué debe usar el ingeniero?',
				optionsEs: [
					'`ai_parse_document` sobre los archivos leídos como contenido binario',
					'`pypdf`, llamando a `extract_text` en cada página de cada archivo',
					'`BeautifulSoup` con su parser de HTML integrado dentro de una UDF de Python',
					'`python-docx`, recorriendo los párrafos y las tablas de cada archivo',
				],
				answer: 0,
				explanation:
					'`ai_parse_document` is a managed function that handles PDFs and images, detects layout and returns tables as structured elements, and it runs over a binary column at scale. `pypdf` extracts the text layer of a PDF, so scanned pages come back empty and table structure is lost. BeautifulSoup parses HTML and `python-docx` reads Word files, neither of which is the format here.',
				trap: 'Scans plus tables plus scale: ai_parse_document. A plain text-based PDF: a light library is enough.',
				explanationEs:
					'`ai_parse_document` es una función administrada que procesa PDF e imágenes, detecta el layout y devuelve las tablas como elementos estructurados, y se ejecuta a escala sobre una columna binaria. `pypdf` extrae la capa de texto de un PDF, así que las páginas escaneadas salen vacías y se pierde la estructura de las tablas. BeautifulSoup procesa HTML y `python-docx` lee archivos de Word, y ninguno de los dos es el formato de este caso.',
				trapEs: 'Escaneos, tablas y escala: ai_parse_document. Para un PDF simple con texto basta una librería ligera.',
				docs: [D_PARSE, D_BINARY],
			},
		],
	},
];
