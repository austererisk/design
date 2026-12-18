<script lang="ts">
	import MailIcon from "@tabler/icons-svelte-runes/icons/mail";
	import type { CTA } from '../lib/types/configs.js';
	import { getContrastColor } from '../lib/helpers/getContrastColor.js';
	import Button from "../primitives/buttons/Button.svelte";
	import { sanitizeSvgMarkup } from './safeSvg.js';

	type Props = {
		cta: CTA;
	};
	const { cta }: Props = $props();

	const resolved = $derived(cta.actionIcon ?? MailIcon);
	// Config-provided icon strings are sanitized before reaching Button's trusted `svg` prop.
	const svg = $derived(
		typeof resolved === "string" ? sanitizeSvgMarkup(resolved) : undefined,
	);
	const icon = $derived(typeof resolved === "string" ? undefined : resolved);
	const validColor = $derived.by(() => {
		const color = cta.color?.trim();
		return color && /^#[0-9A-Fa-f]{6}$/.test(color) ? color : undefined;
	});
	const buttonStyle = $derived.by(() => {
		if (!validColor) return undefined;
		try {
			const foreground = getContrastColor(validColor);
			return `background-color: ${validColor}; color: ${foreground}; border-color: ${validColor};`;
		} catch {
			return undefined;
		}
	});
</script>

<section class="no-print">
	<div class="cta-text v-stack-sm">
		<h2>{cta.title}</h2>
		<p>{cta.description}</p>
	</div>
	<Button
		variant="primary"
		href={cta.actionHref}
		label={cta.actionLabel}
		svg={svg}
		icon={icon}
		style={buttonStyle}
	/>
</section>

<style>
	section {
		background-color: var(--color-bg-secondary);
		padding: var(--spacing-md) var(--spacing-lg);
		border-radius: var(--border-radius);
		border: var(--border-default);
		display: flex;
		align-items: center;

		@media screen and (max-width: 768px) {
			flex-direction: column;
			gap: var(--spacing-md);
			padding: var(--spacing-lg);
		}
	}

	.cta-text {
		flex: 1;
	}

	.cta-text h2 {
		margin: 0;
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-heading);
		@media screen and (max-width: 768px) {
			text-align: center;
		}
	}

	.cta-text p {
		margin: 0;
		font-size: var(--font-size-md);
		color: var(--color-text-secondary);
		@media screen and (max-width: 768px) {
			text-align: center;
		}
	}
</style>
