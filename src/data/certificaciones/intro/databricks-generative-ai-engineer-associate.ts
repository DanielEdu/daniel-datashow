// Contenido propio de la intro del Generative AI Engineer Associate.
import type { CertIntro } from './types';

const sources = [
	['Databricks Community: relato de un candidato (may 2026)', 'https://community.databricks.com/t5/community-articles/how-i-passed-the-databricks-genai-engineer-associate-a-no-fluff/td-p/157910'],
	['Inkwell Learn (nov 2026)', 'https://learn.inkwelltools.com/exam-guides/databricks-genai'],
	['Whizlabs (ago 2026)', 'https://www.whizlabs.com/blog/databricks-generative-ai-engineer-associate-exam-guide/'],
];

const names = [
	['Databricks Vector Search', 'Mosaic AI Vector Search', 'Databricks AI Search'],
	['Mosaic AI Agent Framework', 'Agent Framework', 'Agent Bricks'],
	['Genie Spaces', 'Genie Spaces', 'Genie Agents'],
	['Multi-Agent Supervisor', 'Agent Bricks: Multiagent Supervisor', 'Supervisor Agent (legacy)'],
	['—', 'Agent Bricks: Knowledge Assistant', 'Knowledge Assistant (legacy)'],
	['Mosaic AI Gateway', 'AI Gateway', 'Unity Gateway (Unity AI Gateway)'],
	['Mosaic AI Model Serving', 'Model Serving', 'Model Serving'],
	['Lakehouse Monitoring', '—', 'Data quality monitoring / data profiling'],
	['Databricks Asset Bundles', '—', 'Declarative Automation Bundles'],
];

const copy = {
	es: {
		eyebrow: 'Databricks · Associate · examen publicado el 18 de marzo de 2026',
		meta: (g: string, r: string) => `Basado en la ${g} · contenido revisado el ${r}`,
		weightsLead:
			'Desarrollo de aplicaciones y despliegue suman el 52% del examen (≈ 24 preguntas). Empieza por ahí si tienes poco tiempo. Cada módulo termina con un test del tamaño que trae el examen para esa sección.',
		changedTitle: 'Qué trae la guía vigente',
		changed: [
			'**6 secciones**, con **Application Development (30%)** y **Assembling and Deploying (22%)** como las más pesadas.',
			'Además de RAG, los objetivos piden **agentes**: Agent Bricks, sistemas multiagente con Genie, **servidores MCP** (gestionados, externos y propios) y memoria persistente.',
			'También ciclo de vida: **versionado y promoción de prompts**, CI/CD, inference tables, jueces y scorers de MLflow, y feedback de expertos.',
			'Hay preguntas de **selección múltiple** ("Which TWO…"): dos de las diez preguntas de muestra oficiales lo son.',
		],
		day: [
			'Haz el **system check de Kryterion** antes del día del examen: los firewalls corporativos suelen bloquear el software de supervisión.',
			'Son 45 preguntas puntuadas más hasta 10 sin puntuar, que no se distinguen. Calcula **unos 2 minutos por pregunta**: marca las dudosas y vuelve al final.',
			'Fíjate en **cuántas respuestas** pide cada pregunta antes de avanzar.',
			'**Lee primero la última línea** para saber qué restricción manda: costo, latencia, calidad o menor mantenimiento.',
			'**Revisa la guía dos semanas antes**: Databricks la actualiza cuando cambia el examen.',
		],
		namesLead:
			'La guía todavía usa nombres que la documentación ya cambió. Te pueden preguntar con uno y tú haber estudiado con el otro.',
		namesCols: ['Si lo conoces como…', 'En la guía del examen', 'Nombre actual en docs'],
		signalsLead:
			'Solo encontramos un relato de primera mano sobre la versión actual. La priorización cruza el peso oficial, las 10 preguntas de muestra de la guía y señales de sitios de preparación, que se toman como hipótesis.',
		planLead: 'Para quien ya trabaja con Databricks: un bloque por día, de mayor a menor peso.',
		plan: [
			['Día 1', 'M3 Desarrollo de aplicaciones (30%)'],
			['Día 2', 'M4 Ensamblaje y despliegue (22%)'],
			['Día 3', 'M1 Diseño (14%) + M2 Preparación de datos (14%)'],
			['Día 4', 'M6 Evaluación y monitoreo (12%) + M5 Gobernanza (8%)'],
			['Día 5', 'Hands-on: un RAG pequeño de punta a punta, registrado en Unity Catalog y evaluado con MLflow'],
			['Día 6', 'Rehaz las rondas en las que sacaste menos de 80% y lee la doc de lo que fallaste'],
			['Día 7', 'Simulacro en modo Examen, system check de Kryterion y descanso'],
		],
		guideLabel: 'Guía del examen (PDF, marzo 2026)',
	},
	en: {
		eyebrow: 'Databricks · Associate · exam published March 18, 2026',
		meta: (g: string, r: string) => `Based on the ${g} · content reviewed ${r}`,
		weightsLead:
			'Application development and deployment are 52% of the exam (≈ 24 questions). Start there if you are short on time. Each module ends with a test sized like that section on the real exam.',
		changedTitle: 'What the current guide covers',
		changed: [
			'**6 sections**, with **Application Development (30%)** and **Assembling and Deploying (22%)** as the heaviest.',
			'Beyond RAG, the objectives ask about **agents**: Agent Bricks, multi-agent systems with Genie, **MCP servers** (managed, external and custom) and persistent memory.',
			'Also lifecycle: **prompt versioning and promotion**, CI/CD, inference tables, MLflow judges and scorers, and SME feedback.',
			'There are **multiple-selection** questions ("Which TWO…"): two of the ten official sample questions are.',
		],
		day: [
			'Run the **Kryterion system check** before exam day: corporate firewalls often block the proctoring software.',
			'45 scored questions plus up to 10 unscored ones you cannot tell apart. Budget **about 2 minutes per question**, flag the doubtful ones and come back.',
			'Check **how many answers** each question asks for before moving on.',
			'**Read the last line first** to see which constraint rules: cost, latency, quality or least maintenance.',
			'**Check the guide two weeks before**: Databricks updates it when the exam changes.',
		],
		namesLead: 'The guide still uses names that the docs have already changed. You may be asked with one after studying with the other.',
		namesCols: ['If you know it as…', 'Exam guide name', 'Current docs name'],
		signalsLead:
			'We found only one first-hand account of the current version. This ranking combines the official weights, the 10 sample questions in the guide and prep-site signals, treated as hypotheses.',
		planLead: 'For people already working with Databricks: one block per day, heaviest first.',
		plan: [
			['Day 1', 'M3 Application Development (30%)'],
			['Day 2', 'M4 Assembling and Deploying (22%)'],
			['Day 3', 'M1 Design (14%) + M2 Data Preparation (14%)'],
			['Day 4', 'M6 Evaluation and Monitoring (12%) + M5 Governance (8%)'],
			['Day 5', 'Hands-on: a small end-to-end RAG, registered in Unity Catalog and evaluated with MLflow'],
			['Day 6', 'Redo any round under 80% and read the docs for what you missed'],
			['Day 7', 'Mock in Exam mode, Kryterion system check and rest'],
		],
		guideLabel: 'Exam guide (PDF, March 2026)',
	},
};

const signals = {
	es: {
		more: [
			['Evaluación y monitoreo', 'el relato de primera mano la llama la sección más difícil'],
			['Elegir configuración de AI Search: tipo de endpoint, híbrida y re-ranking según latencia', 'muestra 6 + objetivo explícito'],
			['Chunking según estructura, modelo y contexto del embedding', 'muestras 1 y 4'],
			['Prompts versionados y promoción con aliases', 'muestra 7'],
			['MCP gestionado, externo o propio', 'muestra 9 + objetivo explícito'],
			['ai_query() para batch vs Model Serving en tiempo real', 'objetivo explícito + 1 sitio'],
			['Qué jueces necesitan ground truth', 'objetivo explícito + 1 sitio'],
			['Leer código Python de MLflow (evaluate, registro)', 'relato de primera mano'],
		],
		less: [
			['Entrenar modelos desde cero y teoría de transformers', 'no está en los objetivos'],
			['Fine-tuning a fondo', 'no es un objetivo; aparece como opción en muestras 2 y 6'],
			['Ingeniería de datos general (Jobs, pipelines)', 'solo lo que toca el pipeline de un RAG'],
		],
	},
	en: {
		more: [
			['Evaluation and monitoring', 'the first-hand account calls it the hardest section'],
			['Choosing an AI Search setup: endpoint type, hybrid and re-ranking vs latency', 'sample 6 + explicit objective'],
			['Chunking by structure, model and embedding context', 'samples 1 and 4'],
			['Versioned prompts promoted with aliases', 'sample 7'],
			['Managed, external or custom MCP', 'sample 9 + explicit objective'],
			['ai_query() for batch vs Model Serving for real time', 'explicit objective + 1 site'],
			['Which judges need ground truth', 'explicit objective + 1 site'],
			['Reading MLflow Python code (evaluate, registration)', 'first-hand account'],
		],
		less: [
			['Training models from scratch and transformer theory', 'not in the objectives'],
			['Deep fine-tuning', 'not an objective; shows up as an option in samples 2 and 6'],
			['General data engineering (Jobs, pipelines)', 'only what touches a RAG data pipeline'],
		],
	},
};

export const intro = (lang: 'es' | 'en'): CertIntro => ({
	...copy[lang],
	names,
	signals: signals[lang],
	sources,
});
