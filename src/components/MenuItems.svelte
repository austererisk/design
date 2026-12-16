<script lang="ts">
	const { children } = $props();
</script>

<div class="menu-items v-stack full-width">
	{@render children()}
</div>

<style>
	.menu-items {
		flex: 0;
	}
</style>
