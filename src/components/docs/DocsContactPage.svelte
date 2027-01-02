<script lang="ts">
	import DocsPageHeader from "./DocsPageHeader.svelte";
	import PageWrapper from "./DocsPageWrapper.svelte";
	import SocialLinks from "../SocialLinks.svelte";
	import type { UnpluginIcon } from "../../lib/types/ui.js";

	type SocialLink = {
		label: string;
		href: string;
		icon?: string | UnpluginIcon | undefined;
		contact?: boolean | undefined;
	};

	type Props = {
		title: string;
		description: string;
		note?: string | undefined;
		socialLinks: readonly (SocialLink | undefined)[];
	};

	const { title, description, note, socialLinks }: Props = $props();
</script>

<PageWrapper>
	<DocsPageHeader {title} />
	<div class={["prose", "v-stack-md"]}>
		<p>{description}</p>
		{#if note}
			<span>{note}</span>
		{/if}
		<SocialLinks links={socialLinks} />
	</div>
</PageWrapper>
