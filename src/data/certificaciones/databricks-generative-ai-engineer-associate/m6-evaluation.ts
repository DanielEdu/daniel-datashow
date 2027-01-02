import type { QuestionRound } from '../types';

const O1 = 'Select an LLM choice (size and architecture) based on a set of quantitative evaluation metrics';
const O2 = 'Select key metrics to monitor for a specific LLM deployment scenario';
const O3 = 'Evaluate agent performance using MLflow scoring and tracing';
const O4 = 'Use inference logging to assess deployed RAG application performance';
const O5 = 'Use Databricks features to control LLM costs';
const O6 = 'Use inference tables and Agent Monitoring to track a live LLM endpoint';
const O7 = 'Identify evaluation judges that require ground truth';
const O8 = 'Use AI Gateway (Inference Tables, Usage Tables, and rate limiting) to track an LLM or agent deployed via Agent Framework';
const O9 = 'Use Databricks custom Scorers for evaluating agents and LLMs';
const O10 = 'Incorporate SME feedback to improve agent performance';

const DOCS = 'https://docs.databricks.com/aws/en';
const EVAL = `${DOCS}/mlflow3/genai/eval-monitor`;
const GW = `${DOCS}/ai-gateway`;

export const m6: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm6-a1',
				objective: O1,
				kind: 'scenario',
				stem: 'A team evaluated four candidate models for summarizing claim notes on the same dataset. The application requires a ROUGE-L of at least 0.40 and a p95 latency of 2 seconds or less. Among the models that qualify, cost should be as low as possible.\n\nWhich model should the engineer select?',
				code: {
					lang: 'text',
					src: `model      parameters  ROUGE-L  p95_latency  cost_per_1k_requests
model_xl   405B        0.52     4.8 s        $9.00
model_m    70B         0.46     1.7 s        $2.40
model_s    8B          0.43     0.9 s        $0.60
model_xs   1B          0.31     0.4 s        $0.15`,
				},
				options: ['`model_m`', '`model_s`', '`model_xl`', '`model_xs`'],
				stemEs: 'Un equipo evaluó cuatro modelos candidatos para resumir notas de siniestros con el mismo dataset. La aplicación exige un ROUGE-L de al menos 0.40 y una latencia p95 de 2 segundos o menos. Entre los modelos que cumplen, el costo debe ser el menor posible.\n\n¿Qué modelo debe seleccionar el ingeniero?',
				answer: 1,
				explanation:
					'Filter by the hard requirements first, then optimize cost. `model_s` meets both thresholds (0.43 and 0.9 s) and is the cheapest that does. `model_m` also qualifies but costs four times as much for quality the business did not ask for. `model_xl` has the best ROUGE-L but breaks the latency limit. `model_xs` is the cheapest and fastest but fails the quality threshold.',
				trap: 'The best score is rarely the answer. Apply the constraints, then pick the smallest or cheapest model that meets them.',
				explanationEs:
					'Filtra primero por los requisitos obligatorios y luego optimiza el costo. `model_s` cumple ambos umbrales (0,43 y 0,9 s) y es el más barato que lo logra. `model_m` también cumple, pero cuesta cuatro veces más por una calidad que el negocio no pidió. `model_xl` tiene el mejor ROUGE-L, pero supera el límite de latencia. `model_xs` es el más barato y rápido, pero no alcanza el umbral de calidad.',
				trapEs: 'La mejor puntuación rara vez es la respuesta. Aplica las restricciones y luego elige el modelo más pequeño o más barato que las cumpla.',
				docs: [`${EVAL}/evaluate-app`],
			},
			{
				id: 'm6-a2',
				objective: O7,
				kind: 'concept',
				stem: 'A team has an evaluation dataset that contains only user requests, with no expected answers or expected facts. They plan to run several built-in MLflow judges.\n\nWhich TWO judges require them to add ground truth first?',
				options: ['`RetrievalGroundedness`', '`Correctness`', '`Safety`', '`RetrievalSufficiency`', '`RelevanceToQuery`'],
				stemEs: 'Un equipo tiene un dataset de evaluación que contiene solo solicitudes de usuarios, sin respuestas ni hechos esperados. Planean ejecutar varios judges integrados de MLflow.\n\n¿Qué DOS judges les exigen agregar antes ground truth (las respuestas o hechos esperados)?',
				answer: [1, 3],
				explanation:
					'`Correctness` compares the response with expected facts or an expected response, and `RetrievalSufficiency` checks whether the retrieved context contains everything needed to produce those expected facts, so both need `expectations`. `RetrievalGroundedness` checks the response against the retrieved context only. `Safety` judges the content itself. `RelevanceToQuery` compares the response with the request.',
				trap: 'Grounded is not the same as correct: groundedness needs no ground truth, correctness does.',
				explanationEs:
					'`Correctness` compara la respuesta con los hechos esperados o con una respuesta esperada, y `RetrievalSufficiency` comprueba si el contexto recuperado contiene todo lo necesario para producir esos hechos, así que ambos necesitan `expectations`. `RetrievalGroundedness` compara la respuesta solo con el contexto recuperado. `Safety` evalúa el contenido en sí. `RelevanceToQuery` compara la respuesta con la solicitud.',
				trapEs: 'Estar fundamentada no es lo mismo que ser correcta: groundedness no necesita ground truth, correctness sí.',
				docs: [`${EVAL}/concepts/judges/`],
			},
			{
				id: 'm6-a3',
				objective: O9,
				kind: 'scenario',
				stem: 'Every answer from a helpdesk agent must include a ticket reference in the format `INC-` followed by six digits. The team wants a deterministic check, with no LLM calls, that runs both in development and in production monitoring.\n\nWhat should the engineer implement?',
				options: [
					'A stateful subclass of `Scorer` with the pattern stored as a class field',
					'The built-in `Correctness` judge with an expected response in each dataset row that contains a sample ticket reference',
					'A `@scorer` function with a regular expression, registered from a notebook',
					'A `Guidelines` judge that states that every response must contain a ticket reference',
				],
				stemEs: 'Cada respuesta de un agente de mesa de ayuda debe incluir una referencia de ticket con el formato `INC-` seguido de seis dígitos. El equipo quiere una comprobación determinista, sin llamadas a un LLM, que funcione tanto en desarrollo como en el monitoreo de producción.\n\n¿Qué debe implementar el ingeniero?',
				optionsEs: [
					'Una subclase de `Scorer` con estado, con el patrón guardado como campo de la clase',
					'El judge integrado `Correctness`, con una respuesta esperada en cada fila del dataset que contenga una referencia de ticket de ejemplo',
					'Una función `@scorer` con una expresión regular, registrada desde un notebook',
					'Un judge `Guidelines` que indique que toda respuesta debe contener una referencia de ticket',
				],
				answer: 2,
				explanation:
					'A code-based scorer is deterministic and calls no LLM, and `@scorer` functions work in both `mlflow.genai.evaluate()` and production monitoring when they are defined and registered from a Databricks notebook. Class-based `Scorer` subclasses are not supported for production monitoring. `Correctness` is an LLM judge and needs ground truth, which live traffic does not have. A `Guidelines` judge is also an LLM judge, so it is neither deterministic nor free of model calls.',
				trap: 'Exact rules belong in code scorers. In production monitoring use the `@scorer` decorator, not a `Scorer` subclass.',
				explanationEs:
					'Un scorer de código es determinista y no llama a ningún LLM, y las funciones `@scorer` sirven tanto en `mlflow.genai.evaluate()` como en el monitoreo de producción cuando se definen y registran desde un notebook de Databricks. Las subclases de `Scorer` no son compatibles con el monitoreo de producción. `Correctness` es un LLM judge y necesita ground truth, que el tráfico en vivo no tiene. Un judge `Guidelines` también es un LLM judge, así que ni es determinista ni evita las llamadas al modelo.',
				trapEs: 'Las reglas exactas van en scorers de código. En el monitoreo de producción usa el decorador `@scorer`, no una subclase de `Scorer`.',
				docs: [`${EVAL}/custom-scorers`, `${EVAL}/custom-scorer-reference`],
			},
			{
				id: 'm6-a4',
				objective: O5,
				kind: 'scenario',
				stem: 'Several teams share a model service in Unity Gateway. Finance requires that no single user can keep spending once their LLM spend for the month reaches a dollar amount, and that owners receive an email when spend thresholds are crossed.\n\nWhich feature should the engineer configure?',
				options: [
					'A requests-per-minute rate limit per user on the model service',
					'Inference tables on the model service, with a monthly review of the logged requests of each user',
					'Scale to zero on the serving endpoints used by the teams',
					'A Unity Gateway budget with per-user blocking and alert thresholds',
				],
				stemEs: 'Varios equipos comparten un servicio de modelo en Unity Gateway. Finanzas exige que ningún usuario pueda seguir gastando una vez que su gasto mensual en LLM alcance un monto en dólares, y que los responsables reciban un correo cuando se crucen los umbrales de gasto.\n\n¿Qué funcionalidad debe configurar el ingeniero?',
				optionsEs: [
					'Un límite de solicitudes por minuto por usuario en el servicio de modelo',
					'Tablas de inferencia en el servicio de modelo, con una revisión mensual de las solicitudes registradas de cada usuario',
					'Scale to zero en los endpoints de serving que usan los equipos',
					'Un presupuesto de Unity Gateway con bloqueo por usuario y umbrales de alerta',
				],
				answer: 3,
				explanation:
					'Budgets work in money: they can email at thresholds and block a user until the period resets (blocking is approximate, since it relies on a near real-time cost estimate). A QPM limit caps the request rate, not the accumulated dollars: a user could stay under it all month and still overspend. Inference tables record payloads after the fact and block nothing. Scale to zero saves idle compute on endpoints and has no notion of per-user spend.',
				trap: 'Rate limits control speed (QPM, TPM). Budgets control money.',
				explanationEs:
					'Los budgets trabajan con dinero: pueden enviar correos al llegar a ciertos umbrales y bloquear a un usuario hasta que se reinicie el período (el bloqueo es aproximado, porque depende de una estimación de costo casi en tiempo real). Un límite de QPM restringe la tasa de solicitudes, no los dólares acumulados: un usuario podría respetarlo todo el mes y aun así gastar de más. Las inference tables registran los payloads después del hecho y no bloquean nada. Scale to zero ahorra cómputo inactivo en los endpoints y no maneja el concepto de gasto por usuario.',
				trapEs: 'Los rate limits controlan la velocidad (QPM, TPM). Los budgets controlan el dinero.',
				docs: [`${GW}/budgets`, `${GW}/rate-limits`],
			},
			{
				id: 'm6-a5',
				objective: O6,
				kind: 'scenario',
				stem: 'An agent is live and logs MLflow traces to an experiment. The team wants automatic quality scores on real traffic: a safety judge on every request and an expensive domain judge on about 10% of them.\n\nWhat should the engineer set up?',
				options: [
					'Production monitoring with both scorers, sampled at 1.0 and 0.1',
					'Schedule a nightly job that runs `mlflow.genai.evaluate()` on the fixed development dataset',
					'A scheduled query on `system.ai_gateway.usage` that flags requests by token counts and error codes',
					'Create a data profile on the Delta table that stores the source documents',
				],
				stemEs: 'Un agente está en producción y registra trazas de MLflow en un experimento. El equipo quiere puntajes de calidad automáticos sobre el tráfico real: un judge de seguridad en cada solicitud y un judge de dominio, costoso, en alrededor del 10% de ellas.\n\n¿Qué debe configurar el ingeniero?',
				optionsEs: [
					'Monitoreo de producción con ambos scorers, con muestreo de 1.0 y 0.1',
					'Programar un job nocturno que ejecute `mlflow.genai.evaluate()` sobre el dataset fijo de desarrollo',
					'Una consulta programada sobre `system.ai_gateway.usage` que marque solicitudes por conteo de tokens y códigos de error',
					'Crear un perfil de datos sobre la tabla Delta que guarda los documentos de origen',
				],
				answer: 0,
				explanation:
					'Production monitoring (what the exam guide calls Agent Monitoring, currently Beta) runs registered scorers on a configurable sample of incoming traces and attaches the results to them, with a separate `ScorerSamplingConfig` per scorer. A nightly run on a fixed dataset is regression testing, not monitoring of live traffic. The usage table has tokens, latency and status, but no quality judgment. Profiling the source documents describes the data, not the responses.',
				trap: 'evaluate() is for development on a dataset. register() plus start() is for live traffic.',
				explanationEs:
					'El monitoreo de producción (lo que la guía del examen llama Agent Monitoring, hoy en Beta) ejecuta scorers registrados sobre una muestra configurable de los traces entrantes y les adjunta los resultados, con un `ScorerSamplingConfig` aparte para cada scorer. Una ejecución nocturna sobre un dataset fijo es una prueba de regresión, no monitoreo del tráfico en vivo. La tabla de uso tiene tokens, latencia y estado, pero ninguna evaluación de calidad. Perfilar los documentos de origen describe los datos, no las respuestas.',
				trapEs: 'evaluate() es para desarrollo sobre un dataset. register() más start() es para el tráfico en vivo.',
				docs: [`${EVAL}/production-monitoring`, `${EVAL}/manage-production-scorers`],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm6-b1',
				objective: O2,
				kind: 'scenario',
				stem: 'A customer-facing chat assistant streams its answers. Users complain that it feels slow, and at peak hours some requests fail. The team wants a small set of operational metrics that reflects the user experience.\n\nWhich set should the engineer monitor?',
				options: [
					'BLEU and ROUGE scores on the development dataset',
					'Time to first token, output tokens per second and error rate',
					'Total monthly DBU consumption, spend per team and the number of rows in the vector index',
					'Recall at k of the retriever and the average chunk length',
				],
				stemEs: 'Un asistente de chat para clientes transmite sus respuestas en streaming. Los usuarios se quejan de que se siente lento, y en horas pico algunas solicitudes fallan. El equipo quiere un conjunto pequeño de métricas operativas que refleje la experiencia del usuario.\n\n¿Qué conjunto debe monitorear el ingeniero?',
				optionsEs: [
					'Puntajes BLEU y ROUGE en el dataset de desarrollo',
					'Tiempo hasta el primer token, tokens de salida por segundo y tasa de errores',
					'Consumo mensual total de DBU, gasto por equipo y número de filas del índice vectorial',
					'Recall at k del retriever y longitud promedio de los chunks',
				],
				answer: 1,
				explanation:
					'In a streaming chat, perceived speed is how long it takes to see the first token and how fast the rest arrives, and failures at peak show up as errors such as HTTP 429. BLEU and ROUGE compare text against references offline and say nothing about speed. Monthly DBUs and index size are cost and capacity figures. Recall at k and chunk length describe retrieval quality, not responsiveness.',
				trap: 'Match the metric to the complaint: latency and errors for slowness, judges for quality, cost tables for spend.',
				explanationEs:
					'En un chat con streaming, la velocidad percibida es cuánto tarda en aparecer el primer token y qué tan rápido llega el resto, y las fallas en horas pico se ven como errores, por ejemplo HTTP 429. BLEU y ROUGE comparan texto con referencias de forma offline y no dicen nada sobre la velocidad. Los DBU mensuales y el tamaño del índice son cifras de costo y capacidad. Recall at k y la longitud de los chunks describen la calidad de la recuperación, no la rapidez de respuesta.',
				trapEs: 'Ajusta la métrica a la queja: latencia y errores para la lentitud, judges para la calidad, tablas de costo para el gasto.',
				docs: [`${GW}/usage-tracking`, `${DOCS}/machine-learning/model-serving/production-optimization`],
			},
			{
				id: 'm6-b2',
				objective: O3,
				kind: 'scenario',
				stem: 'A RAG agent sometimes answers incorrectly. The team has expected facts for each test question and needs to know, for each failure, whether the retriever missed the information or the model ignored it.\n\nWhich approach answers this?',
				options: [
					'Monitor CPU utilization, memory and provisioned concurrency of the serving endpoint during the evaluation',
					'Compare the BLEU score of the final answers with that of the previous version',
					'Add a tokens-per-minute rate limit and watch which requests are rejected',
					'Trace with MLflow and score `RetrievalSufficiency` and `RetrievalGroundedness`',
				],
				stemEs: 'Un agente RAG a veces responde mal. El equipo tiene los hechos esperados de cada pregunta de prueba y necesita saber, para cada fallo, si el retriever no trajo la información o si el modelo la ignoró.\n\n¿Qué enfoque responde a esto?',
				optionsEs: [
					'Monitorear el uso de CPU, la memoria y la concurrencia aprovisionada del endpoint de serving durante la evaluación',
					'Comparar el puntaje BLEU de las respuestas finales con el de la versión anterior',
					'Agregar un límite de tokens por minuto y observar qué solicitudes se rechazan',
					'Trazar con MLflow y puntuar `RetrievalSufficiency` y `RetrievalGroundedness`',
				],
				answer: 3,
				explanation:
					'Tracing records each step, including the retrieved documents. `RetrievalSufficiency` tells whether the context held the expected facts (a retrieval problem if not), and `RetrievalGroundedness` tells whether the answer stuck to that context (a generation problem if not). Endpoint compute metrics diagnose infrastructure. A single BLEU score on the final answer cannot attribute a failure to a step. Rate limits reject traffic and explain nothing about quality.',
				trap: 'To locate a failure you need the trace of intermediate steps and one judge per step.',
				explanationEs:
					'El tracing registra cada paso, incluidos los documentos recuperados. `RetrievalSufficiency` dice si el contexto contenía los hechos esperados (si no, el problema es de recuperación), y `RetrievalGroundedness` dice si la respuesta se ciñó a ese contexto (si no, el problema es de generación). Las métricas de cómputo del endpoint diagnostican la infraestructura. Una sola puntuación BLEU sobre la respuesta final no puede atribuir la falla a un paso. Los rate limits rechazan tráfico y no explican nada sobre la calidad.',
				trapEs: 'Para ubicar una falla necesitas el trace de los pasos intermedios y un judge por paso.',
				docs: [`${EVAL}/concepts/judges/`, `${DOCS}/mlflow3/genai/tracing/overview`],
			},
			{
				id: 'm6-b3',
				objective: O4,
				kind: 'scenario',
				stem: 'A RAG chain is deployed to a Model Serving endpoint. Each week the team wants to read real production requests and responses, find the questions that were answered poorly and add them to an evaluation set.\n\nWhat should the engineer enable?',
				options: [
					'Usage tracking, and analyze the `system.serving.endpoint_usage` system table',
					'Unity Catalog lineage on the vector index',
					'AI Gateway inference tables on the endpoint',
					'Scale to zero, and inspect the logs written when the endpoint restarts',
				],
				stemEs: 'Una cadena RAG está desplegada en un endpoint de Model Serving. Cada semana el equipo quiere leer solicitudes y respuestas reales de producción, encontrar las preguntas mal respondidas y agregarlas a un conjunto de evaluación.\n\n¿Qué debe activar el ingeniero?',
				optionsEs: [
					'El seguimiento de uso, y analizar la tabla de sistema `system.serving.endpoint_usage`',
					'El linaje de Unity Catalog en el índice vectorial',
					'Las tablas de inferencia de AI Gateway en el endpoint',
					'Scale to zero, e inspeccionar los logs que se escriben cuando el endpoint se reinicia',
				],
				answer: 2,
				explanation:
					'Inference tables capture the request and response payloads of the endpoint into a Unity Catalog Delta table that can be queried, joined with feedback and turned into evaluation data; records can take up to about an hour to appear. The endpoint usage table has requester, token and status metadata but not the text. Lineage shows how data assets depend on each other. Scale to zero is a cost setting and its restart logs do not hold requests.',
				trap: 'Payloads live in inference tables; consumption metadata lives in usage tables.',
				explanationEs:
					'Las inference tables capturan los payloads de solicitud y respuesta del endpoint en una tabla Delta de Unity Catalog que se puede consultar, cruzar con el feedback y convertir en datos de evaluación; los registros pueden tardar hasta cerca de una hora en aparecer. La tabla de uso del endpoint tiene metadata del solicitante, los tokens y el estado, pero no el texto. El lineage muestra cómo dependen entre sí los activos de datos. Scale to zero es un ajuste de costo y sus logs de reinicio no contienen las solicitudes.',
				trapEs: 'Los payloads están en las inference tables; la metadata de consumo está en las tablas de uso.',
				docs: [`${GW}/inference-tables-serving-endpoints`, `${DOCS}/agents/custom-agents/model-serving/deploy-agent`],
			},
			{
				id: 'm6-b4',
				objective: O8,
				kind: 'scenario',
				stem: 'An agent built with Agent Framework calls its LLM through a Unity Gateway model service. The platform team needs the full request and response of each LLM call for auditing, and a way to report token consumption per requester.\n\nWhich TWO should the engineer use?',
				options: [
					'Inference tables enabled on the model service',
					'A rate limit in tokens per minute on the model service',
					'A data profile on the table that stores the source documents',
					'The `system.ai_gateway.usage` system table',
					'Unity Catalog lineage for the registered agent model',
				],
				stemEs: 'Un agente construido con Agent Framework llama a su LLM mediante un servicio de modelo de Unity Gateway. El equipo de plataforma necesita la solicitud y la respuesta completas de cada llamada al LLM para auditoría, y una forma de reportar el consumo de tokens por solicitante.\n\n¿Cuáles DOS debe usar el ingeniero?',
				optionsEs: [
					'Tablas de inferencia activadas en el servicio de modelo',
					'Un límite de tokens por minuto en el servicio de modelo',
					'Un perfil de datos en la tabla que guarda los documentos de origen',
					'La tabla de sistema `system.ai_gateway.usage`',
					'El linaje de Unity Catalog del modelo de agente registrado',
				],
				answer: [0, 3],
				explanation:
					'Inference tables log the request and response payloads to a Unity Catalog Delta table, and `system.ai_gateway.usage` records requester, token counts, latency and status for every call. A rate limit enforces a cap and returns HTTP 429, but it is not a report or an audit record. A data profile measures table data. Lineage shows dependencies between assets, not traffic.',
				trap: 'Inference tables = what was said. Usage table = who consumed how much. Rate limits = how much is allowed.',
				explanationEs:
					'Las inference tables registran los payloads de solicitud y respuesta en una tabla Delta de Unity Catalog, y `system.ai_gateway.usage` registra el solicitante, los tokens, la latencia y el estado de cada llamada. Un rate limit impone un tope y devuelve HTTP 429, pero no es un reporte ni un registro de auditoría. Un data profile mide los datos de una tabla. El lineage muestra dependencias entre activos, no tráfico.',
				trapEs: 'Inference tables = qué se dijo. Tabla de uso = quién consumió cuánto. Rate limits = cuánto se permite.',
				docs: [`${GW}/inference-tables`, `${GW}/usage-tracking`],
			},
			{
				id: 'm6-b5',
				objective: O10,
				kind: 'scenario',
				stem: 'A custom LLM judge scores the technical accuracy of an agent, but subject matter experts often disagree with its verdicts. The experts can spend a few hours reviewing real traces.\n\nHow should the engineer use their time to make the automated evaluation more reliable?',
				options: [
					'Label traces under the judge name, align the judge, and validate on held-out traces',
					'Switch the judge to a larger model and keep the same instructions without any expert labels',
					'Fine-tune the agent model on the verdicts that the judge produced',
					'Raise the sampling rate of production monitoring so the judge scores more traces',
				],
				stemEs: 'Un judge LLM a medida puntúa la exactitud técnica de un agente, pero los expertos en la materia a menudo no están de acuerdo con sus veredictos. Los expertos pueden dedicar unas horas a revisar trazas reales.\n\n¿Cómo debe usar el ingeniero ese tiempo para que la evaluación automática sea más confiable?',
				optionsEs: [
					'Etiquetar trazas con el nombre del judge, alinear el judge y validarlo con trazas reservadas',
					'Cambiar el judge a un modelo más grande y mantener las mismas instrucciones, sin etiquetas de expertos',
					'Hacer fine-tuning del modelo del agente con los veredictos que produjo el judge',
					'Subir la tasa de muestreo del monitoreo de producción para que el judge puntúe más trazas',
				],
				answer: 0,
				explanation:
					'Judge alignment uses expert feedback whose name matches the judge to make it agree with human standards, and held-out traces show whether it generalizes. A larger model still does not know the criteria of these experts. Databricks states that judge outputs should not be used to train or fine-tune an LLM, and doing so would copy the errors. More sampling only produces more of the same unreliable scores.',
				trap: 'Expert feedback calibrates the judge; the calibrated judge then scales that expertise.',
				explanationEs:
					'La alineación de un judge usa feedback de expertos cuyo nombre coincide con el del judge para que se ajuste a los criterios humanos, y los traces reservados muestran si generaliza. Un modelo más grande sigue sin conocer los criterios de estos expertos. Databricks indica que las salidas de los judges no deben usarse para entrenar ni hacer fine-tuning de un LLM, y hacerlo copiaría los errores. Más muestreo solo produce más de las mismas puntuaciones poco confiables.',
				trapEs: 'El feedback de los expertos calibra el judge; el judge calibrado luego lleva ese criterio a gran escala.',
				docs: [`${EVAL}/align-judges`, `${DOCS}/mlflow3/genai/human-feedback/expert-feedback/review-queues`],
			},
		],
	},
];
