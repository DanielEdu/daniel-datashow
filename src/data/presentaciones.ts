// Catálogo de presentaciones interactivas.
// Cada deck vive como sitio estático en public/slides/<slug>/ (index.html + assets)
// y se sirve tal cual en /slides/<slug>/. Para agregar uno: copiar la carpeta y sumar una entrada aquí.

export type Categoria = 'databricks' | 'data-engineering' | 'ia' | 'comunidad';

export interface Presentacion {
	slug: string;
	titulo: string;
	descripcion: { es: string; en: string };
	categoria: Categoria;
	fecha: string; // ISO
	tags: string[];
	slides: number;
	destacada?: boolean;
}

export const CATEGORIAS: Record<Categoria, { es: string; en: string }> = {
	databricks: { es: 'Databricks', en: 'Databricks' },
	'data-engineering': { es: 'Data Engineering', en: 'Data Engineering' },
	ia: { es: 'IA y agentes', en: 'AI & agents' },
	comunidad: { es: 'Comunidad y carrera', en: 'Community & career' },
};

export const PRESENTACIONES: Presentacion[] = [
	{
		slug: 'databricks-ai-platform',
		titulo: 'Data + AI Platform: la IA en Databricks',
		descripcion: {
			es: 'La IA en Databricks explicada sin tecnicismos y con ejemplos: por qué tantos proyectos de IA no dan resultados, qué se puede hacer, la familia Genie, la pila de servicios que lo hace posible (Lakeflow, Lakehouse, Lakebase, Unity Catalog, Unity Ontology, Unity AI Gateway, Agent Bricks), qué modelos se pueden usar, si tus datos están seguros, cuánto cuesta, cómo ponerle presupuesto, qué se necesita, los obstáculos más comunes y cómo empezar.',
			en: 'AI in Databricks explained in plain language with examples: why so many AI projects fail to deliver, what you can do, the Genie family, the service stack behind it (Lakeflow, Lakehouse, Lakebase, Unity Catalog, Unity Ontology, Unity AI Gateway, Agent Bricks), which models you can use, whether your data is safe, what it costs, how to set budgets, what you need, the most common obstacles and how to start.',
		},
		categoria: 'databricks',
		fecha: '2026-12-15',
		tags: ['IA', 'Genie', 'Unity Catalog', 'Costos'],
		slides: 25,
	},
	{
		slug: 'databricks-data-engineer-associate',
		titulo: 'Data Engineer Associate: guía de repaso',
		descripcion: {
			es: 'Repaso visual del Databricks Certified Data Engineer Associate (guía de agosto 2026): la ficha del examen, qué cambió en 2026, el peso de cada sección, lo que más se pregunta en ingesta, transformación, Lakeflow Jobs, CI/CD, troubleshooting y gobernanza, las trampas que se repiten y un plan de 7 días.',
			en: 'A visual review of the Databricks Certified Data Engineer Associate (August 2026 guide): the exam at a glance, what changed in 2026, section weights, what gets asked most in ingestion, transformation, Lakeflow Jobs, CI/CD, troubleshooting and governance, recurring traps and a 7-day plan.',
		},
		categoria: 'databricks',
		fecha: '2026-12-11',
		tags: ['Certificación', 'Data Engineer', 'Lakeflow', 'Unity Catalog'],
		slides: 16,
	},
	{
		slug: 'databricks-para-negocio',
		titulo: 'Databricks para negocio',
		descripcion: {
			es: 'Databricks explicado sin código para perfiles de negocio y producto: cómo evoluciona la plataforma de datos de una empresa (on-premise, nube, CAPEX/OPEX), lakehouse con analogías, qué cambia con Power BI, Genie, dashboards AI/BI, Unity Catalog, Apps, agentes, cómo cobra y si tu empresa lo necesita.',
			en: 'Databricks explained without code for business and product roles: how a company\'s data platform evolves (on-premise, cloud, CAPEX/OPEX), the lakehouse through analogies, what changes with Power BI, Genie, AI/BI dashboards, Unity Catalog, Apps, agents, pricing and whether your company needs it.',
		},
		categoria: 'databricks',
		fecha: '2026-11-20',
		tags: ['Negocio', 'Genie', 'Power BI', 'Unity Catalog'],
		slides: 28,
	},
	{
		slug: 'de-sharepoint-a-un-agente',
		titulo: 'De SharePoint a un agente de IA',
		descripcion: {
			es: 'RAG de punta a punta en Databricks: de la normativa en SharePoint a un agente que responde con fuente y respeta la vigencia. Dos caminos: Agent Bricks y Genie Agents.',
			en: 'End-to-end RAG on Databricks: from regulations in SharePoint to an agent that answers with sources and respects what is in force. Two paths: Agent Bricks and Genie Agents.',
		},
		categoria: 'databricks',
		fecha: '2026-11-17',
		tags: ['RAG', 'Agent Bricks', 'AI Search', 'Genie Agents'],
		slides: 18,
		destacada: true,
	},
	{
		slug: 'del-papel-a-la-ia-iquitos',
		titulo: 'Del papel a la IA · Iquitos Data Fest',
		descripcion: {
			es: 'Edición Iquitos Data Fest 2026: la evolución de los datos navegando el Amazonas, de las tablillas a los agentes de IA.',
			en: 'Iquitos Data Fest 2026 edition: the evolution of data sailing the Amazon, from clay tablets to AI agents.',
		},
		categoria: 'data-engineering',
		fecha: '2026-10-25',
		tags: ['Iquitos Data Fest', 'Historia', 'Plataformas', 'IA'],
		slides: 24,
	},
	{
		slug: 'del-papel-a-la-ia',
		titulo: 'Del papel a la IA',
		descripcion: {
			es: 'La evolución de los datos: de las tablillas y el quipu a los agentes de IA, las plataformas de 2026, los roles y cómo empezar.',
			en: 'The evolution of data: from clay tablets to AI agents, the 2026 platforms, data roles and how to get started.',
		},
		categoria: 'data-engineering',
		fecha: '2026-10-25',
		tags: ['Historia', 'Plataformas', 'Roles', 'IA'],
		slides: 25,
		destacada: true,
	},
	{
		slug: 'databricks-para-todos',
		titulo: 'Databricks para todos',
		descripcion: {
			es: 'La plataforma que revolucionó los datos y ahora la IA: historia, stack 2026 interactivo, roles, industrias y cómo cobra.',
			en: 'The platform that revolutionized data and now AI: history, interactive 2026 stack, roles, industries and pricing.',
		},
		categoria: 'databricks',
		fecha: '2026-10-24',
		tags: ['Lakehouse', 'Unity Catalog', 'Agent Bricks', 'Genie'],
		slides: 27,
		destacada: true,
	},
];

export const ordenadas = () => [...PRESENTACIONES].sort((a, b) => b.fecha.localeCompare(a.fecha));
