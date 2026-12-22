import type { CertIntro } from './types';
import { intro as dea } from './databricks-data-engineer-associate';
import { intro as genai } from './databricks-generative-ai-engineer-associate';

export const INTROS: Record<string, (lang: 'es' | 'en') => CertIntro> = {
	'databricks-data-engineer-associate': dea,
	'databricks-generative-ai-engineer-associate': genai,
};
