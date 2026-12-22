// Catálogo de certificaciones de la sección /certificaciones.
// Cada certificación lista sus secciones de examen (peso, preguntas, objetivos literales de la guía oficial).
// El contenido de teoría vive en src/content/certificaciones/<lang>/<cert>/<modulo>.mdx
// y los bancos de preguntas en src/data/certificaciones/<cert>/.

import type { ImageMetadata } from 'astro';
import badgeDEA from '../assets/certificaciones/databricks-data-engineer-associate.png';
import badgeGenAI from '../assets/certificaciones/databricks-generative-ai-engineer-associate.png';

export type Lang = 'es' | 'en';
type L = { es: string; en: string };

export interface CertSection {
	n: number;
	slug: string; // m1-platform…
	title: string; // nombre oficial (inglés, como en la guía)
	weight: number; // %
	questions: number; // ≈ preguntas de 45
	icon: string; // /images/certificaciones/icons/<x>.svg (íconos oficiales de databricks.com)
	short: L;
	objectives: string[]; // literal de la guía oficial
}

export interface Certification {
	slug: string;
	vendor: string;
	name: string;
	level: string;
	badge: ImageMetadata;
	badgeSource: string;
	tagline: L;
	pageUrl: string;
	guideUrl: string;
	guideVersion: string; // título del PDF
	examPublished: string; // ISO
	guideUpdated: string; // ISO
	reviewed: string; // ISO, última revisión de este contenido
	aiPrepUrl: string;
	registerUrl: string;
	systemCheckUrl: string;
	freeEditionUrl: string;
	facts: { label: L; value: L }[];
	courses: { name: string; kind: 'ilt' | 'self' }[];
	sections: CertSection[];
}

const icon = (s: string) => `/images/certificaciones/icons/${s}.svg`;

export const CERTIFICACIONES: Certification[] = [
	{
		slug: 'databricks-data-engineer-associate',
		vendor: 'Databricks',
		name: 'Databricks Certified Data Engineer Associate',
		level: 'Associate',
		badge: badgeDEA,
		badgeSource: 'https://www.databricks.com/sites/default/files/2025-10/associate-badge-de.png',
		tagline: {
			es: 'Valida que sabes ingerir, transformar, orquestar, desplegar, diagnosticar y gobernar datos en Databricks con PySpark, SQL, Lakeflow y Unity Catalog.',
			en: 'Validates that you can ingest, transform, orchestrate, deploy, troubleshoot and govern data on Databricks with PySpark, SQL, Lakeflow and Unity Catalog.',
		},
		pageUrl: 'https://www.databricks.com/learn/certification/data-engineer-associate',
		guideUrl:
			'https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf',
		guideVersion: 'Exam Guide — August 2026',
		examPublished: '2026-05-04',
		guideUpdated: '2026-08-06',
		reviewed: '2026-12-11',
		aiPrepUrl: 'https://www.databricks.com/sites/default/files/2026-06/ai-prep-guide-any-databricks-certification.pdf',
		registerUrl: 'https://webassessor.com/databricks',
		systemCheckUrl: 'https://www.kryterion.com/systemcheck/',
		freeEditionUrl: 'https://www.databricks.com/learn/free-edition',
		facts: [
			{ label: { es: 'Preguntas puntuadas', en: 'Scored questions' }, value: { es: '45 · opción múltiple', en: '45 · multiple choice' } },
			{ label: { es: 'Sin puntuar', en: 'Unscored' }, value: { es: 'hasta 10, no se distinguen', en: 'up to 10, not identified' } },
			{ label: { es: 'Tiempo', en: 'Time' }, value: { es: '90 min (≈ 2 min por pregunta)', en: '90 min (≈ 2 min per question)' } },
			{ label: { es: 'Costo', en: 'Fee' }, value: { es: 'USD 200 + impuestos', en: 'USD 200 + taxes' } },
			{ label: { es: 'Formato', en: 'Delivery' }, value: { es: 'Online supervisado o centro de examen', en: 'Online proctored or test center' } },
			{ label: { es: 'Idiomas', en: 'Languages' }, value: { es: 'EN · JA · PT-BR · KO', en: 'EN · JA · PT-BR · KO' } },
			{ label: { es: 'Código', en: 'Code' }, value: { es: 'SQL cuando se puede; si no, Python', en: 'SQL when possible, otherwise Python' } },
			{ label: { es: 'Nota mínima', en: 'Passing score' }, value: { es: 'No se publica (rumor: ~70%)', en: 'Not published (rumor: ~70%)' } },
			{ label: { es: 'Vigencia', en: 'Validity' }, value: { es: '2 años', en: '2 years' } },
			{ label: { es: 'Reintento', en: 'Retake' }, value: { es: 'tras 14 días, pago completo', en: 'after 14 days, full fee' } },
		],
		courses: [
			{ name: 'Data Engineering with Databricks', kind: 'ilt' },
			{ name: 'Data Ingestion with Lakeflow Connect', kind: 'self' },
			{ name: 'Deploy Workloads with Lakeflow Jobs', kind: 'self' },
			{ name: 'DevOps Essentials for Data Engineering', kind: 'self' },
			{ name: 'Build Data Pipelines with Apache Spark™ Declarative Pipelines', kind: 'self' },
			{ name: 'Getting started with Governance', kind: 'self' },
		],
		sections: [
			{
				n: 1,
				slug: 'm1-platform',
				title: 'Databricks Intelligence Platform',
				weight: 6,
				questions: 3,
				icon: icon('lakehouse'),
				short: {
					es: 'Lakehouse, Delta Lake, Unity Catalog y cómo elegir el compute correcto por costo y carga.',
					en: 'Lakehouse, Delta Lake, Unity Catalog and how to pick the right compute for cost and workload.',
				},
				objectives: [
					'Understand the core components of the Databricks Platform, such as its architecture, Delta Lake, and Unity Catalog.',
					"Understand Databricks Platform's compute services, including their characteristics, limitations, and cost models, and select the most suitable option for each workload use case.",
				],
			},
			{
				n: 2,
				slug: 'm2-ingestion',
				title: 'Data Ingestion and Loading',
				weight: 21,
				questions: 9,
				icon: icon('auto-loader'),
				short: {
					es: 'COPY INTO, Auto Loader, Lakeflow Connect, JDBC/REST y cuándo usar cada uno.',
					en: 'COPY INTO, Auto Loader, Lakeflow Connect, JDBC/REST and when to use each.',
				},
				objectives: [
					'Enable and detail data ingestion patterns, including batch, streaming, and incremental loading, and import data from sources such as local files, Lakeflow Connect standard connectors, and Lakeflow Connect managed connectors.',
					'Use the COPY INTO command to incrementally load files from cloud object storage (ADLS/S3/GCS) into Unity Catalog-governed tables.',
					'Use Auto Loader with schema enforcement and schema evolution in batch modes (for example, directory listing or file notification) to land data into Unity Catalog-governed tables.',
					'Configure Lakeflow Connect to reliably ingest data from diverse enterprise sources into Unity Catalog-governed tables.',
					'Use JDBC/ODBC or REST clients in notebooks to land data into cloud storage or directly into Unity Catalog-governed tables, usually orchestrated and scheduled with Lakeflow Jobs.',
					'Prioritize between Auto Loader, Lakeflow Connect (standard and managed connectors), partner connectors, and other ingestion methods based on technical requirements such as data volume, ingestion frequency, data types, and governance needs with Unity Catalog.',
					'Ingest semi-structured and unstructured data (for example, JSON and nested data) via Lakeflow Connect and other managed connectors into Unity Catalog-governed Delta tables.',
				],
			},
			{
				n: 3,
				slug: 'm3-transformation',
				title: 'Data Transformation and Modeling',
				weight: 22,
				questions: 10,
				icon: icon('apache-spark'),
				short: {
					es: 'Bronze → silver → gold con PySpark/SQL, joins, dedupe, tuning básico, MVs, streaming tables y calidad.',
					en: 'Bronze → silver → gold with PySpark/SQL, joins, dedupe, basic tuning, MVs, streaming tables and quality.',
				},
				objectives: [
					'Implement data cleaning by reading bronze tables with PySpark/SQL, cleaning nulls, standardizing data types, and writing to new silver tables.',
					'Combine DataFrames with operations such as Inner join, left join, broadcast join, multiple keys, cross join, union, and union all.',
					'Manipulate columns, rows, and table structures by adding, dropping, splitting, renaming column names, applying filters, and exploding arrays.',
					'Perform data deduplication operations and aggregate operations on DataFrames, such as count, approximate count distinct, and mean, summary.',
					'Understand the basic tuning parameters (spark.sql.shuffle.partitions, spark.default.parallelism, spark.executor/driver.memory, spark.sql.autoBroadcastJoinThreshold) and re-measure the performance.',
					'Understand the difference between, and how to build, Gold layer objects such as materialized views, views, streaming tables, and tables for BI and analytics teams in Unity Catalog.',
					'Apply data quality checks and validation rules to ensure reliable Silver and Gold datasets.',
				],
			},
			{
				n: 4,
				slug: 'm4-jobs',
				title: 'Working with Lakeflow Jobs',
				weight: 16,
				questions: 7,
				icon: icon('lakeflow-jobs'),
				short: {
					es: 'Tareas, DAG, Run if, retries, If/else, For each y triggers por tiempo o por datos.',
					en: 'Tasks, DAG, Run if, retries, If/else, For each and time-based vs data-driven triggers.',
				},
				objectives: [
					'Implement control flows (retries and conditional tasks such as branching and looping) using Lakeflow Jobs for pipeline orchestration',
					'Configure common tasks (notebook, SQL query, dashboard, and pipeline tasks) and their dependencies using Lakeflow Jobs and its DAG-based task graph',
					'Implement job schedules using Lakeflow Jobs with an understanding of trigger types (scheduled, file arrival, and table update)',
					'Choose between time-based and data-driven triggers based on data availability and pipeline dependencies.',
				],
			},
			{
				n: 5,
				slug: 'm5-cicd',
				title: 'Implementing CI/CD',
				weight: 10,
				questions: 5,
				icon: icon('asset-bundles'),
				short: {
					es: 'Git folders, Declarative Automation Bundles, variables por entorno y la CLI.',
					en: 'Git folders, Declarative Automation Bundles, per-environment variables and the CLI.',
				},
				objectives: [
					'Manage your code development workflow within the Databricks workspace UI, including creating and switching between branches in Databricks Git folders (formerly Databricks Repos), committing and pushing changes, and creating pull requests using Databricks Git integration.',
					'Understand environment-specific configuration using Declarative Automation Bundle (formerly Databricks Asset Bundles) variables and overrides while promoting the same codebase across dev, test, and prod targets.',
					'Deploy Declarative Automation Bundles (formerly Databricks Asset Bundles) to package, configure, and promote Lakeflow Jobs, Lakeflow Declarative Pipelines, and other workspace assets across dev, test, and prod environments.',
					'Understand the Databricks CLI to validate, deploy, and manage Declarative Automation Bundles (formerly Databricks Asset Bundles) and other workspace assets in automated CI/CD workflows.',
				],
			},
			{
				n: 6,
				slug: 'm6-troubleshooting',
				title: 'Troubleshooting, Monitoring, and Optimization',
				weight: 10,
				questions: 4,
				icon: icon('liquid-clustering'),
				short: {
					es: 'Run history, estados del DAG, Spark UI (skew, shuffle, spill), Liquid Clustering, predictive optimization y fallas comunes.',
					en: 'Run history, DAG statuses, Spark UI (skew, shuffle, spill), Liquid Clustering, predictive optimization and common failures.',
				},
				objectives: [
					'Identify trends in job performance using the Lakeflow Jobs run history view to compare current execution times against historical baselines.',
					'Use the Lakeflow Jobs UI to monitor pipeline health by interpreting job statuses, viewing DAG-based task graphs to spot upstream blockers, and tracking pipeline run times and failure rates.',
					'Identify common performance bottlenecks such as data skew, shuffling, and disk spilling by interpreting stage-level metrics in the Spark UI.',
					'Understand the features of Liquid Clustering and predictive optimization.',
					'Diagnose cluster startup failures, library conflicts, and out-of-memory issues.',
				],
			},
			{
				n: 7,
				slug: 'm7-governance',
				title: 'Governance and Security',
				weight: 15,
				questions: 7,
				icon: icon('unity-catalog'),
				short: {
					es: 'Tablas managed vs external, GRANT/REVOKE, row filters, column masks y ABAC en Unity Catalog.',
					en: 'Managed vs external tables, GRANT/REVOKE, row filters, column masks and ABAC in Unity Catalog.',
				},
				objectives: [
					'Differentiate between managed and external tables in Unity Catalog and perform basic operations (create, modify, delete, and convert between managed and external tables) on them.',
					'Configure access controls using the UI and SQL by applying GRANT, REVOKE, and DENY privileges to principals (users, groups, and service principals) at appropriate levels of the security hierarchy.',
					'Understand column-level masking and row-level security to restrict data visibility based on user groups.',
					'Understand Unity Catalog ABAC policies to centrally control row-level filtering and column masking for sensitive data.',
				],
			},
		],
	},
	{
		slug: 'databricks-generative-ai-engineer-associate',
		vendor: 'Databricks',
		name: 'Databricks Certified Generative AI Engineer Associate',
		level: 'Associate',
		badge: badgeGenAI,
		badgeSource: 'https://www.databricks.com/sites/default/files/2025-10/associate-badge-gen-ai.png',
		tagline: {
			es: 'Valida que sabes diseñar, construir, desplegar, gobernar y evaluar soluciones con LLMs en Databricks: RAG, agentes, AI Search, Model Serving, MLflow y Unity Catalog.',
			en: 'Validates that you can design, build, deploy, govern and evaluate LLM solutions on Databricks: RAG, agents, AI Search, Model Serving, MLflow and Unity Catalog.',
		},
		pageUrl: 'https://www.databricks.com/learn/certification/genai-engineer-associate',
		guideUrl:
			'https://www.databricks.com/sites/default/files/2026-10/databricks-certified-gen-ai-associate-exam-guide-august-2026.pdf',
		guideVersion: 'Exam Guide — March 18, 2026',
		examPublished: '2026-03-18',
		guideUpdated: '2026-03-18',
		reviewed: '2026-12-22',
		aiPrepUrl: 'https://www.databricks.com/sites/default/files/2026-06/ai-prep-guide-any-databricks-certification.pdf',
		registerUrl: 'https://webassessor.com/databricks',
		systemCheckUrl: 'https://www.kryterion.com/systemcheck/',
		freeEditionUrl: 'https://www.databricks.com/learn/free-edition',
		facts: [
			{ label: { es: 'Preguntas puntuadas', en: 'Scored questions' }, value: { es: '45 · opción y selección múltiple', en: '45 · multiple choice and selection' } },
			{ label: { es: 'Sin puntuar', en: 'Unscored' }, value: { es: 'hasta 10, no se distinguen', en: 'up to 10, not identified' } },
			{ label: { es: 'Tiempo', en: 'Time' }, value: { es: '90 min (≈ 2 min por pregunta)', en: '90 min (≈ 2 min per question)' } },
			{ label: { es: 'Costo', en: 'Fee' }, value: { es: 'USD 200 + impuestos', en: 'USD 200 + taxes' } },
			{ label: { es: 'Formato', en: 'Delivery' }, value: { es: 'Online supervisado o centro de examen', en: 'Online proctored or test center' } },
			{ label: { es: 'Idiomas', en: 'Languages' }, value: { es: 'EN · JA · PT-BR · KO', en: 'EN · JA · PT-BR · KO' } },
			{ label: { es: 'Código', en: 'Code' }, value: { es: 'Python para ML; SQL en datos', en: 'Python for ML; SQL for data' } },
			{ label: { es: 'Nota mínima', en: 'Passing score' }, value: { es: 'No se publica (rumor: ~70%)', en: 'Not published (rumor: ~70%)' } },
			{ label: { es: 'Vigencia', en: 'Validity' }, value: { es: '2 años', en: '2 years' } },
			{ label: { es: 'Reintento', en: 'Retake' }, value: { es: 'tras 14 días, pago completo', en: 'after 14 days, full fee' } },
		],
		courses: [
			{ name: 'Generative AI Engineering with Databricks', kind: 'ilt' },
			{ name: 'Building RAG Agents with Agent Bricks', kind: 'self' },
			{ name: 'Building Agentic Applications on Databricks', kind: 'self' },
			{ name: 'Agent Evaluation on Databricks', kind: 'self' },
			{ name: 'Deploying and Monitoring Agent Applications on Databricks', kind: 'self' },
		],
		sections: [
			{
				n: 1,
				slug: 'm1-design',
				title: 'Design Applications',
				weight: 14,
				questions: 6,
				icon: icon('agent-bricks'),
				short: {
					es: 'Prompts con formato, tareas de modelo, componentes de la cadena, herramientas y cuándo usar Agent Bricks.',
					en: 'Formatted prompts, model tasks, chain components, tools and when to use Agent Bricks.',
				},
				objectives: [
					'Design a prompt that elicits a specifically formatted response',
					'Select model tasks to accomplish a given business requirement',
					'Select chain components for a desired model input and output',
					'Translate business use case goals into a description of the desired inputs and outputs for the AI pipeline',
					'Define and order tools that gather knowledge or take actions for multi-stage reasoning',
					'Determine how and when to use Agent Bricks (Knowledge Assistant, Multiagent Supervisor, Information Extraction) to solve problems',
				],
			},
			{
				n: 2,
				slug: 'm2-data-prep',
				title: 'Data Preparation',
				weight: 14,
				questions: 6,
				icon: icon('ai-search'),
				short: {
					es: 'Chunking, limpieza de documentos, extracción de texto, escritura en Delta y calidad del retrieval.',
					en: 'Chunking, document cleanup, text extraction, writing to Delta and retrieval quality.',
				},
				objectives: [
					'Apply a chunking strategy for a given document structure and model constraints',
					'Filter extraneous content in source documents that degrades quality of a RAG application',
					'Choose the appropriate Python package to extract document content from provided source data and format',
					'Define operations and sequence to write given chunked text into Delta Lake tables in Unity Catalog',
					'Identify needed source documents that provide necessary knowledge and quality for a given RAG application',
					'Use tools and metrics to evaluate retrieval performance',
					'Design retrieval systems using advanced chunking strategies',
					'Explain the role of re-ranking in the information retrieval process',
				],
			},
			{
				n: 3,
				slug: 'm3-app-dev',
				title: 'Application Development',
				weight: 30,
				questions: 14,
				icon: icon('mlflow'),
				short: {
					es: 'La sección más grande: prompts, guardrails, elección de LLM y embeddings, MLflow, agentes y Genie.',
					en: 'The biggest section: prompts, guardrails, LLM and embedding choice, MLflow, agents and Genie.',
				},
				objectives: [
					'Select Langchain/similar tools for use in a Generative AI application',
					'Qualitatively assess responses to identify common issues such as quality and safety',
					'Select chunking strategy based on model & retrieval evaluation',
					"Augment a prompt with additional context from a user's input based on key fields, terms, and intents",
					"Create a prompt that adjusts an LLM's response from a baseline to a desired output",
					'Implement LLM guardrails to prevent negative outcomes',
					'Select the best LLM based on the attributes of the application to be developed',
					'Select an embedding model context length based on source documents, expected queries, and optimization strategy',
					'Select a model from a model hub or marketplace for a task based on model metadata/model cards',
					'Select the best model for a given task based on common metrics generated in experiments',
					'Utilize MLflow and Agent Framework for developing agentic systems',
					'Compare the evaluation and monitoring phases of the Gen AI application life cycle',
					'Enable multi-agent systems to leverage Genie Spaces or conversational API to retrieve data',
				],
			},
			{
				n: 4,
				slug: 'm4-deploy',
				title: 'Assembling and Deploying Applications',
				weight: 22,
				questions: 10,
				icon: icon('model-serving'),
				short: {
					es: 'pyfunc, registro en Unity Catalog, AI Search, Model Serving, ai_query, MCP, CI/CD y la interfaz para usuarios.',
					en: 'pyfunc, Unity Catalog registration, AI Search, Model Serving, ai_query, MCP, CI/CD and user interfaces.',
				},
				objectives: [
					'Code a chain using a pyfunc model with pre- and post-processing',
					'Control access to resources from model serving endpoints',
					'Code a simple chain according to requirements',
					'Choose the basic elements needed to create a RAG application: model flavor, embedding model, retriever, dependencies, input examples, model signature',
					'Register the model to Unity Catalog using MLflow',
					'Create and query a Vector Search index',
					'Identify how to serve an LLM application that leverages Foundation Model APIs',
					'Explain the key concepts and components of Mosaic AI Vector Search',
					'Identify batch inference workloads and apply ai_query() appropriately',
					'Configure vector search for a particular solution based on number of embeddings, update frequency, latency, and cost requirements',
					'Configure a persistent datastore to store and retrieve intermediate memory or structured information',
					'Apply CI/CD best practices such as updating a Vector Search index, promoting prompts across environments, and testing individual components of an agent',
					'Integrate managed, external, and custom MCP servers based on a given application requirements',
					'Apply prompt version control and manage prompt lifecycle',
					'Develop an appropriate interactive user facing interface for an agent usage scenario (Apps, Slack, Teams, etc.)',
				],
			},
			{
				n: 5,
				slug: 'm5-governance',
				title: 'Governance',
				weight: 8,
				questions: 4,
				icon: icon('unity-catalog'),
				short: {
					es: 'Enmascarado, guardrails contra entradas maliciosas, licencias de datos y contenido problemático.',
					en: 'Masking, guardrails against malicious input, data licensing and problematic content.',
				},
				objectives: [
					'Use masking techniques as guard rails to meet a performance objective',
					'Select guardrail techniques to protect against malicious user inputs to a Gen AI application',
					'Use legal/licensing requirements for data sources to avoid legal risk',
					'Recommend an alternative for problematic text mitigation in a data source feeding a GenAI application',
				],
			},
			{
				n: 6,
				slug: 'm6-evaluation',
				title: 'Evaluation and Monitoring',
				weight: 12,
				questions: 5,
				icon: icon('unity-ai-gateway'),
				short: {
					es: 'Métricas, jueces, MLflow tracing y scorers, inference tables, costos, AI Gateway y feedback de expertos.',
					en: 'Metrics, judges, MLflow tracing and scorers, inference tables, costs, AI Gateway and SME feedback.',
				},
				objectives: [
					'Select an LLM choice (size and architecture) based on a set of quantitative evaluation metrics',
					'Select key metrics to monitor for a specific LLM deployment scenario',
					'Evaluate agent performance using MLflow scoring and tracing',
					'Use inference logging to assess deployed RAG application performance',
					'Use Databricks features to control LLM costs',
					'Use inference tables and Agent Monitoring to track a live LLM endpoint',
					'Identify evaluation judges that require ground truth',
					'Use AI Gateway (Inference Tables, Usage Tables, and rate limiting) to track an LLM or agent deployed via Agent Framework',
					'Use Databricks custom Scorers for evaluating agents and LLMs',
					'Incorporate SME feedback to improve agent performance',
				],
			},
		],
	},
];

export const getCert = (slug: string) => CERTIFICACIONES.find((c) => c.slug === slug);
