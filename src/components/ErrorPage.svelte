<script lang="ts">
	import BlankPage from "../layouts/BlankPage.svelte";
	import ErrorBlock from "./ErrorBlock.svelte";
	import SeoHeader from "./SEOHeader.svelte";
	import type { Snippet } from "svelte";
	import type { WebsiteConfig } from "../lib/types/configs.js";

	type Props = {
		error?: Error | undefined;
		status?: number | undefined;
		message?: string | undefined;
		backUrl?: string | undefined;
		config?: WebsiteConfig | undefined;
		title?: string | undefined;
		description?: string | undefined;
		actions?: Snippet | undefined;
	};

	const {
		error,
		status,
		message,
		backUrl,
		config,
		title,
		description,
		actions,
	}: Props = $props();
</script>

{#if config}
	<SeoHeader
		{config}
		title={title ?? "Error"}
		description={description ?? message}
		schemaType="page"
	/>
{/if}

<BlankPage>
	<ErrorBlock {error} {status} {message} {backUrl} {actions} />
</BlankPage>
