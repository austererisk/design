<script lang="ts">
	let { value, suffix = "" }: { value?: unknown; suffix?: string } = $props();
</script>

<span data-custom-value="true">{String(value ?? "")}{suffix}</span>
