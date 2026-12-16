<script lang="ts">
	import BlankPage from "../layouts/BlankPage.svelte";
	import ErrorBlock from "./ErrorBlock.svelte";
	import type { Snippet } from "svelte";

	type Props = {
		error?: Error | undefined;
		actions?: Snippet | undefined;
	};
	const { error, actions }: Props = $props();
</script>

<BlankPage>
	<ErrorBlock {error} {actions} />
</BlankPage>
