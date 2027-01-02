<script lang="ts">
	import { onMount } from "svelte";

	type Props = {
		/** Manifest `theme_color` and `<meta name="theme-color">`. */
		themeColor?: string;
	};

	const { themeColor = "#000000" }: Props = $props();

	// Production no longer auto-reloads on `controllerchange` (that wiped
	// unsaved forms when a waiting worker activated). A waiting worker is
	// applied from Account → Info via `SKIP_WAITING`, or on the next cold
	// start. Other PWAs inherit “apply on next cold start” unless they add
	// that UI. Dev: never register / never listen — unregister leftover
	// controllers from prior prod previews so they cannot intercept Vite
	// workers.
	onMount(() => {
		if (!import.meta.env.DEV) return;
		if (!("serviceWorker" in navigator)) return;

		void navigator.serviceWorker.getRegistrations().then((regs) => {
			for (const reg of regs) {
				void reg.unregister();
			}
		});
	});
</script>

<svelte:head>
	<link
		rel="manifest"
		href="/manifest.webmanifest"
		crossorigin="use-credentials"
	/>
	<link rel="icon" href="/favicon.ico" sizes="48x48" />
	<link rel="icon" href="/favicon.ico" sizes="any" type="image/x-icon" />
	<link rel="apple-touch-icon" href="/apple-touch-icon-180x180.png" />
	<meta name="theme-color" content={themeColor} />
</svelte:head>
