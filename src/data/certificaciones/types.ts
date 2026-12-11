// Banco de preguntas de práctica. Las preguntas van siempre en inglés (como en el examen).
// Reglas de redacción: una sola respuesta correcta, 4 opciones, distractores = features reales mal aplicadas,
// SQL cuando se puede, cada pregunta apunta a un objetivo literal de la guía y a una página de docs.

export type CodeLang = 'sql' | 'python' | 'yaml' | 'bash' | 'text';

export interface Question {
	id: string; // 'm1-a1'
	objective: string; // objetivo literal de la guía al que apunta
	kind: 'scenario' | 'code' | 'concept';
	stem: string; // escenario + pregunta; párrafos separados por \n\n
	code?: { lang: CodeLang; src: string };
	options: [string, string, string, string];
	answer: 0 | 1 | 2 | 3;
	explanation: string; // por qué la correcta y por qué fallan los distractores
	trap?: string; // patrón de distractor a recordar
	docs: string[]; // URLs de docs.databricks.com
}

export interface QuestionRound {
	id: string; // 'A' | 'B'
	questions: Question[];
}

export type ModuleBank = Record<string, QuestionRound[]>; // slug de módulo → rondas
