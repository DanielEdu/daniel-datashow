// Contenido propio de la intro del Data Engineer Associate.
import type { CertIntro } from './types';

const names = (lang: 'es' | 'en') => [
	['Databricks Workflows', 'Lakeflow Jobs', 'Lakeflow Jobs'],
	['Delta Live Tables (DLT)', 'Lakeflow (Spark) Declarative Pipelines', 'Lakeflow pipelines'],
	['Databricks Asset Bundles (DABs)', 'Declarative Automation Bundles', 'Declarative Automation Bundles'],
	['Databricks Repos', 'Git folders', 'Git folders'],
	['import dlt', '—', 'from pyspark import pipelines as dp'],
	['Shared / Single user (access mode)', '—', 'Standard / Dedicated'],
	['Community Edition', '—', 'Free Edition'],
	['Data Explorer', '—', 'Catalog Explorer'],
	['Databricks Assistant', '—', 'Genie Code'],
	['Delta Sharing', lang === 'es' ? '(no entra)' : '(not in scope)', 'OpenSharing'],
];

const sources = [
	['Better People (sep/dic 2026)', 'https://www.betterpeople.com.au/insights/databricks-data-engineer-associate-what-changed-in-the-2026-exam'],
	['NicheeLab (nov 2026)', 'https://nicheelab.com/en/articles/databricks/data-engineer-associate/'],
	['open-exam-prep', 'https://open-exam-prep.com/blog/databricks-data-engineer-associate-exam-guide-2026'],
	['note.com/dsystem', 'https://note.com/dsystem/n/n35f575ef4881?hl=en'],
	['dev.to', 'https://dev.to/sajeevsebastian/databricks-data-engineer-associate-exam-2026-format-domains-and-study-plan-20ii'],
];

const copy = {
	es: {
		eyebrow: 'Databricks · Associate · examen vigente desde el 4 de mayo de 2026',
		meta: (g: string, r: string) => `Basado en la ${g} (actualizada el 6 de agosto de 2026) · contenido revisado el ${r}`,
		weightsLead:
			'Ingesta y transformación son el 43% del examen (≈ 19 preguntas). Empieza por ahí si tienes poco tiempo. Cada módulo termina con un test del tamaño que trae el examen para esa sección.',
		changedTitle: 'Qué cambió en 2026',
		changed: [
			'Pasó de **5 dominios a 7 secciones**. Ahora hay secciones dedicadas a **Lakeflow Jobs (16%)**, **CI/CD (10%)** y **Troubleshooting (10%)**.',
			'Entran temas nuevos: métricas de stage en el **Spark UI** (skew, shuffle, spill), **Liquid Clustering**, **predictive optimization**, **ABAC**, **Lakeflow Connect** y la conversión de tablas external a managed (`SET MANAGED`).',
			'Ya no están en los objetivos: **Delta Sharing**, **Lakehouse Federation**, magic commands ni widgets. No les dediques horas.',
			'El código del examen está **en SQL cuando se puede y si no en Python**. Una opción escrita en Scala casi siempre es distractor.',
		],
		namesLead:
			'La guía usa nombres de 2026. Algunas preguntas o materiales viejos todavía usan los anteriores, y los chatbots casi siempre responden con los viejos. Esta tabla es el "Paso 3" de la AI Prep Guide oficial, ya resuelto.',
		namesCols: ['Si lo conoces como…', 'En la guía del examen', 'Nombre actual en docs'],
		signalsLead:
			'Casi no hay reseñas de candidatos posteriores al cambio de mayo de 2026. Por eso esta priorización cruza tres cosas: el peso oficial, las 10 preguntas de muestra de la guía y las señales que repiten varios sitios de preparación. Estas últimas se toman como hipótesis, no como datos.',
		planLead: 'Para quien ya trabaja con Databricks: un bloque por día, de mayor a menor peso.',
		plan: [
			['Día 1', 'M2 Ingesta (21%) + M1 Plataforma (6%)'],
			['Día 2', 'M3 Transformación (22%)'],
			['Día 3', 'M4 Lakeflow Jobs (16%)'],
			['Día 4', 'M7 Gobernanza (15%)'],
			['Día 5', 'M5 CI/CD (10%) + M6 Troubleshooting (10%)'],
			['Día 6', 'Rehaz las rondas en las que sacaste menos de 80%, lee la doc de lo que fallaste y termina los hands-on pendientes'],
			['Día 7', 'Simulacro de 45 preguntas, system check de Kryterion y descanso'],
		],
		day: [
			'Haz el **system check de Kryterion** antes del día del examen: los firewalls corporativos suelen bloquear el software de supervisión.',
			'Son 45 preguntas puntuadas más hasta 10 sin puntuar, que no se distinguen. Calcula **unos 2 minutos por pregunta**: marca las dudosas y vuelve al final.',
			'**Lee primero la última línea** para saber qué te piden: "most cost-effective", "least operational overhead" o "meets these requirements".',
			'Descarta las dos opciones que usan una feature real en el lugar equivocado y decide entre las otras dos con la restricción del escenario.',
			'**Revisa la guía dos semanas antes**: Databricks la actualiza cuando cambia el examen.',
		],
	},
	en: {
		eyebrow: 'Databricks · Associate · current exam since May 4, 2026',
		meta: (g: string, r: string) => `Based on the ${g} (updated Aug 6, 2026) · content reviewed ${r}`,
		weightsLead:
			'Ingestion and transformation are 43% of the exam (≈ 19 questions). Start there if you are short on time. Each module ends with a test sized like that section on the real exam.',
		changedTitle: 'What changed in 2026',
		changed: [
			'**5 domains became 7 sections**, with dedicated sections for **Lakeflow Jobs (16%)**, **CI/CD (10%)** and **Troubleshooting (10%)**.',
			'New topics: **Spark UI** stage metrics (skew, shuffle, spill), **Liquid Clustering**, **predictive optimization**, **ABAC**, **Lakeflow Connect** and converting external tables to managed (`SET MANAGED`).',
			'No longer in the objectives: **Delta Sharing**, **Lakehouse Federation**, magic commands and widgets. Do not spend hours there.',
			'Exam code is **SQL when possible, otherwise Python**. An option written in Scala is almost always a distractor.',
		],
		namesLead:
			'The guide uses 2026 names. Some questions or older materials still use the previous ones, and chatbots almost always answer with the old ones. This table is "Step 3" of the official AI Prep Guide, already done for you.',
		namesCols: ['If you know it as…', 'Exam guide name', 'Current docs name'],
		signalsLead:
			'There are almost no candidate reviews after the May 2026 change. This ranking combines the official weights, the 10 official sample questions and signals repeated by several prep sites. Treat those signals as hypotheses, not data.',
		planLead: 'For people already working with Databricks: one block per day, heaviest first.',
		plan: [
			['Day 1', 'M2 Ingestion (21%) + M1 Platform (6%)'],
			['Day 2', 'M3 Transformation (22%)'],
			['Day 3', 'M4 Lakeflow Jobs (16%)'],
			['Day 4', 'M7 Governance (15%)'],
			['Day 5', 'M5 CI/CD (10%) + M6 Troubleshooting (10%)'],
			['Day 6', 'Redo any round under 80%, read the docs for what you missed, finish pending hands-on tasks'],
			['Day 7', '45-question mock exam, Kryterion system check and rest'],
		],
		day: [
			'Run the **Kryterion system check** before exam day: corporate firewalls often block the proctoring software.',
			'45 scored questions plus up to 10 unscored ones you cannot tell apart. Budget **about 2 minutes per question**, flag the doubtful ones and come back.',
			'**Read the last line first** to see what is asked: "most cost-effective", "least operational overhead" or "meets these requirements".',
			'Rule out the two options that use a real feature in the wrong place, then decide between the other two using the scenario’s constraint.',
			'**Check the guide two weeks before**: Databricks updates it when the exam changes.',
		],
	},
};

const signals = {
	es: {
		more: [
			['Spark UI: skew, shuffle y spill', 'muestra oficial 1 + 2 sitios lo llaman "lo más nuevo"'],
			['Triggers de Lakeflow Jobs (file arrival / table update / scheduled)', 'muestra 10 + objetivo explícito'],
			['Auto Loader vs COPY INTO vs Lakeflow Connect', 'objetivo de priorización explícito + 2 sitios'],
			['Privilegios de UC: USE CATALOG + USE SCHEMA + SELECT', '2 sitios dicen que sale "casi siempre"'],
			['ABAC, row filters y column masks', 'objetivo nuevo + muestra 7'],
			['Elegir compute (serverless, SQL warehouse, job compute)', 'muestra 4 + 1 sitio'],
			['Bundles: variables, targets y BUNDLE_VAR_', 'muestras 5 y 6'],
		],
		less: [
			['Delta Sharing, Lakehouse Federation', 'fuera de los objetivos'],
			['Magic commands, widgets, %run', 'fuera de los objetivos'],
			['Teoría profunda de AQE', '1 sitio dice que bajó; lo que sí entra es que AQE no corrige el skew de un groupBy'],
			['MERGE, OPTIMIZE, VACUUM', 'las fuentes se contradicen; repásalos sin estudiarlos a fondo'],
		],
	},
	en: {
		more: [
			['Spark UI: skew, shuffle and spill', 'official sample 1 + 2 sites call it "the biggest change"'],
			['Lakeflow Jobs triggers (file arrival / table update / scheduled)', 'sample 10 + explicit objective'],
			['Auto Loader vs COPY INTO vs Lakeflow Connect', 'explicit prioritization objective + 2 sites'],
			['UC privileges: USE CATALOG + USE SCHEMA + SELECT', '2 sites say it shows up "almost every exam"'],
			['ABAC, row filters and column masks', 'new objective + sample 7'],
			['Choosing compute (serverless, SQL warehouse, job compute)', 'sample 4 + 1 site'],
			['Bundles: variables, targets and BUNDLE_VAR_', 'samples 5 and 6'],
		],
		less: [
			['Delta Sharing, Lakehouse Federation', 'out of the objectives'],
			['Magic commands, widgets, %run', 'out of the objectives'],
			['Deep AQE theory', '1 site says it was reduced; what does count: AQE does not fix groupBy skew'],
			['MERGE, OPTIMIZE, VACUUM', 'sources disagree; review them without going deep'],
		],
	},
};

export const intro = (lang: 'es' | 'en'): CertIntro => ({
	...copy[lang],
	guideLabel: lang === 'es' ? 'Guía del examen (PDF, agosto 2026)' : 'Exam guide (PDF, August 2026)',
	names: names(lang),
	signals: signals[lang],
	sources,
});
