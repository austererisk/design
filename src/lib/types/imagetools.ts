/** Structural equivalent of vite-imagetools `Picture`, so the package has no Vite image dependency. */
export type Picture = {
	img: { src: string; w: number; h: number };
	sources?: Record<string, string> | undefined;
};
