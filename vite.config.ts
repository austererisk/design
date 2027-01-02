import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import { cssTargets } from './src/lib/browserConfig.ts';

export default defineConfig({
	plugins: [svelte()],
	build: {
		// Preserve modern CSS (nesting, :has, dvh, color-mix) for the playground.
		// Consumers set the same target; see README.
		cssTarget: [...cssTargets]
	},
	server: {
		port: 5174
	}
});
