<script lang="ts">
	import Button from "../primitives/buttons/Button.svelte";
	import type { ButtonVariant, UnpluginIcon } from '../lib/types/ui.js';
	import { sanitizeSvgMarkup } from './safeSvg.js';

	type SocialLink = {
		label: string;
		href: string;
		/** Raw SVG string (`?raw`) or an icon component. */
		icon?: string | UnpluginIcon | undefined;
		contact?: boolean | undefined;
	};

	type Props = {
		links: readonly (SocialLink | undefined)[];
		/** Only render links marked `contact: true` (contact pages that omit social profiles). */
		onlyContact?: boolean | undefined;
		gap?: "sm" | "md" | undefined;
		wrap?: boolean | undefined;
		variant?: ButtonVariant | undefined;
	};

	const {
		links,
		onlyContact = false,
		gap = "sm",
		wrap = false,
		variant = "default",
	}: Props = $props();

	const visible = $derived.by(() => {
		const defined = links.filter((link): link is SocialLink => Boolean(link));
		return onlyContact
			? defined.filter((link) => link.contact === true)
			: defined;
	});
</script>

{#if visible.length > 0}
	<div class={[gap === "md" ? "h-stack-md" : "h-stack-sm", "min-w-0", wrap && "flex-wrap"]}>
		{#each visible as social (social.href)}
			<Button
				href={social.href}
				label={social.label}
				svg={typeof social.icon === "string" ? sanitizeSvgMarkup(social.icon) : undefined}
				icon={typeof social.icon === "string" ? undefined : social.icon}
				{variant}
			/>
		{/each}
	</div>
{/if}
