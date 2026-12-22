import type { Lang } from '../../data/certificaciones';

const T = {
	es: {
		section: 'Certificaciones',
		hubTitle: 'Preparación para certificaciones',
		hubLead:
			'Repaso final orientado al examen: la teoría justa, ejemplos que puedes correr y tests con el mismo estilo y dificultad que el examen real. Las preguntas van en inglés, como en el examen.',
		hubDesc: 'Guías de preparación para certificaciones de datos e IA: teoría, ejemplos y tests estilo examen.',
		modulesReady: (a: number, b: number) => `${a} de ${b} módulos listos`,
		open: 'Abrir guía',
		more: 'Más certificaciones pronto.',
		theme: 'Cambiar tema',
		light: 'Claro',
		dark: 'Oscuro',
		module: 'Módulo',
		modules: 'Módulos',
		weight: 'del examen',
		approxQ: (n: number) => `≈ ${n} preguntas`,
		minutes: (n: number) => `${n} min`,
		soon: 'Próximamente',
		start: 'Empezar',
		continue: 'Continuar',
		best: 'Mejor',
		objectives: 'Lo que evalúa el examen',
		objectivesNote: 'Objetivos literales de la guía oficial',
		testTitle: 'Test del módulo',
		testLead: (n: number) =>
			`Dos rondas de ${n} ${n === 1 ? 'pregunta' : 'preguntas'}: las que el examen suele traer para esta sección. Mismo formato que el real: un escenario y sus opciones. En modo Estudio ves la explicación al responder; en modo Examen corriges al final.`,
		round: 'Ronda',
		mock: 'Simulacro de examen',
		mockLead: 'Todas las preguntas de esta certificación en un solo lugar: en modo Práctica o en modo Examen con tiempo.',
		mockCta: 'Ir al simulacro',
		prev: 'Anterior',
		next: 'Siguiente',
		backToIntro: 'Volver a la guía',
		updated: 'Revisado',
		guide: 'Guía oficial',
		langNotice: 'La teoría de este módulo todavía está en español; las preguntas ya están en inglés.',
		handsOn: 'Hands-on mínimo',
		handsOnNote: 'Tareas de menos de 30 min en Databricks Free Edition. Márcalas cuando las hagas.',
	},
	en: {
		section: 'Certifications',
		hubTitle: 'Certification prep',
		hubLead:
			'Exam-oriented final review: just enough theory, examples you can run and practice tests with the same style and difficulty as the real exam.',
		hubDesc: 'Data and AI certification prep guides: theory, examples and exam-style practice tests.',
		modulesReady: (a: number, b: number) => `${a} of ${b} modules ready`,
		open: 'Open guide',
		more: 'More certifications coming soon.',
		theme: 'Toggle theme',
		light: 'Light',
		dark: 'Dark',
		module: 'Module',
		modules: 'Modules',
		weight: 'of the exam',
		approxQ: (n: number) => `≈ ${n} questions`,
		minutes: (n: number) => `${n} min`,
		soon: 'Coming soon',
		start: 'Start',
		continue: 'Continue',
		best: 'Best',
		objectives: 'What the exam asks',
		objectivesNote: 'Objectives verbatim from the official guide',
		testTitle: 'Module test',
		testLead: (n: number) =>
			`Two rounds of ${n} ${n === 1 ? 'question' : 'questions'}: what the exam typically asks for this section. Same format as the real one: a scenario and its options. Study mode explains each answer as you go; Exam mode grades at the end.`,
		round: 'Round',
		mock: 'Mock exam',
		mockLead: 'Every question for this certification in one place: Practice mode or a timed Exam mode.',
		mockCta: 'Go to the mock exam',
		prev: 'Previous',
		next: 'Next',
		backToIntro: 'Back to the guide',
		updated: 'Reviewed',
		guide: 'Official guide',
		langNotice: 'The theory for this module is still in Spanish; the questions are already in English.',
		handsOn: 'Hands-on minimum',
		handsOnNote: 'Tasks under 30 min in Databricks Free Edition. Tick them off as you go.',
	},
} as const;

export const t = (lang: Lang) => T[lang];

export const fmtDate = (iso: string | Date, lang: Lang) =>
	new Date(iso).toLocaleDateString(lang === 'es' ? 'es-PE' : 'en-US', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	});

// Mini-markdown para textos de preguntas: escapa HTML y soporta `code` y **negrita**.
export const inlineMd = (s: string) =>
	s
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/`([^`]+)`/g, '<code>$1</code>')
		.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

export const paragraphs = (s: string) =>
	s
		.split(/\n\n+/)
		.map((p) => `<p>${inlineMd(p)}</p>`)
		.join('');
