// Registro de bancos de preguntas: cert → módulo → rondas.
// Un módulo aparece como "listo" en la sección cuando tiene banco aquí (y teoría en la colección).
import type { ModuleBank } from './types';
import { m1 } from './databricks-data-engineer-associate/m1-platform';
import { m2 } from './databricks-data-engineer-associate/m2-ingestion';
import { m3 } from './databricks-data-engineer-associate/m3-transformation';
import { m4 } from './databricks-data-engineer-associate/m4-jobs';
import { m5 } from './databricks-data-engineer-associate/m5-cicd';
import { m6 } from './databricks-data-engineer-associate/m6-troubleshooting';
import { m7 } from './databricks-data-engineer-associate/m7-governance';
import { m1 as g1 } from './databricks-generative-ai-engineer-associate/m1-design';
import { m2 as g2 } from './databricks-generative-ai-engineer-associate/m2-data-prep';
import { m3 as g3 } from './databricks-generative-ai-engineer-associate/m3-app-dev';
import { m4 as g4 } from './databricks-generative-ai-engineer-associate/m4-deploy';
import { m5 as g5 } from './databricks-generative-ai-engineer-associate/m5-governance';
import { m6 as g6 } from './databricks-generative-ai-engineer-associate/m6-evaluation';

export const BANKS: Record<string, ModuleBank> = {
	'databricks-data-engineer-associate': {
		'm1-platform': m1,
		'm2-ingestion': m2,
		'm3-transformation': m3,
		'm4-jobs': m4,
		'm5-cicd': m5,
		'm6-troubleshooting': m6,
		'm7-governance': m7,
	},
	'databricks-generative-ai-engineer-associate': {
		'm1-design': g1,
		'm2-data-prep': g2,
		'm3-app-dev': g3,
		'm4-deploy': g4,
		'm5-governance': g5,
		'm6-evaluation': g6,
	},
};
