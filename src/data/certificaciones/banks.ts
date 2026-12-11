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
};
