// Banco de preguntas de práctica. Las preguntas van siempre en inglés (como en el examen);
// la versión ES ofrece un botón que muestra la traducción (stemEs, optionsEs) sin reemplazar el inglés;
// la explicación y la trampa salen en español en la versión ES cuando existen explanationEs y trapEs.
// Reglas de redacción: 4 opciones y una correcta (o 5 opciones y dos, si el examen admite selección múltiple), distractores = features reales mal aplicadas,
// SQL cuando se puede, cada pregunta apunta a un objetivo literal de la guía y a una página de docs.

export type CodeLang = 'sql' | 'python' | 'yaml' | 'bash' | 'text';

export interface Question {
	id: string; // 'm1-a1'
	objective: string; // objetivo literal de la guía al que apunta
	kind: 'scenario' | 'code' | 'concept';
	stem: string; // escenario + pregunta; párrafos separados por \n\n
	code?: { lang: CodeLang; src: string };
	options: string[]; // 4 opciones; 5 cuando se piden dos respuestas
	answer: number | number[]; // índice correcto, o varios índices en preguntas "Which TWO"
	stemEs?: string; // traducción del enunciado, detrás del botón "Traducir pregunta" (solo versión ES)
	optionsEs?: string[]; // traducción de cada opción, en el mismo orden; '' si la opción es solo código
	explanation: string; // por qué la correcta y por qué fallan los distractores
	trap?: string; // patrón de distractor a recordar
	explanationEs?: string; // explicación en español para la versión ES (si falta, se muestra la inglesa)
	trapEs?: string; // trampa en español para la versión ES
	docs: string[]; // URLs de docs.databricks.com
}

export interface QuestionRound {
	id: string; // 'A' | 'B'
	questions: Question[];
}

export type ModuleBank = Record<string, QuestionRound[]>; // slug de módulo → rondas
