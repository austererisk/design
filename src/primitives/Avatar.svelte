<script lang="ts">
	import { useObjectUrl } from '../lib/helpers/useObjectUrl.svelte.js';
	import { getContrastColor } from '../lib/helpers/getContrastColor.js';
	import type { UnpluginIcon } from '../lib/types/ui.js';

	type Props = {
		/** Raw image bytes (e.g. Jazz v2 `s.bytes()` column). Ignored when `imageSrc` is set. */
		imageBytes?: Uint8Array | null | undefined;
		/** Object URL or other image URL (e.g. chunked `files` loaded in the parent). */
		imageSrc?: string | null | undefined;
		/** Tabler (or other) icon when there is no image — preferred over initials. */
		icon?: UnpluginIcon | null | undefined;
		fallback: string;
		size: number;
		alt?: string | undefined;
		/** How the image fills the avatar. Logos usually want `contain`; photos `cover`. */
		objectFit?: "cover" | "contain" | undefined;
		/** Fill the parent box (square slot should set aspect-ratio). */
		fill?: boolean | undefined;
		/** Hex fill for the initials/icon chip. Contrast text is derived. */
		color?: string | null | undefined;
	};

	const {
		imageBytes,
		imageSrc,
		icon,
		fallback,
		size,
		alt,
		objectFit = "cover",
		fill = false,
		color,
	}: Props = $props();

	let failedSrc = $state<string | null>(null);

	const bytesObjectUrl = useObjectUrl(() => {
		if (imageSrc) return undefined;
		const bytes = imageBytes;
		if (!bytes?.byteLength) return undefined;
		return new Blob([new Uint8Array(bytes)]);
	});
	const resolvedSrc = $derived(imageSrc || bytesObjectUrl() || null);

	const validatedSize = $derived(Math.max(0, size) || 40);
	const decorative = $derived(alt === "");
	const fallbackLabel = $derived(alt ?? fallback);

	const showImage = $derived(!!resolvedSrc && resolvedSrc !== failedSrc);

	const initials = $derived(
		fallback
			.split(/\s+/)
			.filter(Boolean)
			.map((chunk) => chunk.charAt(0).toLocaleUpperCase())
			.slice(0, 2)
			.join("") || "?",
	);

	const avatarStyle = $derived(
		fill
			? "width: 100%; height: 100%; min-width: 0; min-height: 0; flex-shrink: 0;"
			: `width: ${validatedSize}px; height: ${validatedSize}px; min-width: ${validatedSize}px; min-height: ${validatedSize}px; flex-shrink: 0;`,
	);

	const fallbackPaint = $derived.by(() => {
		const hex = color?.trim();
		if (!hex) return undefined;
		try {
			return { background: hex, foreground: getContrastColor(hex) };
		} catch {
			return undefined;
		}
	});
</script>

<div
	class={["avatar", !showImage && "avatar-fallback-bg"]}
	style={avatarStyle}
	style:--avatar-fallback-bg={fallbackPaint?.background}
	style:--avatar-fallback-fg={fallbackPaint?.foreground}
>
	{#if showImage && resolvedSrc}
		<img
			class="avatar-image"
			src={resolvedSrc}
			alt={alt ?? fallback}
			style:object-fit={objectFit}
			onerror={() => {
				failedSrc = resolvedSrc;
			}}
		/>
	{:else if icon}
		{const Icon = $derived(icon)}
		<span
			class="avatar-fallback avatar-icon"
			role={decorative ? undefined : "img"}
			aria-label={decorative ? undefined : fallbackLabel}
			aria-hidden={decorative ? "true" : undefined}
		>
			<Icon aria-hidden="true" />
		</span>
	{:else}
		<span
			class="avatar-fallback"
			role={decorative ? undefined : "img"}
			aria-label={decorative ? undefined : fallbackLabel}
			aria-hidden={decorative ? "true" : undefined}
		>{initials}</span>
	{/if}
</div>

<style>
	.avatar {
		box-sizing: border-box;
		border-radius: var(--border-radius);
		overflow: hidden;
		display: grid;
		place-items: center;
		flex-shrink: 0;
	}

	.avatar-fallback-bg {
		background-color: var(--avatar-fallback-bg, var(--color-bg-action));
	}

	.avatar-fallback {
		color: var(--avatar-fallback-fg, var(--color-text-primary));
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		text-transform: uppercase;
		line-height: 1;
		text-align: center;
		display: grid;
		place-items: center;
		width: 100%;
		height: 100%;
	}

	.avatar-image {
		width: 100%;
		height: 100%;
		max-width: 100%;
		max-height: 100%;
		object-position: center;
		display: block;
	}

	.avatar-icon :global(svg) {
		width: 55%;
		height: 55%;
		display: block;
	}
</style>
