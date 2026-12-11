// Registro de bancos de preguntas: cert → módulo → rondas.
// Un módulo aparece como "listo" en la sección cuando tiene banco aquí (y teoría en la colección).
import type { ModuleBank } from './types';
import { m1 } from './databricks-data-engineer-associate/m1-platform';

export const BANKS: Record<string, ModuleBank> = {
	'databricks-data-engineer-associate': {
		'm1-platform': m1,
	},
};
