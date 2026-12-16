export function getContrastColor(hexColor: string): "#FFFFFF" | "#000000" {
	const hex = hexColor.replace(/^#/, "");

	if (!/^[0-9A-Fa-f]{6}$/.test(hex)) {
		throw new Error("Invalid hex color format. Expected format: #RRGGBB");
	}

	const [r, g, b] = [0, 2, 4].map((offset) =>
		parseInt(hex.substring(offset, offset + 2), 16) / 255,
	) as [number, number, number];

	const linear = (channel: number) =>
		channel <= 0.04045
			? channel / 12.92
			: ((channel + 0.055) / 1.055) ** 2.4;

	// WCAG relative luminance; pick whichever label has the higher contrast.
	const luminance =
		0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);

	const contrastWithWhite = 1.05 / (luminance + 0.05);
	const contrastWithBlack = (luminance + 0.05) / 0.05;

	return contrastWithWhite >= contrastWithBlack ? "#FFFFFF" : "#000000";
}
