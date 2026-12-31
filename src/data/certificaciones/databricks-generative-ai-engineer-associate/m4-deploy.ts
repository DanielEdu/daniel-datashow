import type { QuestionRound } from '../types';

const O1 = 'Code a chain using a pyfunc model with pre- and post-processing';
const O2 = 'Control access to resources from model serving endpoints';
const O3 = 'Code a simple chain according to requirements';
const O4 = 'Choose the basic elements needed to create a RAG application: model flavor, embedding model, retriever, dependencies, input examples, model signature';
const O5 = 'Register the model to Unity Catalog using MLflow';
const O6 = 'Create and query a Vector Search index';
const O7 = 'Identify how to serve an LLM application that leverages Foundation Model APIs';
const O8 = 'Explain the key concepts and components of Mosaic AI Vector Search';
const O9 = 'Identify batch inference workloads and apply ai_query() appropriately';
const O10 = 'Configure vector search for a particular solution based on number of embeddings, update frequency, latency, and cost requirements';
const O11 = 'Configure a persistent datastore to store and retrieve intermediate memory or structured information';
const O12 = 'Apply CI/CD best practices such as updating a Vector Search index, promoting prompts across environments, and testing individual components of an agent';
const O13 = 'Integrate managed, external, and custom MCP servers based on a given application requirements';
const O14 = 'Apply prompt version control and manage prompt lifecycle';
const O15 = 'Develop an appropriate interactive user facing interface for an agent usage scenario (Apps, Slack, Teams, etc.)';

const D = 'https://docs.databricks.com/aws/en';

export const m4: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm4-a1',
				objective: O1,
				kind: 'code',
				stem: 'A support chain must remove account numbers from the question **before** retrieval and append a legal disclaimer **after** the LLM answers. It is packaged as the custom model below and will be served on Model Serving.\n\nWhere should the engineer put these two steps?',
				code: {
					lang: 'python',
					src: `class SupportChain(mlflow.pyfunc.PythonModel):
    def load_context(self, context):
        self.chain = build_rag_chain()

    def predict(self, context, model_input):
        question = model_input["question"].iloc[0]
        # ??? remove account numbers
        answer = self.chain.invoke(question)
        # ??? append disclaimer
        return answer`,
				},
				options: [
					'Both in `load_context`, because MLflow runs that method around every request that reaches the serving endpoint',
					'Both in `predict`, removing the account numbers before `self.chain.invoke` and appending the disclaimer to its result',
					'Both in the input example, because the endpoint applies the transformations it observes there to live requests',
					'The removal in `load_context` and the disclaimer in the model description, which is added to every response',
				],
				answer: 1,
				explanation:
					'`predict` runs on every request, so per-request pre-processing and post-processing belong there, wrapped around the chain call. `load_context` runs once when the model is loaded and never sees a request, so nothing placed there can clean a question or edit an answer. The input example only documents the input format and is used to infer the signature. A model description is metadata and is never appended to responses.',
				trap: 'load_context = one time setup (clients, files, weights). predict = everything that depends on the request.',
				explanationEs:
					'`predict` se ejecuta en cada solicitud, así que el preprocesamiento y el posprocesamiento por solicitud van ahí, alrededor de la llamada a la cadena. `load_context` se ejecuta una vez, cuando se carga el modelo, y nunca ve una solicitud, así que nada de lo que pongas ahí puede limpiar una pregunta o editar una respuesta. El input example solo documenta el formato de entrada y sirve para inferir la signature. La descripción de un modelo es metadata y nunca se agrega a las respuestas.',
				trapEs: 'load_context = preparación única (clientes, archivos, pesos). predict = todo lo que depende de la solicitud.',
				docs: [`${D}/machine-learning/model-serving/deploy-custom-python-code`],
			},
			{
				id: 'm4-a2',
				objective: O2,
				kind: 'code',
				stem: 'An agent in `agent.py` queries an AI Search index and a Foundation Model APIs endpoint. It works in the notebook of the engineer, but after deployment to Model Serving every request fails with a permission error when it reaches those two resources. The agent does not need per-user permissions.\n\nWhat should the engineer do?',
				code: {
					lang: 'python',
					src: `with mlflow.start_run():
    info = mlflow.pyfunc.log_model(
        name="agent",
        python_model="agent.py",
        input_example=input_example,
        registered_model_name="prod.support.agent",
    )`,
				},
				options: [
					'Paste a personal access token of the engineer into `agent.py` so the endpoint can use it to call both resources',
					'Grant `CAN QUERY` on the agent endpoint to every end user of the application, so their permission reaches both resources',
					'Declare the index and the serving endpoint in the `resources` argument of `log_model`, then deploy the new model version',
					'Add the index name and the endpoint name to `pip_requirements` so they are installed in the serving container',
				],
				answer: 2,
				explanation:
					'Automatic authentication passthrough needs the dependencies declared at logging time (`DatabricksVectorSearchIndex`, `DatabricksServingEndpoint`). Databricks then issues short-lived, rotated credentials limited to those resources. A hard-coded token is a long-lived secret stored inside the model. `CAN QUERY` on the agent endpoint controls who can call the agent, not what the agent can reach. `pip_requirements` lists Python packages and has no effect on permissions.',
				trap: 'Works in the notebook but fails on the endpoint with permissions: missing resources in log_model.',
				explanationEs:
					'El automatic authentication passthrough necesita que las dependencias se declaren al hacer el log del modelo (`DatabricksVectorSearchIndex`, `DatabricksServingEndpoint`). Databricks emite entonces credenciales de corta duración, que rotan y se limitan a esos recursos. Un token escrito en el código es un secreto de larga duración guardado dentro del modelo. `CAN QUERY` sobre el endpoint del agente controla quién puede llamar al agente, no a qué puede acceder el agente. `pip_requirements` lista paquetes de Python y no afecta los permisos.',
				trapEs: 'Funciona en el notebook pero falla en el endpoint por permisos: faltan resources en log_model.',
				docs: [
					`${D}/agents/custom-agents/model-serving/agent-authentication-model-serving`,
					`${D}/agents/custom-agents/model-serving/log-agent`,
				],
			},
			{
				id: 'm4-a3',
				objective: O4,
				kind: 'scenario',
				stem: 'A Generative AI Engineer packages a RAG chain as a `pyfunc` model. The chain answers questions in the notebook. When the engineer tries to ship it, registration to Unity Catalog is rejected because the model has no signature, and a later test in an isolated environment fails with `ModuleNotFoundError` for one of the retrieval libraries.\n\nWhich TWO additions to the logging call fix these problems?',
				options: [
					'An `input_example`, so MLflow can infer the model signature from the input and the resulting output',
					'A larger workload size, so the serving container has room for the missing library',
					'A second AI Search index that stores the signature of the chain',
					'The `pip_requirements` (or `extra_pip_requirements`) that the chain needs at inference time',
					'The embedding model weights as the model flavor, so the flavor defines both inputs and libraries',
				],
				answer: [0, 3],
				explanation:
					'Models in Unity Catalog require a signature, and passing an `input_example` lets MLflow infer it. Declaring the pip requirements makes the serving environment install the libraries the code imports. Workload size changes compute capacity, not which packages exist. A search index stores documents and vectors, not model metadata. The flavor describes how the model is saved and loaded (`pyfunc`, `langchain`), and the embedding model is a separate dependency reached through an endpoint.',
				trap: 'RAG package checklist: flavor, embedding model, retriever, dependencies, input example, signature.',
				explanationEs:
					'Los modelos en Unity Catalog requieren una signature, y pasar un `input_example` permite que MLflow la infiera. Declarar los pip requirements hace que el entorno de serving instale las librerías que importa el código. El workload size cambia la capacidad de cómputo, no qué paquetes existen. Un índice de búsqueda guarda documentos y vectores, no metadata del modelo. El flavor describe cómo se guarda y se carga el modelo (`pyfunc`, `langchain`), y el modelo de embeddings es una dependencia aparte a la que se llega por un endpoint.',
				trapEs: 'Lista de un paquete RAG: flavor, modelo de embeddings, retriever, dependencias, input example, signature.',
				docs: [
					`${D}/machine-learning/model-serving/deploy-custom-python-code`,
					`${D}/machine-learning/manage-model-lifecycle/`,
				],
			},
			{
				id: 'm4-a4',
				objective: O5,
				kind: 'scenario',
				stem: 'An engineer has logged a chain with MLflow and holds its `info.model_uri`. The model must be governed by Unity Catalog, in catalog `prod` and schema `hr`, so that permissions can be granted to a service principal.\n\nWhich code registers it correctly?',
				options: [
					'`mlflow.set_registry_uri("databricks-uc")` and then `mlflow.register_model(info.model_uri, "hr_bot")`',
					'`mlflow.set_tracking_uri("databricks-uc")` and then `mlflow.register_model(info.model_uri, "prod.hr.hr_bot")`',
					'`mlflow.set_registry_uri("databricks")` and then `mlflow.register_model(info.model_uri, "prod.hr.hr_bot")`',
					'`mlflow.set_registry_uri("databricks-uc")` and then `mlflow.register_model(info.model_uri, "prod.hr.hr_bot")`',
				],
				answer: 3,
				explanation:
					'Unity Catalog registration uses the `databricks-uc` registry URI and a three-level name `catalog.schema.model`. A one-level name does not place the model in `prod.hr`. The tracking URI controls where runs and experiments are logged, not where models are registered. The `databricks` registry URI points to the legacy Workspace Model Registry. Creating the model also requires `USE CATALOG`, `USE SCHEMA` and `CREATE MODEL`.',
				trap: 'UC model = registry URI databricks-uc + catalog.schema.model + signature.',
				explanationEs:
					'El registro en Unity Catalog usa el registry URI `databricks-uc` y un nombre de tres niveles `catalog.schema.model`. Un nombre de un solo nivel no ubica el modelo en `prod.hr`. El tracking URI controla dónde se registran los runs y experimentos, no dónde se registran los modelos. El registry URI `databricks` apunta al Workspace Model Registry legacy. Crear el modelo también requiere `USE CATALOG`, `USE SCHEMA` y `CREATE MODEL`.',
				trapEs: 'Modelo en UC = registry URI databricks-uc + catalog.schema.model + signature.',
				docs: [`${D}/machine-learning/manage-model-lifecycle/`],
			},
			{
				id: 'm4-a5',
				objective: O6,
				kind: 'code',
				stem: 'The call below fails when an engineer creates an index on a **standard** AI Search (formerly Vector Search) endpoint. The source table `main.hr.chunks` is a Delta table with a `text` column and no precomputed vectors. It has neither change data feed nor row tracking enabled.\n\nWhat should the engineer do?',
				code: {
					lang: 'python',
					src: `client.create_delta_sync_index(
    endpoint_name="hr_endpoint",
    source_table_name="main.hr.chunks",
    index_name="main.hr.chunks_index",
    pipeline_type="TRIGGERED",
    primary_key="chunk_id",
    embedding_source_column="text",
    embedding_model_endpoint_name="databricks-gte-large-en",
)`,
				},
				options: [
					'Enable change data feed on the table with `ALTER TABLE main.hr.chunks SET TBLPROPERTIES (delta.enableChangeDataFeed = true)`',
					'Replace `embedding_source_column` with `embedding_vector_column="text"` so the text is used directly as the vector',
					'Change `pipeline_type` to `CONTINUOUS`, which streams the whole table and therefore needs no change tracking on it',
					'Switch to `create_direct_access_index`, which keeps itself synchronized with any Delta table',
				],
				answer: 0,
				explanation:
					'A Delta Sync index on a standard endpoint needs the source table to use a change data feed so the sync can process only what changed. `embedding_vector_column` expects a column of precomputed `array<float>` vectors, not raw text. Continuous sync also depends on the change feed. A Direct Vector Access index does not sync from a table at all: the application has to upsert and delete records itself.',
				trap: 'Standard endpoint + Delta Sync = change data feed on the source table (row tracking enables it automatically).',
				explanationEs:
					'Un Delta Sync index en un endpoint estándar necesita que la tabla de origen use change data feed para que la sincronización procese solo lo que cambió. `embedding_vector_column` espera una columna `array<float>` con vectores ya calculados, no texto sin procesar. La sincronización continua también depende del change feed. Un Direct Vector Access index no se sincroniza desde ninguna tabla: la aplicación debe hacer el upsert y el borrado de los registros por su cuenta.',
				trapEs: 'Endpoint estándar + Delta Sync = change data feed en la tabla de origen (row tracking lo activa automáticamente).',
				docs: [`${D}/ai-search/create-ai-search`, `${D}/ai-search/ai-search`],
			},
			{
				id: 'm4-a6',
				objective: O9,
				kind: 'scenario',
				stem: 'Every night a retailer must generate a one-line summary and a category for about 2 million product reviews stored in a Delta table. Results are read the next morning in a report. Nobody waits for an individual answer, and a few bad rows must not discard the rest of the work.\n\nWhich approach fits best?',
				options: [
					'A Databricks App where a team of analysts pastes the reviews into a chat every night and saves the answers into a table',
					'A driver-side Python loop that sends one REST request per review to a real-time endpoint and stops at the first error',
					'A scheduled Lakeflow Job that runs SQL with `ai_query` over the table, with `failOnError => false`, and writes the results to Delta',
					'An AI Search index over the reviews that is queried once per review to produce the summary',
				],
				answer: 2,
				explanation:
					'A large, scheduled, latency-tolerant workload is batch inference. `ai_query` runs on the whole table, handles parallelization and retries, and with `failOnError => false` it returns an error message for the failed rows instead of failing the query. A chat app is for interactive use. A sequential loop from the driver is slow and loses the run on the first failure. AI Search retrieves similar records, it does not generate summaries or categories.',
				trap: 'Millions of rows, scheduled, nobody waiting: ai_query (batch), not a real-time request loop.',
				explanationEs:
					'Una carga grande, programada y tolerante a la latencia es inferencia batch. `ai_query` se ejecuta sobre toda la tabla, se encarga de la paralelización y los reintentos, y con `failOnError => false` devuelve un mensaje de error en las filas que fallaron en lugar de hacer fallar la consulta. Una app de chat es para uso interactivo. Un bucle secuencial desde el driver es lento y pierde la ejecución al primer fallo. AI Search recupera registros similares, no genera resúmenes ni categorías.',
				trapEs: 'Millones de filas, programado y sin nadie esperando: ai_query (batch), no un bucle de solicitudes en tiempo real.',
				docs: [`${D}/large-language-models/ai-query`, `${D}/large-language-models/batch-inference-pipelines`],
			},
			{
				id: 'm4-a7',
				objective: O10,
				kind: 'scenario',
				stem: 'A media company needs semantic search over 450 million embeddings of dimension 768. The source table is refreshed once a day. A response time of around half a second is acceptable, and the main goal is the lowest cost with little operational work.\n\nHow should AI Search be configured?',
				options: [
					'A standard endpoint with a Delta Sync index in continuous mode, so the daily changes arrive within seconds',
					'A standard endpoint with a high target QPS and a Delta Sync index in triggered mode',
					'A storage-optimized endpoint with a Direct Vector Access index that a custom job updates row by row',
					'A storage-optimized endpoint with a Delta Sync index in triggered mode, synced after the daily refresh',
				],
				answer: 3,
				explanation:
					'Storage-optimized endpoints target very large indexes (over one billion vectors at dimension 768) at a lower cost per vector, with somewhat higher latency, and triggered sync runs only when needed. A standard endpoint holds about 320 million vectors at dimension 768, so 450 million do not fit, and continuous mode or extra target QPS add cost the requirement does not ask for. Storage-optimized endpoints do not support Direct Vector Access indexes.',
				trap: 'Storage-optimized: huge and cheap, slower, triggered sync only. Standard: low latency, about 320M vectors at 768.',
				explanationEs:
					'Los endpoints storage-optimized están pensados para índices muy grandes (más de mil millones de vectores con dimensión 768) a un costo menor por vector, con una latencia algo mayor, y la sincronización triggered se ejecuta solo cuando hace falta. Un endpoint estándar admite unos 320 millones de vectores con dimensión 768, así que 450 millones no caben, y el modo continuo o un target QPS adicional suman un costo que el requisito no pide. Los endpoints storage-optimized no admiten índices Direct Vector Access.',
				trapEs: 'Storage-optimized: enorme y barato, más lento, solo sincronización triggered. Estándar: baja latencia, unos 320 M de vectores a 768.',
				docs: [`${D}/ai-search/ai-search`, `${D}/ai-search/best-practices`, `${D}/ai-search/cost-management`],
			},
			{
				id: 'm4-a8',
				objective: O11,
				kind: 'scenario',
				stem: 'A travel assistant must remember each customer preference, such as seat type, in conversations that happen weeks apart. The serving endpoint runs several replicas and can scale to zero.\n\nWhich design meets the requirement?',
				options: [
					'Write preferences to a Lakebase-backed agent memory store keyed by the customer, and have the agent search it when a new conversation starts',
					'Keep a Python dictionary as an attribute of the `pyfunc` model, keyed by customer, and add new entries to it on every request',
					'Log each preference as an MLflow parameter of the run that logged the model',
					'Rely on the long context window of the LLM, which retains what each customer said in sessions from earlier weeks without extra storage',
				],
				answer: 0,
				explanation:
					'Long-term memory must live in a durable store outside the serving process. Databricks agent memory is backed by Lakebase (Postgres), entries are partitioned by actor and can be searched in natural language. An in-process dictionary is lost on restart or scale to zero and is not shared between replicas. MLflow parameters describe a training or logging run and are not an application database. LLM calls are stateless: only what is sent in the request is in the context.',
				trap: 'State that must survive restarts and replicas goes to Lakebase, never to memory inside the model object.',
				explanationEs:
					'La memoria de largo plazo debe vivir en un almacenamiento durable fuera del proceso de serving. La memoria de agentes de Databricks se apoya en Lakebase (Postgres), y sus entradas se particionan por actor y se pueden buscar en lenguaje natural. Un diccionario dentro del proceso se pierde al reiniciar o al escalar a cero y no se comparte entre réplicas. Los parámetros de MLflow describen un run de entrenamiento o de registro y no son una base de datos para la aplicación. Las llamadas al LLM no guardan estado: en el contexto solo está lo que se envía en la solicitud.',
				trapEs: 'El estado que debe sobrevivir a reinicios y réplicas va en Lakebase, nunca en memoria dentro del objeto del modelo.',
				docs: [`${D}/agents/custom-agents/stateful-agents`, `${D}/agents/agent-memory/managed-memory`],
			},
			{
				id: 'm4-a9',
				objective: O13,
				kind: 'scenario',
				stem: 'An agent needs two tools: natural-language questions over sales tables already curated in one Genie Agent (formerly Genie Space), and a ticketing vendor that runs its own MCP server over Streamable HTTP and requires an API key. The team wants as little code to maintain as possible, with governed credentials.\n\nWhich TWO actions should the engineer take?',
				options: [
					'Build a custom MCP server on Databricks Apps that reimplements both the sales queries and the vendor API',
					'Connect the agent to the Databricks-provided MCP server for that Genie Agent',
					'Write the vendor API key in the system prompt so the model can send it with each tool call',
					'Copy the sales tables into an AI Search index and use similarity search to calculate totals',
					'Register the vendor server as an external MCP through a Unity Catalog HTTP connection that holds the key',
				],
				answer: [1, 4],
				explanation:
					'Databricks already provides an MCP server for Genie Agents, so there is nothing to host, and it applies the permissions of the caller. An existing third-party MCP server is registered as an external MCP: the credential stays in the Unity Catalog connection and access is granted and audited centrally. A custom wrapper adds code and maintenance for capabilities that already exist. A key in the prompt can leak through outputs, logs and traces. Similarity search returns similar text, it does not aggregate sales figures.',
				trap: 'Managed (Databricks-provided) for Databricks data, external for a third-party MCP that already exists, custom only when no server exists.',
				explanationEs:
					'Databricks ya ofrece un servidor MCP para los Genie Agents, así que no hay nada que alojar, y aplica los permisos de quien llama. Un servidor MCP de terceros que ya existe se registra como MCP externo: la credencial queda en la conexión de Unity Catalog y el acceso se otorga y se audita de forma centralizada. Un wrapper propio agrega código y mantenimiento para capacidades que ya existen. Una clave en el prompt puede filtrarse por las salidas, los logs y los traces. La búsqueda por similitud devuelve texto parecido, no agrega cifras de ventas.',
				trapEs: 'Administrado (provisto por Databricks) para datos de Databricks, externo para un MCP de terceros que ya existe, propio solo cuando no existe ningún servidor.',
				docs: [
					`${D}/agents/mcp-tools/`,
					`${D}/agents/mcp-tools/built-in-mcp-services`,
					`${D}/ai-gateway/register-mcp-service`,
				],
			},
			{
				id: 'm4-a10',
				objective: O15,
				kind: 'scenario',
				stem: 'Regional managers work all day in Microsoft Teams. They want to ask questions about sales data that is already curated in a Genie Agent, each one seeing only what Unity Catalog allows them to see. The team does not want to develop or host a user interface.\n\nWhat should the engineer set up?',
				options: [
					'A Streamlit app on Databricks Apps with its own chat screen, shared by link in a Teams channel',
					'The Databricks Genie app for Microsoft Teams, with that Genie Agent pinned for the managers',
					'The MLflow Review App, so managers can ask questions and label the answers',
					'AI Playground, with the Genie Agent added as a tool for each manager',
				],
				answer: 1,
				explanation:
					'The Databricks Genie app brings Genie into Teams direct messages and channels, can be pinned to a specific Genie Agent and answers with the permissions of each user, with no interface to build. A Streamlit app is a separate interface that the team must write and maintain. The Review App is meant for experts to give feedback on an agent. AI Playground is for prototyping, not for business users inside Teams.',
				trap: 'Users already live in Teams or Slack: bring the agent there. Custom screens or workflows: Databricks Apps.',
				explanationEs:
					'La app Databricks Genie lleva Genie a los mensajes directos y canales de Teams, se puede fijar a un Genie Agent específico y responde con los permisos de cada usuario, sin ninguna interfaz que construir. Una app de Streamlit es una interfaz aparte que el equipo debe escribir y mantener. La Review App está pensada para que los expertos den feedback sobre un agente. AI Playground es para prototipar, no para usuarios de negocio dentro de Teams.',
				trapEs: 'Los usuarios ya viven en Teams o Slack: lleva el agente ahí. Pantallas o flujos a medida: Databricks Apps.',
				docs: [`${D}/integrations/msft-teams`, `${D}/integrations/msft-genie`],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm4-b1',
				objective: O3,
				kind: 'code',
				stem: 'A chain must take a question, place it in a prompt, send it to a Databricks-hosted chat model and return the answer as a plain string.\n\nWhich expression should replace `____`?',
				code: {
					lang: 'python',
					src: `from databricks_langchain import ChatDatabricks
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

prompt = ChatPromptTemplate.from_template("Answer in one sentence: {question}")
llm = ChatDatabricks(endpoint="databricks-meta-llama-3-3-70b-instruct")
chain = ____
chain.invoke({"question": "What is a Delta table?"})`,
				},
				options: [
					'`llm | prompt | StrOutputParser()`',
					'`prompt | StrOutputParser() | llm`',
					'`prompt | llm | StrOutputParser()`',
					'`StrOutputParser() | prompt | llm`',
				],
				answer: 2,
				explanation:
					'Data flows left to right: the prompt template turns the input dictionary into messages, the chat model returns a message object, and `StrOutputParser` extracts its text. Putting the model first sends it an unformatted dictionary. Putting the parser before the model leaves the final result as a message object instead of a string. Putting the parser first gives it a dictionary that is not a model output.',
				trap: 'Order of a basic chain: prompt, model, parser. A retriever, when present, goes before the prompt.',
				explanationEs:
					'Los datos fluyen de izquierda a derecha: el prompt template convierte el diccionario de entrada en mensajes, el chat model devuelve un objeto mensaje y `StrOutputParser` extrae su texto. Poner primero el modelo le envía un diccionario sin formato. Poner el parser antes del modelo deja el resultado final como un objeto mensaje en lugar de un string. Poner primero el parser le entrega un diccionario que no es una salida del modelo.',
				trapEs: 'Orden de una cadena básica: prompt, modelo, parser. El retriever, cuando existe, va antes del prompt.',
				docs: [`${D}/mlflow3/genai/tracing/integrations/langchain`, `${D}/agents/custom-agents/model-serving/log-agent`],
			},
			{
				id: 'm4-b2',
				objective: O7,
				kind: 'scenario',
				stem: 'A RAG chain written in Python calls a pay-per-token Foundation Model APIs endpoint for generation and an AI Search index for retrieval. A web team needs a single REST endpoint that runs the whole chain.\n\nHow should the application be served?',
				options: [
					'Log the chain with MLflow, register it in Unity Catalog and serve it on a CPU custom model endpoint that declares the LLM endpoint and the index as resources',
					'Create a GPU provisioned throughput endpoint for the LLM and upload the chain code into it, so that the code, the retriever and the model all share the same GPUs',
					'Give the web team the URL of the pay-per-token endpoint, which retrieves context from the index on its own',
					'Run the chain once a night with `ai_query` and let the web team look up the stored answers',
				],
				answer: 0,
				explanation:
					'With Foundation Model APIs the model inference already happens in Databricks-hosted endpoints, so the chain only orchestrates: it can be served as a custom model on CPU that calls them. Provisioned throughput serves supported model architectures, not arbitrary chain code. A foundation model endpoint only generates text and knows nothing about your index. A nightly batch cannot answer new questions in real time.',
				trap: 'The chain endpoint needs no GPU when the LLM is behind Foundation Model APIs.',
				explanationEs:
					'Con Foundation Model APIs la inferencia del modelo ya ocurre en endpoints alojados por Databricks, así que la cadena solo orquesta: se puede servir como modelo personalizado en CPU que los llama. Provisioned throughput sirve arquitecturas de modelos compatibles, no código arbitrario de una cadena. Un endpoint de foundation model solo genera texto y no sabe nada de tu índice. Un batch nocturno no puede responder preguntas nuevas en tiempo real.',
				trapEs: 'El endpoint de la cadena no necesita GPU cuando el LLM está detrás de Foundation Model APIs.',
				docs: [
					`${D}/machine-learning/foundation-model-apis/`,
					`${D}/agents/custom-agents/model-serving/deploy-agent`,
				],
			},
			{
				id: 'm4-b3',
				objective: O8,
				kind: 'concept',
				stem: 'A Generative AI Engineer explains Databricks AI Search (formerly Mosaic AI Vector Search) to a new team.\n\nWhich TWO statements are correct?',
				options: [
					'A Direct Vector Access index automatically picks up inserts and deletes made in its source Delta table',
					'A Delta Sync index follows its source table, either continuously or when a sync is triggered',
					'The default similarity metric is cosine similarity, so there is never any reason to normalize embeddings',
					'An index is served by an AI Search endpoint and is governed as an object in Unity Catalog',
					'Hybrid search discards the embeddings and ranks documents with keyword matching only',
				],
				answer: [1, 3],
				explanation:
					'The two building blocks are the endpoint (compute that serves queries, able to host several indexes) and the index (a Unity Catalog object). A Delta Sync index stays in step with its source in continuous or triggered mode. A Direct Vector Access index has no source table sync: you upsert and delete through the API. AI Search ranks by L2 distance (HNSW), so vectors must be normalized if you want cosine behaviour. Hybrid search combines vector similarity and BM25 keyword scoring.',
				trap: 'L2 by default: normalize embeddings to get the same ranking as cosine similarity.',
				explanationEs:
					'Las dos piezas son el endpoint (el cómputo que atiende las consultas y puede alojar varios índices) y el índice (un objeto de Unity Catalog). Un Delta Sync index se mantiene al día con su origen en modo continuo o triggered. Un Direct Vector Access index no se sincroniza con una tabla de origen: haces el upsert y el borrado por la API. AI Search ordena por distancia L2 (HNSW), así que hay que normalizar los vectores si quieres un comportamiento de coseno. La búsqueda híbrida combina similitud vectorial y puntuación por palabras clave BM25.',
				trapEs: 'L2 por defecto: normaliza los embeddings para obtener el mismo orden que con la similitud de coseno.',
				docs: [`${D}/ai-search/ai-search`],
			},
			{
				id: 'm4-b4',
				objective: O12,
				kind: 'scenario',
				stem: 'A team releases an agent with a retriever tool and a calculation tool through dev, staging and production. The release pipeline must keep the search index current after each document load and catch regressions in individual parts before production.\n\nWhich TWO practices should the team adopt?',
				options: [
					'After the ingestion task, add a job task that calls `index.sync()` on the triggered Delta Sync index',
					'Delete the index and create it again from scratch on every code release',
					'Unit-test each tool and the retriever on their own, then gate promotion on `mlflow.genai.evaluate` results for an evaluation dataset',
					'Edit the production prompt and tools directly, and copy the changes back to dev when there is time',
					'Test only the final answer in production and collect user complaints to find which part failed',
				],
				answer: [0, 2],
				explanation:
					'Orchestrating the sync right after ingestion keeps a triggered index current without paying for continuous sync, and reuses embeddings instead of rebuilding. Testing components separately shows which part broke, and an evaluation gate in staging stops quality regressions before promotion. Recreating the index recomputes work and can interrupt retrieval. Editing production first bypasses review and version control. Testing only end to end in production finds failures late and does not localize them.',
				trap: 'CI/CD for agents: test tools and retriever in isolation, evaluate the whole agent, then promote.',
				explanationEs:
					'Orquestar la sincronización justo después de la ingesta mantiene al día un índice triggered sin pagar sincronización continua, y reutiliza los embeddings en lugar de reconstruirlos. Probar los componentes por separado muestra qué parte se rompió, y una evaluación obligatoria en staging frena las regresiones de calidad antes de promover. Recrear el índice repite trabajo y puede interrumpir la recuperación. Editar primero en producción se salta la revisión y el control de versiones. Probar solo de extremo a extremo en producción encuentra las fallas tarde y no las localiza.',
				trapEs: 'CI/CD para agentes: prueba herramientas y retriever por separado, evalúa el agente completo y luego promueve.',
				docs: [
					`${D}/ai-search/create-ai-search`,
					`${D}/mlflow3/genai/eval-monitor/`,
					`${D}/developers/best-practices`,
				],
			},
			{
				id: 'm4-b5',
				objective: O14,
				kind: 'scenario',
				stem: 'A deployed application loads its prompt with `prompts:/main.agents.support@production`. The alias points to version 4, which is producing bad answers. Version 3 worked well.\n\nHow can the engineer roll back without changing or redeploying the application?',
				options: [
					'Register the text of version 3 as a new prompt version and leave the alias where it is',
					'Delete the `production` alias with `mlflow.genai.delete_prompt_alias`',
					'Change the URI in the code to `prompts:/main.agents.support/3` and redeploy the application',
					'Run `mlflow.genai.set_prompt_alias` to point `production` at version 3',
				],
				answer: 3,
				explanation:
					'Prompt versions are immutable and an alias is a movable pointer, so reassigning `production` to version 3 rolls back with no code change once the client picks up the new target. Registering a new version does nothing while the alias still points to version 4. Deleting the alias makes the load fail. Pinning the version number in code works, but it requires the change and redeployment the question rules out.',
				trap: 'Versions are immutable, aliases move. Promotion and rollback are alias reassignments.',
				explanationEs:
					'Las versiones de un prompt son inmutables y un alias es un puntero que se puede mover, así que reasignar `production` a la versión 3 revierte el cambio sin tocar código, una vez que el cliente toma el nuevo destino. Registrar una versión nueva no hace nada mientras el alias siga apuntando a la versión 4. Borrar el alias hace fallar la carga. Fijar el número de versión en el código funciona, pero exige el cambio y el redespliegue que la pregunta descarta.',
				trapEs: 'Las versiones son inmutables, los alias se mueven. Promover y revertir es reasignar un alias.',
				docs: [
					`${D}/mlflow3/genai/prompt-version-mgmt/prompt-registry/`,
					`${D}/mlflow3/genai/prompt-version-mgmt/prompt-registry/use-prompts-in-deployed-apps`,
				],
			},
			{
				id: 'm4-b6',
				objective: O1,
				kind: 'code',
				stem: 'The pre-processing of this custom model expands acronyms with a CSV file. It works in the notebook, but the served model cannot find the file.\n\nWhich change fixes it?',
				code: {
					lang: 'python',
					src: `class Expander(mlflow.pyfunc.PythonModel):
    def load_context(self, context):
        self.terms = pd.read_csv("/Workspace/Users/ana@corp.com/terms.csv")

    def predict(self, context, model_input):
        return self.chain_with_terms(model_input, self.terms)`,
				},
				options: [
					'Move the `read_csv` call to `predict`, so the workspace file is read again from its path on each request',
					'Log the file with `artifacts={"terms": ...}` and read `context.artifacts["terms"]` in `load_context`',
					'Add the path of the CSV file to `pip_requirements` so it is downloaded with the libraries',
					'Put the workspace path in the `input_example` so the endpoint mounts it',
				],
				answer: 1,
				explanation:
					'`artifacts` copies the file into the model itself, and `context.artifacts` gives the path of that packaged copy wherever the model is loaded. Reading the workspace path on each request fails for the same reason and adds latency. `pip_requirements` only installs Python packages. The input example describes the request format and mounts nothing.',
				trap: 'Files the model needs travel as artifacts, not as paths from your workspace.',
				explanationEs:
					'`artifacts` copia el archivo dentro del propio modelo, y `context.artifacts` da la ruta de esa copia empaquetada dondequiera que se cargue el modelo. Leer la ruta del workspace en cada solicitud falla por la misma razón y agrega latencia. `pip_requirements` solo instala paquetes de Python. El input example describe el formato de la solicitud y no monta nada.',
				trapEs: 'Los archivos que necesita el modelo viajan como artifacts, no como rutas de tu workspace.',
				docs: [`${D}/machine-learning/model-serving/deploy-custom-python-code`],
			},
			{
				id: 'm4-b7',
				objective: O2,
				kind: 'scenario',
				stem: 'An HR agent served on Model Serving reads a Unity Catalog table protected by row filters. Each employee must get answers built only from the rows that employee is allowed to read.\n\nWhich approach meets this requirement?',
				options: [
					'Use automatic authentication passthrough and declare the table in `resources`, so the row filters are evaluated for each caller',
					'Grant each employee `CAN QUERY` on the endpoint and nothing else',
					'Retrieve all rows with a shared credential and add to the system prompt an instruction to show each employee only their own rows',
					'Use on-behalf-of-user authentication: declare the needed API scopes when logging and create the user-credential client inside `predict`',
				],
				answer: 3,
				explanation:
					'On-behalf-of-user authentication runs the data access with the identity of the person calling, so Unity Catalog row filters apply per user. The identity is only known at request time, which is why the client is created in `predict`. It is a preview that a workspace admin must enable. Automatic passthrough uses one system service principal for all callers. `CAN QUERY` controls who may call the endpoint, not which rows are returned. A prompt instruction is not an access control.',
				trap: 'Same access for everyone: automatic passthrough. Different data per user: on-behalf-of-user.',
				explanationEs:
					'La autenticación on-behalf-of-user ejecuta el acceso a los datos con la identidad de la persona que llama, así que los row filters de Unity Catalog se aplican por usuario. La identidad solo se conoce en el momento de la solicitud, y por eso el cliente se crea en `predict`. Es una funcionalidad en preview que un administrador del workspace debe habilitar. El automatic passthrough usa un único service principal del sistema para todos. `CAN QUERY` controla quién puede llamar al endpoint, no qué filas se devuelven. Una instrucción en el prompt no es un control de acceso.',
				trapEs: 'Mismo acceso para todos: automatic passthrough. Datos distintos por usuario: on-behalf-of-user.',
				docs: [`${D}/agents/custom-agents/model-serving/agent-authentication-model-serving`],
			},
			{
				id: 'm4-b8',
				objective: O6,
				kind: 'code',
				stem: 'Technicians search maintenance manuals. Queries include exact error codes such as `E-4012` and also free descriptions of symptoms. The index is a Delta Sync index with Databricks-managed embeddings.\n\nWhich argument should replace `____`?',
				code: {
					lang: 'python',
					src: `results = index.similarity_search(
    query_text="E-4012 pump vibrates after restart",
    columns=["chunk_id", "text"],
    num_results=5,
    ____
)`,
				},
				options: [
					'`query_type="hybrid"`',
					'`query_type="FULL_TEXT"`',
					'`query_type="ann"`',
					'`filters={"text": "E-4012"}`',
				],
				answer: 0,
				explanation:
					'Hybrid search combines semantic similarity with keyword matching, which covers both free descriptions and exact identifiers. Full-text search (Beta) is keyword only and would miss passages that describe the symptom in other words. `ann`, the default, is vector only and often misses exact codes. A filter on the text column restricts which rows are eligible and does not rank by relevance, so useful passages that do not match it are excluded.',
				trap: 'SKUs, codes and proper names in the query: hybrid search.',
				explanationEs:
					'La búsqueda híbrida combina similitud semántica con coincidencia de palabras clave, lo que cubre tanto las descripciones libres como los identificadores exactos. La búsqueda full-text (Beta) es solo por palabras clave y omitiría pasajes que describen el síntoma con otras palabras. `ann`, el valor por defecto, es solo vectorial y a menudo no encuentra códigos exactos. Un filtro sobre la columna de texto restringe qué filas son elegibles y no ordena por relevancia, así que excluye pasajes útiles que no lo cumplen.',
				trapEs: 'SKU, códigos y nombres propios en la consulta: búsqueda híbrida.',
				docs: [`${D}/ai-search/query-ai-search`],
			},
			{
				id: 'm4-b9',
				objective: O13,
				kind: 'scenario',
				stem: 'A team has proprietary Python logic that prices insurance quotes. No MCP server exists for it. Several agents and coding assistants in the company must discover and call it through MCP.\n\nWhat should the engineer do?',
				options: [
					'Register the Git repository that holds the code as an external MCP server',
					'Use the Databricks-provided SQL MCP server and ask the model to rewrite the pricing logic as queries',
					'Build a custom MCP server that exposes the logic as tools and host it on Databricks Apps',
					'Copy the Python functions into the system prompt of each agent so the model runs them',
				],
				answer: 2,
				explanation:
					'When no server exists, you write a custom MCP server and host it on Databricks Apps, which gives it compute, authentication and an HTTPS `/mcp` URL that any client can use. Registering an external MCP requires a running server that speaks Streamable HTTP, which a code repository does not. A SQL server runs queries and would leave the business logic to be improvised by the model. Text in a prompt is not executed and cannot be governed as a tool.',
				trap: 'Your own logic and no server: custom MCP on Databricks Apps.',
				explanationEs:
					'Cuando no existe ningún servidor, escribes un servidor MCP propio y lo alojas en Databricks Apps, que le da cómputo, autenticación y una URL HTTPS `/mcp` que cualquier cliente puede usar. Registrar un MCP externo requiere un servidor en ejecución que hable Streamable HTTP, y un repositorio de código no lo es. Un servidor SQL ejecuta consultas y dejaría que el modelo improvisara la lógica de negocio. El texto en un prompt no se ejecuta ni se puede gobernar como herramienta.',
				trapEs: 'Lógica propia y ningún servidor: MCP propio en Databricks Apps.',
				docs: [`${D}/agents/mcp-tools/custom-mcp`, `${D}/ai-gateway/register-mcp-service`],
			},
			{
				id: 'm4-b10',
				objective: O9,
				kind: 'scenario',
				stem: 'A custom triage chain is registered as `main.support.triage_model` and served on the endpoint `triage-endpoint`, whose input has one field, `question`. Each week an analyst must apply that same chain to every row of `main.support.tickets` in SQL, without losing the run if some rows fail.\n\nWhich query should the analyst use?',
				options: [
					'`SELECT id, ai_query("main.support.triage_model", request => named_struct("question", body), failOnError => false) FROM main.support.tickets`',
					'`SELECT id, ai_query("triage-endpoint", request => named_struct("question", body), failOnError => false) FROM main.support.tickets`',
					'`SELECT id, ai_summarize(body) FROM main.support.tickets`',
					'`SELECT * FROM vector_search(index => "triage-endpoint", query_text => "open tickets")`',
				],
				answer: 1,
				explanation:
					'For a custom model, `ai_query` takes the name of the serving endpoint and a struct whose fields match the model input, and `failOnError => false` keeps successful rows and reports errors for the others. The registered model name is not an endpoint. `ai_summarize` is a task-specific function that uses its own model, not the triage chain. `vector_search` retrieves from a search index and cannot invoke a serving endpoint.',
				trap: 'ai_query calls an endpoint, not a UC model name. Custom model request = named_struct matching the signature.',
				explanationEs:
					'Para un modelo personalizado, `ai_query` recibe el nombre del serving endpoint y un struct cuyos campos coinciden con la entrada del modelo, y `failOnError => false` conserva las filas correctas e informa los errores de las demás. El nombre del modelo registrado no es un endpoint. `ai_summarize` es una función para una tarea específica que usa su propio modelo, no la cadena de triage. `vector_search` recupera de un índice de búsqueda y no puede invocar un serving endpoint.',
				trapEs: 'ai_query llama a un endpoint, no a un nombre de modelo de UC. Solicitud a un modelo personalizado = named_struct que coincida con la signature.',
				docs: [`${D}/sql/language-manual/functions/ai_query`, `${D}/large-language-models/ai-query`],
			},
		],
	},
];
