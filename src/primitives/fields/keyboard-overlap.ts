/** Layout viewport pixels covered below the visual viewport (keyboard or browser chrome). */
export function keyboardOverlapPx(input: {
	innerHeight: number;
	offsetTop: number;
	height: number;
}): number {
	const covered = input.innerHeight - input.offsetTop - input.height;
	return covered > 0 ? covered : 0;
}
