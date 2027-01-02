import type { QuestionRound } from '../types';

const O1 = 'Design a prompt that elicits a specifically formatted response';
const O2 = 'Select model tasks to accomplish a given business requirement';
const O3 = 'Select chain components for a desired model input and output';
const O4 = 'Translate business use case goals into a description of the desired inputs and outputs for the AI pipeline';
const O5 = 'Define and order tools that gather knowledge or take actions for multi-stage reasoning';
const O6 = 'Determine how and when to use Agent Bricks (Knowledge Assistant, Multiagent Supervisor, Information Extraction) to solve problems';

const DOCS = 'https://docs.databricks.com/aws/en';
const D_STRUCTURED = `${DOCS}/machine-learning/model-serving/structured-outputs`;
const D_AI_FUNCTIONS = `${DOCS}/large-language-models/ai-functions`;
const D_AI_EXTRACT = `${DOCS}/sql/language-manual/functions/ai_extract`;
const D_RAG = `${DOCS}/agents/retrieval-augmented-generation`;
const D_CHAIN = `${DOCS}/agents/tutorials/ai-cookbook/quality-rag-chain`;
const D_CONCEPTS = `${DOCS}/agents/concepts`;
const D_UC_TOOL = `${DOCS}/agents/custom-agents/create-custom-tool`;
const D_RETRIEVER_TOOL = `${DOCS}/agents/custom-agents/unstructured-retrieval-tools`;
const D_AI_SEARCH = `${DOCS}/ai-search/ai-search`;
const D_MODELS = `${DOCS}/machine-learning/foundation-model-apis/supported-models`;
const D_KA = `${DOCS}/agents/agent-bricks/knowledge-assistant`;
const D_SUPERVISOR = `${DOCS}/agents/agent-bricks/multi-agent-supervisor`;
const D_IE = `${DOCS}/agents/agent-bricks/info-extraction`;
const D_LEGACY = `${DOCS}/agents/legacy`;

export const m1: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm1-a1',
				objective: O1,
				kind: 'scenario',
				stem: 'A support application sends each customer email to a Foundation Model APIs chat model and parses the answer with `json.loads` before writing it to a table. The table requires `category` (one of `billing`, `shipping`, `technical`) and `urgency` (an integer). The current prompt says "Answer in JSON". Some responses start with an introductory sentence and others use different key names, so the job fails.\n\nThe chosen model supports structured outputs. Which change most reliably produces output that matches the required structure?',
				options: [
					'Lower the temperature to 0 and add "Be concise and consistent in every answer" to the system prompt',
					'Pass a `response_format` of type `json_schema` with `category` as an enum and `urgency` as an integer',
					'Pass a `response_format` of type `json_object` and keep the current prompt exactly as it is',
					'Add an MLflow `Guidelines` judge that fails every response that is not valid JSON',
				],
				stemEs: 'Una aplicación de soporte envía cada correo de un cliente a un modelo de chat de Foundation Model APIs y analiza la respuesta con `json.loads` antes de escribirla en una tabla. La tabla exige `category` (uno de `billing`, `shipping`, `technical`) y `urgency` (un entero). El prompt actual dice "Answer in JSON". Algunas respuestas empiezan con una frase introductoria y otras usan nombres de clave distintos, así que el job falla.\n\nEl modelo elegido admite salidas estructuradas. ¿Qué cambio produce de forma más confiable una salida con la estructura requerida?',
				optionsEs: [
					'Bajar la temperatura a 0 y agregar "Be concise and consistent in every answer" al system prompt',
					'Pasar un `response_format` de tipo `json_schema` con `category` como enum y `urgency` como entero',
					'Pasar un `response_format` de tipo `json_object` y dejar el prompt actual exactamente como está',
					'Agregar un judge `Guidelines` de MLflow que repruebe toda respuesta que no sea JSON válido',
				],
				answer: 1,
				explanation:
					'A `json_schema` response format tells the model which keys, types and allowed values to produce, which is exactly the contract the table needs. A temperature of 0 reduces variation but does not enforce any structure. `json_object` asks for a JSON object without a schema, so key names and value types can still differ. A judge measures quality after the answer exists; it does not change what the model returns.',
				trap: 'Valid JSON is not the same as the right JSON: only a schema fixes keys and types.',
				explanationEs:
					'Un response format de tipo `json_schema` le dice al modelo qué claves, tipos y valores permitidos debe producir, que es justo el contrato que necesita la tabla. Una temperatura de 0 reduce la variación, pero no obliga a seguir ninguna estructura. `json_object` pide un objeto JSON sin esquema, así que los nombres de las claves y los tipos de los valores pueden seguir cambiando. Un judge mide la calidad cuando la respuesta ya existe; no cambia lo que devuelve el modelo.',
				trapEs: 'Un JSON válido no es lo mismo que el JSON correcto: solo un esquema fija las claves y los tipos.',
				docs: [D_STRUCTURED],
			},
			{
				id: 'm1-a2',
				objective: O2,
				kind: 'scenario',
				stem: 'A legal team receives supplier contracts. For every contract, an application must (1) record the counterparty name and the effective date in a table, and (2) show the contract manager a five-line overview of the obligations.\n\nWhich TWO model tasks should the Generative AI Engineer select?',
				options: [
					'Entity (information) extraction',
					'Text classification',
					'Summarization',
					'Machine translation',
					'Text embedding',
				],
				stemEs: 'Un equipo legal recibe contratos de proveedores. Para cada contrato, una aplicación debe (1) registrar en una tabla el nombre de la contraparte y la fecha de vigencia, y (2) mostrar al gestor de contratos un resumen de cinco líneas de las obligaciones.\n\n¿Qué DOS tareas de modelo debe seleccionar el Generative AI Engineer?',
				optionsEs: [
					'Extracción de entidades (información)',
					'Clasificación de texto',
					'Resumen',
					'Traducción automática',
					'Embedding de texto',
				],
				answer: [0, 2],
				explanation:
					'Pulling specific fields such as a name and a date out of free text is extraction (for example with `ai_extract`), and condensing the obligations into a few lines is summarization. Classification assigns one of a fixed set of labels, and names and dates are not a fixed set. Translation changes the language, which nobody asked for. Embeddings produce vectors used for similarity search, not fields or readable text.',
				trap: 'Map each output to a task: fields = extraction, label = classification, shorter text = summarization, similarity = embeddings.',
				explanationEs:
					'Sacar campos concretos de un texto libre, como un nombre y una fecha, es extracción (por ejemplo con `ai_extract`), y condensar las obligaciones en unas pocas líneas es resumen (summarization). La clasificación asigna una etiqueta de un conjunto fijo, y los nombres y las fechas no son un conjunto fijo. La traducción cambia el idioma, algo que nadie pidió. Los embeddings producen vectores para búsqueda por similitud, no campos ni texto legible.',
				trapEs: 'Asocia cada salida con una tarea: campos = extracción, etiqueta = clasificación, texto más corto = resumen, similitud = embeddings.',
				docs: [D_AI_FUNCTIONS, D_AI_EXTRACT],
			},
			{
				id: 'm1-a3',
				objective: O3,
				kind: 'scenario',
				stem: 'A Generative AI Engineer is building a RAG chain over documents stored in a Databricks AI Search index. The input is the question of a user as a string. The output must be a Python object with the fields `answer` and `sources`.\n\nWhich sequence of chain components produces this?',
				options: [
					'Prompt template → chat model → retriever → output parser',
					'Retriever → chat model → prompt template → output parser',
					'Retriever → prompt template → chat model → output parser',
					'Output parser → retriever → prompt template → chat model',
				],
				stemEs: 'Un Generative AI Engineer construye una cadena RAG sobre documentos guardados en un índice de Databricks AI Search. La entrada es la pregunta de un usuario como string. La salida debe ser un objeto de Python con los campos `answer` y `sources`.\n\n¿Qué secuencia de componentes de la cadena produce esto?',
				optionsEs: [
					'Plantilla de prompt → modelo de chat → retriever → output parser',
					'Retriever → modelo de chat → plantilla de prompt → output parser',
					'Retriever → plantilla de prompt → modelo de chat → output parser',
					'Output parser → retriever → plantilla de prompt → modelo de chat',
				],
				answer: 2,
				explanation:
					'The retriever takes the question and returns chunks, the prompt template combines question, context and format instructions, the chat model generates, and the output parser turns the text into the object the application expects. Calling the model before retrieval answers without the documents. Sending retrieved chunks to the model before the template means it receives no question or instructions in the intended shape. A parser placed first has no model output to parse.',
				trap: 'RAG order is always retrieve, augment, generate, then post-process.',
				explanationEs:
					'El retriever recibe la pregunta y devuelve chunks, el prompt template combina pregunta, contexto e instrucciones de formato, el chat model genera y el output parser convierte el texto en el objeto que espera la aplicación. Si llamas al modelo antes de recuperar, responde sin los documentos. Si envías los chunks recuperados al modelo antes del template, no recibe la pregunta ni las instrucciones con la forma prevista. Un parser puesto al principio no tiene ninguna salida del modelo que procesar.',
				trapEs: 'El orden de RAG es siempre recuperar, aumentar, generar y después posprocesar.',
				docs: [D_RAG, D_CHAIN],
			},
			{
				id: 'm1-a4',
				objective: O4,
				kind: 'scenario',
				stem: 'An insurer states: "Adjusters spend too long reading claim files to decide which ones need a senior review." The escalation rules are written in a policy document.\n\nWhich description of inputs and outputs for the AI pipeline fits this goal?',
				options: [
					'Input: claim file text plus the escalation rules. Output: claim ID, an escalate yes/no flag and the rule that justifies it',
					'Input: a free-form question typed by the adjuster. Output: a conversational answer about insurance practice in general',
					'Input: claim file text plus the escalation rules. Output: one embedding vector per claim file, stored in a Delta table',
					'Input: claim file text only. Output: a shorter version of the file that the adjuster reads to make the decision',
				],
				stemEs: 'Una aseguradora dice: "Los ajustadores tardan demasiado leyendo expedientes de siniestros para decidir cuáles necesitan una revisión sénior". Las reglas de escalamiento están escritas en un documento de política.\n\n¿Qué descripción de entradas y salidas del pipeline de IA se ajusta a este objetivo?',
				optionsEs: [
					'Entrada: texto del expediente más las reglas de escalamiento. Salida: ID del siniestro, un indicador sí/no de escalamiento y la regla que lo justifica',
					'Entrada: una pregunta libre escrita por el ajustador. Salida: una respuesta conversacional sobre la práctica de seguros en general',
					'Entrada: texto del expediente más las reglas de escalamiento. Salida: un vector de embedding por expediente, guardado en una tabla Delta',
					'Entrada: solo el texto del expediente. Salida: una versión más corta del expediente que el ajustador lee para decidir',
				],
				answer: 0,
				explanation:
					'The business decision is "does this claim need senior review?", so the pipeline needs the claim plus the rules and must return a structured, justified decision. A general chatbot does not evaluate any claim. An embedding is an intermediate representation that answers nothing by itself. A summary of the claim alone shortens the reading but leaves the adjuster applying the rules by hand, and the pipeline never sees them.',
				trap: 'Start from the decision the business wants, then ask which data that decision needs.',
				explanationEs:
					'La decisión de negocio es "¿este reclamo necesita una revisión sénior?", así que el pipeline necesita el reclamo más las reglas y debe devolver una decisión estructurada y justificada. Un chatbot general no evalúa ningún reclamo. Un embedding es una representación intermedia que no responde nada por sí sola. Un resumen del reclamo acorta la lectura, pero deja que el ajustador aplique las reglas a mano, y el pipeline nunca las ve.',
				trapEs: 'Parte de la decisión que quiere el negocio y luego pregunta qué datos necesita esa decisión.',
				docs: [D_CONCEPTS, D_STRUCTURED],
			},
			{
				id: 'm1-a5',
				objective: O5,
				kind: 'scenario',
				stem: 'An agent handles refund requests with four tools:\n\n- `lookup_order` returns the items, product category, price and purchase date for an order ID\n- `search_refund_policy` retrieves the refund policy text for a product category\n- `issue_refund` sends money back to the customer\n- `send_confirmation` emails the result to the customer\n\nA refund must be issued only when the policy allows it for that specific purchase. In which order should the tools be used?',
				options: [
					'`search_refund_policy` → `issue_refund` → `lookup_order` → `send_confirmation`',
					'`lookup_order` → `issue_refund` → `search_refund_policy` → `send_confirmation`',
					'`issue_refund` → `lookup_order` → `search_refund_policy` → `send_confirmation`',
					'`lookup_order` → `search_refund_policy` → `issue_refund` → `send_confirmation`',
				],
				stemEs: 'Un agente gestiona solicitudes de reembolso con cuatro herramientas:\n\n- `lookup_order` devuelve los ítems, la categoría de producto, el precio y la fecha de compra de un ID de pedido\n- `search_refund_policy` recupera el texto de la política de reembolsos de una categoría de producto\n- `issue_refund` devuelve el dinero al cliente\n- `send_confirmation` envía el resultado por correo al cliente\n\nUn reembolso solo debe emitirse cuando la política lo permite para esa compra concreta. ¿En qué orden se deben usar las herramientas?',
				answer: 3,
				explanation:
					'Knowledge is gathered before acting: the order provides the category and purchase date, the category drives the policy search, and only then can the refund be decided and executed, followed by the confirmation. Every other order issues the refund before both the order and the policy are known, and searching the policy before looking up the order means the product category is still unknown.',
				trap: 'Read-only tools first, irreversible actions last. When the order is mandatory, enforce it in code instead of leaving it to the model.',
				explanationEs:
					'Primero se reúne la información y después se actúa: el pedido da la categoría y la fecha de compra, la categoría guía la búsqueda de la política, y solo entonces se puede decidir y ejecutar el reembolso, seguido de la confirmación. Los demás órdenes emiten el reembolso antes de conocer tanto el pedido como la política, o buscan la política antes de consultar el pedido, cuando todavía no se conoce la categoría del producto.',
				trapEs: 'Primero las herramientas de solo lectura, al final las acciones irreversibles. Cuando el orden es obligatorio, imponlo en el código en lugar de dejarlo en manos del modelo.',
				docs: [D_UC_TOOL, D_CONCEPTS],
			},
			{
				id: 'm1-a6',
				objective: O6,
				kind: 'scenario',
				stem: 'An HR department wants employees to ask questions about benefit policies stored as PDF files in a Unity Catalog volume. Answers must include citations, HR specialists must improve the behavior with natural-language feedback, and the team does not want to write code.\n\nWhich Agent Bricks offering solves this with the least effort?',
				options: [
					'Information Extraction, with one schema field for each benefit policy topic',
					'Knowledge Assistant, using the volume as its knowledge source',
					'Multiagent Supervisor, with a Genie Agent over the employee table as its only subagent',
					'A custom LangGraph agent with its own retriever, built with the Agent Bricks CLI',
				],
				stemEs: 'Un departamento de RR. HH. quiere que los empleados hagan preguntas sobre políticas de beneficios guardadas como archivos PDF en un volumen de Unity Catalog. Las respuestas deben incluir citas, los especialistas de RR. HH. deben poder mejorar el comportamiento con comentarios en lenguaje natural, y el equipo no quiere escribir código.\n\n¿Qué producto de Agent Bricks resuelve esto con el menor esfuerzo?',
				optionsEs: [
					'Information Extraction, con un campo del esquema por cada tema de la política de beneficios',
					'Knowledge Assistant, usando el volumen como fuente de conocimiento',
					'Multiagent Supervisor, con un Genie Agent sobre la tabla de empleados como único subagente',
					'Un agente LangGraph a medida con su propio retriever, construido con la CLI de Agent Bricks',
				],
				answer: 1,
				explanation:
					'Knowledge Assistant builds a question-and-answer chatbot over documents, cites its sources and accepts guidelines from subject matter experts without code. Information Extraction produces structured fields, not conversational answers. A supervisor coordinates several agents, and a Genie Agent over an employee table does not read the policy PDFs. A custom agent requires writing code. Note that the current docs mark Knowledge Assistant as legacy (new low-code agents: Genie Agents), but the exam guide still names it.',
				trap: 'Q&A with citations over documents, no code: Knowledge Assistant on the exam.',
				explanationEs:
					'Knowledge Assistant crea un chatbot de preguntas y respuestas sobre documentos, cita sus fuentes y acepta pautas de los expertos del tema sin escribir código. Information Extraction produce campos estructurados, no respuestas conversacionales. Un supervisor coordina varios agentes, y un Genie Agent sobre una tabla de empleados no lee los PDF de políticas. Un agente personalizado exige escribir código. Ten en cuenta que la documentación actual marca Knowledge Assistant como legacy (los nuevos agentes low-code son los Genie Agents), pero la guía del examen todavía lo nombra.',
				trapEs: 'Preguntas y respuestas con citas sobre documentos y sin código: en el examen es Knowledge Assistant.',
				docs: [D_KA, D_LEGACY],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm1-b1',
				objective: O1,
				kind: 'scenario',
				stem: 'A monitoring tool reads incident tags written by an LLM. Each tag must be a single line in the format `SEV<1-4>|<component>|<short cause>`. The model often adds explanations or swaps the order of the parts. The tool cannot accept JSON.\n\nWhich prompt change should the Generative AI Engineer try first?',
				options: [
					'Ask the model to think step by step and explain its severity choice before writing the tag',
					'Retrieve the user manual of the monitoring tool from an index and append it to every prompt',
					'State the exact line format, require nothing else in the reply and include a few correct examples',
					'Raise `max_tokens` so that the model has enough room to format its answer properly',
				],
				stemEs: 'Una herramienta de monitoreo lee etiquetas de incidentes escritas por un LLM. Cada etiqueta debe ser una sola línea con el formato `SEV<1-4>|<component>|<short cause>`. El modelo suele agregar explicaciones o cambiar el orden de las partes. La herramienta no acepta JSON.\n\n¿Qué cambio en el prompt debe probar primero el Generative AI Engineer?',
				optionsEs: [
					'Pedir al modelo que piense paso a paso y explique la severidad elegida antes de escribir la etiqueta',
					'Recuperar de un índice el manual de usuario de la herramienta de monitoreo y agregarlo a cada prompt',
					'Indicar el formato exacto de la línea, exigir que la respuesta no tenga nada más e incluir unos pocos ejemplos correctos',
					'Subir `max_tokens` para que el modelo tenga espacio suficiente para dar formato a su respuesta',
				],
				answer: 2,
				explanation:
					'An explicit format specification plus a few input/output examples (few-shot) is the direct way to get a custom text format. Step-by-step reasoning adds exactly the extra text that breaks the parser. A whole manual adds noise and cost without showing the expected line. `max_tokens` only caps the length of the reply; it does not shape it.',
				trap: 'Custom format: describe it and show it. Chain of thought is for hard reasoning, not for strict output.',
				explanationEs:
					'Una especificación explícita del formato más unos pocos ejemplos de entrada y salida (few-shot) es la forma directa de obtener un formato de texto propio. El razonamiento paso a paso agrega justo el texto adicional que rompe el parser. Un manual completo suma ruido y costo sin mostrar la línea esperada. `max_tokens` solo limita la longitud de la respuesta; no le da forma.',
				trapEs: 'Formato propio: descríbelo y muéstralo. Chain of thought es para razonamientos difíciles, no para una salida estricta.',
				docs: [D_CHAIN],
			},
			{
				id: 'm1-b2',
				objective: O2,
				kind: 'scenario',
				stem: 'A manufacturer stores years of warranty complaints written in free text. When a new complaint arrives, engineers want to see the five most similar past cases, even when customers used different words.\n\nWhich model task is the core of this feature?',
				options: [
					'Text classification',
					'Summarization',
					'Named entity recognition',
					'Text embedding for semantic similarity',
				],
				stemEs: 'Un fabricante guarda años de reclamos de garantía escritos en texto libre. Cuando llega un reclamo nuevo, los ingenieros quieren ver los cinco casos anteriores más parecidos, aunque los clientes hayan usado otras palabras.\n\n¿Qué tarea de modelo es el núcleo de esta funcionalidad?',
				optionsEs: [
					'Clasificación de texto',
					'Resumen',
					'Reconocimiento de entidades nombradas',
					'Embedding de texto para similitud semántica',
				],
				answer: 3,
				explanation:
					'An embedding model turns each complaint into a vector, and a similarity search (for example with Databricks AI Search) returns the nearest past cases regardless of wording. Classification assigns predefined labels, and sharing a label does not rank cases by similarity. Summarization shortens one text. Named entity recognition pulls out names such as parts or places, which does not compare meaning.',
				trap: '"Find similar" or "match by meaning" points to embeddings, not to a generative task.',
				explanationEs:
					'Un modelo de embeddings convierte cada queja en un vector, y una búsqueda por similitud (por ejemplo con Databricks AI Search) devuelve los casos anteriores más cercanos sin importar cómo estén redactados. La clasificación asigna etiquetas predefinidas, y compartir una etiqueta no ordena los casos por similitud. El resumen acorta un texto. El reconocimiento de entidades extrae nombres, como piezas o lugares, y eso no compara significados.',
				trapEs: '"Encontrar similares" o "coincidir por significado" apunta a embeddings, no a una tarea generativa.',
				docs: [D_AI_SEARCH, D_MODELS],
			},
			{
				id: 'm1-b3',
				objective: O3,
				kind: 'scenario',
				stem: 'A product chatbot is a chain of retriever, prompt template and LLM. First questions work well, but follow-ups such as "and how much does the bigger one cost?" retrieve unrelated documents. The conversation history is already passed to the final prompt.\n\nWhich component should the engineer add?',
				options: [
					'A query rewriting step before the retriever that turns the follow-up and the history into a standalone question',
					'An output parser after the LLM that rejects any answer that does not contain a price',
					'A reranker after the retriever that reorders the documents returned for the follow-up question',
					'A step in the indexing pipeline that doubles the chunk size so each chunk covers more products',
				],
				stemEs: 'Un chatbot de productos es una cadena de retriever, plantilla de prompt y LLM. Las primeras preguntas funcionan bien, pero las de seguimiento, como "and how much does the bigger one cost?" ("¿y cuánto cuesta el más grande?"), recuperan documentos no relacionados. El historial de la conversación ya se pasa al prompt final.\n\n¿Qué componente debe agregar el ingeniero?',
				optionsEs: [
					'Un paso de reescritura de la consulta antes del retriever, que convierta el seguimiento y el historial en una pregunta independiente',
					'Un output parser después del LLM que rechace cualquier respuesta que no contenga un precio',
					'Un reranker después del retriever que reordene los documentos devueltos para la pregunta de seguimiento',
					'Un paso en el pipeline de indexación que duplique el tamaño de los chunks para que cada uno cubra más productos',
				],
				answer: 0,
				explanation:
					'The retriever only sees the follow-up text, so "the bigger one" means nothing to it. Rewriting the query with the chat history gives retrieval a self-contained question. An output parser shapes or validates the reply but cannot bring the right documents. A reranker reorders candidates that were already retrieved with an ambiguous query. Larger chunks do not resolve the reference either.',
				trap: 'If retrieval fails only on follow-ups, fix the query before the retriever, not the answer after the model.',
				explanationEs:
					'El retriever solo ve el texto de la pregunta de seguimiento, así que "the bigger one" no significa nada para él. Reescribir la consulta con el historial del chat le da a la recuperación una pregunta que se entiende por sí sola. Un output parser da forma a la respuesta o la valida, pero no puede traer los documentos correctos. Un reranker reordena candidatos que ya se recuperaron con una consulta ambigua. Los chunks más grandes tampoco resuelven la referencia.',
				trapEs: 'Si la recuperación falla solo en las preguntas de seguimiento, corrige la consulta antes del retriever, no la respuesta después del modelo.',
				docs: [D_CHAIN],
			},
			{
				id: 'm1-b4',
				objective: O4,
				kind: 'scenario',
				stem: 'A bank tells the engineering team: "While on a call, our staff must answer questions about fees quickly, and compliance must be able to check every answer." Fees differ by account type and are published in fee schedule documents.\n\nWhich TWO statements belong in the definition of the inputs and outputs of the pipeline?',
				options: [
					'Input: the question of the staff member together with the account type of the caller',
					'Output: the embedding of the question, returned to the staff member for review',
					'Input: the audio recordings of every call handled during the previous month',
					'Output: a short answer that cites the fee schedule section it came from',
					'Output: a newly fine-tuned model for each account type after every call',
				],
				stemEs: 'Un banco le dice al equipo de ingeniería: "Durante una llamada, nuestro personal debe responder rápido preguntas sobre comisiones, y cumplimiento debe poder verificar cada respuesta". Las comisiones varían según el tipo de cuenta y se publican en documentos de tarifas.\n\n¿Qué DOS afirmaciones deben formar parte de la definición de entradas y salidas del pipeline?',
				optionsEs: [
					'Entrada: la pregunta del empleado junto con el tipo de cuenta de quien llama',
					'Salida: el embedding de la pregunta, devuelto al empleado para su revisión',
					'Entrada: las grabaciones de audio de todas las llamadas atendidas durante el mes anterior',
					'Salida: una respuesta corta que cita la sección del documento de tarifas de donde proviene',
					'Salida: un modelo recién ajustado con fine-tuning para cada tipo de cuenta después de cada llamada',
				],
				answer: [0, 3],
				explanation:
					'The answer depends on the account type, so it must be an input along with the question, and "compliance must check every answer" requires citing the source section. An embedding is an internal step that no person can use. Old call recordings are not what the pipeline receives when a question is asked. Producing a model per call is not an output of an answering pipeline.',
				trap: 'Hidden requirements become fields: "it depends on X" is an input, "it must be verifiable" is a citation in the output.',
				explanationEs:
					'La respuesta depende del tipo de cuenta, así que debe ser una entrada junto con la pregunta, y que cumplimiento deba verificar cada respuesta obliga a citar la sección de origen. Un embedding es un paso interno que ninguna persona puede usar. Las grabaciones de llamadas antiguas no son lo que recibe el pipeline cuando alguien pregunta. Producir un modelo por llamada no es una salida de un pipeline que responde preguntas.',
				trapEs: 'Los requisitos ocultos se vuelven campos: "depende de X" es una entrada, "debe ser verificable" es una cita en la salida.',
				docs: [D_RAG, D_CONCEPTS],
			},
			{
				id: 'm1-b5',
				objective: O5,
				kind: 'scenario',
				stem: 'An agent has as a tool a Unity Catalog function `main.sales.f1(x STRING)` that returns the current shipping status of an order. In traces, the agent never calls it and instead answers shipping questions from general knowledge.\n\nWhat is the best first fix?',
				options: [
					'Increase the model temperature so that the agent explores its available tools more often',
					'Give the function and its parameter descriptive names and comments that say when to use it',
					'Register the logic of the function as a new model version in Unity Catalog',
					'Grant the end users `ALL PRIVILEGES` on the schema that contains the function',
				],
				stemEs: 'Un agente tiene como herramienta una función de Unity Catalog, `main.sales.f1(x STRING)`, que devuelve el estado actual de envío de un pedido. En las trazas, el agente nunca la llama y responde las preguntas de envío con conocimiento general.\n\n¿Cuál es la mejor primera corrección?',
				optionsEs: [
					'Aumentar la temperatura del modelo para que el agente explore más a menudo sus herramientas disponibles',
					'Dar a la función y a sus parámetros nombres descriptivos y comentarios que digan cuándo usarla',
					'Registrar la lógica de la función como una nueva versión de modelo en Unity Catalog',
					'Otorgar a los usuarios finales `ALL PRIVILEGES` en el esquema que contiene la función',
				],
				answer: 1,
				explanation:
					'The model decides which tool to call from its name, description and parameter schema, and `f1(x)` tells it nothing. Temperature adds randomness, not understanding. Registering a model version does not change how the tool is described to the agent. A permission problem would show up in the trace as a failed call, not as a tool that is never chosen, and `ALL PRIVILEGES` breaks least privilege.',
				trap: 'Tool never chosen or wrong tool chosen: fix the description. Tool chosen but failing: check permissions and parameters.',
				explanationEs:
					'El modelo decide qué herramienta llamar a partir de su nombre, su descripción y el esquema de sus parámetros, y `f1(x)` no le dice nada. La temperatura agrega aleatoriedad, no comprensión. Registrar una versión del modelo no cambia cómo se le describe la herramienta al agente. Un problema de permisos aparecería en el trace como una llamada fallida, no como una herramienta que nunca se elige, y `ALL PRIVILEGES` rompe el mínimo privilegio.',
				trapEs: 'Si nunca elige la herramienta o elige la equivocada, corrige la descripción. Si la elige pero falla, revisa permisos y parámetros.',
				docs: [D_UC_TOOL, D_RETRIEVER_TOOL],
			},
			{
				id: 'm1-b6',
				objective: O6,
				kind: 'scenario',
				stem: 'A company has two needs:\n\n1. Turn thousands of supplier invoices in a Unity Catalog volume into a table with vendor, total amount and due date.\n2. Give managers one chat that sends each question either to a Genie Agent over spend tables or to an existing agent that answers from contract documents.\n\nWhich TWO Agent Bricks offerings should the engineer use?',
				options: [
					'Information Extraction, to produce the invoice table from a defined schema',
					'Knowledge Assistant, as the single entry point that queries both the tables and the contracts',
					'Multiagent Supervisor, to route each question to the right subagent',
					'Document Parsing on its own, to produce the vendor, amount and date columns',
					'Text Classification, to route each question and run it against the chosen source',
				],
				stemEs: 'Una empresa tiene dos necesidades:\n\n1. Convertir miles de facturas de proveedores de un volumen de Unity Catalog en una tabla con proveedor, monto total y fecha de vencimiento.\n2. Dar a los gerentes un único chat que envíe cada pregunta a un Genie Agent sobre tablas de gasto o a un agente existente que responde a partir de documentos de contratos.\n\n¿Qué DOS productos de Agent Bricks debe usar el ingeniero?',
				optionsEs: [
					'Information Extraction, para producir la tabla de facturas a partir de un esquema definido',
					'Knowledge Assistant, como único punto de entrada que consulta tanto las tablas como los contratos',
					'Multiagent Supervisor, para enrutar cada pregunta al subagente correcto',
					'Document Parsing por sí solo, para producir las columnas de proveedor, monto y fecha',
					'Text Classification, para enrutar cada pregunta y ejecutarla contra la fuente elegida',
				],
				answer: [0, 2],
				explanation:
					'Information Extraction turns documents into structured fields from a schema, and a Multiagent Supervisor (Supervisor Agent) coordinates subagents such as Genie Agents and agent endpoints. Knowledge Assistant answers from documents and does not orchestrate a Genie Agent. Document Parsing returns the text and layout, not your business fields. Classification only returns a label; it does not call any agent. Note that Supervisor Agent is now legacy (replacements: Genie Agents or the Agent Bricks CLI), although the exam guide still names it.',
				trap: 'Fields from many documents: Information Extraction. One front door for several agents: Multiagent Supervisor.',
				explanationEs:
					'Information Extraction convierte documentos en campos estructurados a partir de un esquema, y un Multiagent Supervisor (Supervisor Agent) coordina subagentes como Genie Agents y endpoints de agentes. Knowledge Assistant responde a partir de documentos y no orquesta un Genie Agent. Document Parsing devuelve el texto y el layout, no tus campos de negocio. Classification solo devuelve una etiqueta; no llama a ningún agente. Ten en cuenta que Supervisor Agent ahora es legacy (lo reemplazan los Genie Agents o la CLI de Agent Bricks), aunque la guía del examen todavía lo nombra.',
				trapEs: 'Campos a partir de muchos documentos: Information Extraction. Una sola puerta de entrada para varios agentes: Multiagent Supervisor.',
				docs: [D_IE, D_SUPERVISOR, D_LEGACY],
			},
		],
	},
];
