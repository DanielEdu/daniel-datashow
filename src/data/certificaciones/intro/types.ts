// Contenido de la intro que cambia según la certificación.
export interface CertIntro {
	eyebrow: string;
	meta: (guide: string, reviewed: string) => string;
	weightsLead: string;
	changedTitle: string;
	changed: string[];
	day: string[];
	namesLead: string;
	namesCols: string[];
	names: string[][]; // [nombre conocido, nombre en la guía, nombre actual]
	signalsLead: string;
	signals: { more: string[][]; less: string[][] };
	planLead: string;
	plan: string[][];
	guideLabel: string;
	sources: string[][];
}
