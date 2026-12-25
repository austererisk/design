<script lang="ts">
	import FieldGroup from "./FieldGroup.svelte";

	interface Props {
		variant?: "plain" | "card";
		gap?: "xs" | "sm" | "md";
	}
	let { variant = "plain", gap = "sm" }: Props = $props();
</script>

<FieldGroup legend="Details" span={6} {variant} {gap}>
	<p>Content</p>
</FieldGroup>
