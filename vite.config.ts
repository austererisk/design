import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [svelte()],
	build: {
		// Preserve modern CSS (nesting, :has, dvh, color-mix) for the playground.
		// Consumers set the same target; see README.
		cssTarget: ['chrome123', 'safari17.5', 'firefox120']
	},
	server: {
		port: 5174
	}
});
