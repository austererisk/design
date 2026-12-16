/**
 * Reactive object URL for a Blob getter. Revokes the previous URL when the
 * source changes or the owner is destroyed.
 */
export function useObjectUrl(
	source: () => Blob | undefined,
): () => string | undefined {
	let url = $state<string | undefined>(undefined);

	$effect(() => {
		const blob = source();
		if (!blob) {
			url = undefined;
			return;
		}
		const next = URL.createObjectURL(blob);
		url = next;
		return () => URL.revokeObjectURL(next);
	});

	return () => url;
}
