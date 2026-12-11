// Catálogo de certificaciones de la sección /certificaciones.
// Cada certificación lista sus secciones de examen (peso, preguntas, objetivos literales de la guía oficial).
// El contenido de teoría vive en src/content/certificaciones/<lang>/<cert>/<modulo>.mdx
// y los bancos de preguntas en src/data/certificaciones/<cert>/.

import type { ImageMetadata } from 'astro';
import badgeDEA from '../assets/certificaciones/databricks-data-engineer-associate.png';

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
];

export const getCert = (slug: string) => CERTIFICACIONES.find((c) => c.slug === slug);
