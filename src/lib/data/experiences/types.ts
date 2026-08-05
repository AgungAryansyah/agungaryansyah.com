export interface Experience {
	title: string;
	organization?: string;
	period: string;
	sortDate: string;
	description: string;
	images?: { src: string; alt: string; width: number; height: number }[];
	links?: { text: string; url: string }[];
	layout?: 'side-stack';
}
