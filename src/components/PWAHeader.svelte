<script lang="ts">
	import { onMount } from "svelte";

	type Props = {
		/** Sets `<meta name="theme-color">` when provided. */
		themeColor?: string;
		/** Manifest link href. */
		manifestHref?: string;
		/** ICO favicon href. */
		faviconHref?: string;
		/** Optional SVG favicon href. */
		faviconSvgHref?: string;
		/** Apple touch icon href. */
		appleTouchIconHref?: string;
	};

	const {
		themeColor,
		manifestHref = "/manifest.webmanifest",
		faviconHref = "/favicon.ico",
		faviconSvgHref,
		appleTouchIconHref = "/apple-touch-icon-180x180.png",
	}: Props = $props();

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
	<link rel="manifest" href={manifestHref} crossorigin="use-credentials" />
	<link rel="icon" href={faviconHref} sizes="48x48" />
	<link rel="icon" href={faviconHref} sizes="any" type="image/x-icon" />
	{#if faviconSvgHref}
		<link rel="icon" href={faviconSvgHref} type="image/svg+xml" />
	{/if}
	<link rel="apple-touch-icon" href={appleTouchIconHref} />
	{#if themeColor}
		<meta name="theme-color" content={themeColor} />
	{/if}
</svelte:head>
