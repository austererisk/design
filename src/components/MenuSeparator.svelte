<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
</script>

<DropdownMenu.Separator class="menu-separator" />

<style>
	:global(.menu-separator) {
		margin: calc(var(--mantine-spacing-md) * 0.25) 0;
		border-top: 1px solid light-dark(var(--mantine-color-gray-2), var(--mantine-color-dark-4));
	}
</style>
