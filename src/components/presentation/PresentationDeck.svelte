<script lang="ts">
	import type { RevealApi } from "reveal.js";
	import type { Attachment } from "svelte/attachments";
	import { tick, untrack } from "svelte";

	type Props = {
		markdown: string;
		title?: string;
		logos?: string[];
	};

	const { markdown, title = "", logos = [] }: Props = $props();

	const revealDeck: Attachment<HTMLDivElement> = (element) => {
		let deck: RevealApi | undefined;
		let cancelled = false;
		// One-shot init (same as former onMount); do not re-create Reveal when props change.
		const initialMarkdown = untrack(() => markdown);

		const init = async () => {
			await tick();
			if (cancelled) return;

			const [
				{ default: Reveal },
				{ default: Markdown },
				{ default: Notes },
			] = await Promise.all([
				import("reveal.js"),
				import("reveal.js/plugin/markdown"),
				import("reveal.js/plugin/notes"),
				import("../../styles/revealjs.css"),
			]);

			if (cancelled) return;

			const textarea = element.querySelector<HTMLTextAreaElement>(
				"textarea[data-template]",
			);
			if (textarea) {
				textarea.textContent = initialMarkdown;
			}

			deck = new Reveal(element, {
				// Default Reveal width is 960; +10% for wider content on typical viewports.
				width: 1056,
				center: false,
				display: "flex",
				plugins: [Markdown(), Notes()],
			});
			await deck.initialize();
			deck.layout();
		};

		void init();

		return () => {
			cancelled = true;
			deck?.destroy();
		};
	};
</script>

<div class="reveal" {@attach revealDeck}>
	<div class="slides">
		<section data-markdown data-separator-notes="^Note:">
			<textarea data-template>{markdown}</textarea>
		</section>
	</div>

	<div class="slide-chrome">
		{#if logos.length > 0}
			<div class="slide-chrome-logos">
				{#each logos as src (src)}
					<img {src} alt="" />
				{/each}
			</div>
		{/if}
		{#if title}
			<p class="slide-chrome-title">{title}</p>
		{/if}
	</div>
</div>

<style>
	.reveal {
		position: relative;
		width: 100%;
		min-height: 100dvh;
	}

	.slide-chrome {
		position: absolute;
		inset-inline: 0;
		bottom: 0;
		z-index: 2;
		/* Keep in sync with section padding-bottom − padding-top in revealjs.css */
		height: 3em;
		pointer-events: none;
	}

	.slide-chrome-logos {
		position: absolute;
		left: 1em;
		bottom: 0.2em;
		display: flex;
		align-items: center;
		gap: 0.75em;
	}

	.slide-chrome-logos img {
		height: 1.35em;
		width: auto;
		object-fit: contain;
	}

	.slide-chrome-title {
		position: absolute;
		left: 50%;
		bottom: 1.2em;
		transform: translateX(-50%);
		margin: 0;
		max-width: min(60vw, 36rem);
		font-size: 0.75em;
		line-height: 1.3;
		text-align: center;
		color: var(--color-text-secondary);
		opacity: 0.7;
	}
</style>
