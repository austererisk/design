// Strict allowlist sanitizer for config-provided inline SVG icon markup.
// Only SVG shape elements and presentation attributes pass; scripts, event
// handlers, styles, links and unknown elements reject the markup entirely.

const ALLOWED_TAGS = new Set([
	"svg",
	"g",
	"path",
	"circle",
	"ellipse",
	"line",
	"polyline",
	"polygon",
	"rect",
	"defs",
	"lineargradient",
	"radialgradient",
	"stop",
	"clippath",
	"mask",
	"title",
	"desc",
]);

const ALLOWED_ATTRS = new Set([
	"xmlns",
	"viewbox",
	"width",
	"height",
	"fill",
	"fill-rule",
	"stroke",
	"stroke-width",
	"stroke-linecap",
	"stroke-linejoin",
	"stroke-miterlimit",
	"clip-rule",
	"clip-path",
	"mask",
	"overflow",
	"d",
	"cx",
	"cy",
	"r",
	"rx",
	"ry",
	"x",
	"y",
	"x1",
	"y1",
	"x2",
	"y2",
	"points",
	"transform",
	"opacity",
	"class",
	"id",
	"aria-hidden",
	"focusable",
	"offset",
	"stop-color",
	"stop-opacity",
	"gradientunits",
	"gradienttransform",
]);

function escapeHtml(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");
}

function isSafeAttributeValue(value: string): boolean {
	const compact = value.replace(/\s+/g, "").toLowerCase();
	return !compact.includes("javascript:") && !compact.includes("vbscript:") && !compact.includes("data:");
}

function sanitizeAttributes(source: string): string | undefined {
	let index = 0;
	let result = "";
	while (index < source.length) {
		while (index < source.length && /\s/.test(source[index]!)) index += 1;
		if (index >= source.length) break;

		const nameMatch = /^[a-zA-Z_:][\w:.-]*/.exec(source.slice(index));
		if (!nameMatch) return undefined;
		const name = nameMatch[0];
		index += name.length;
		while (index < source.length && /\s/.test(source[index]!)) index += 1;

		let value: string | undefined;
		if (source[index] === "=") {
			index += 1;
			while (index < source.length && /\s/.test(source[index]!)) index += 1;
			const quote = source[index];
			if (quote === '"' || quote === "'") {
				const end = source.indexOf(quote, index + 1);
				if (end === -1) return undefined;
				value = source.slice(index + 1, end);
				index = end + 1;
			} else {
				const valueMatch = /^[^\s"'=<>`]+/.exec(source.slice(index));
				if (!valueMatch) return undefined;
				value = valueMatch[0];
				index += value.length;
			}
		}

		const lowerName = name.toLowerCase();
		if (lowerName.startsWith("on")) return undefined;
		if (!ALLOWED_ATTRS.has(lowerName)) continue;
		if (value !== undefined && !isSafeAttributeValue(value)) return undefined;
		result += value === undefined ? ` ${name}` : ` ${name}="${escapeHtml(value)}"`;
	}
	return result;
}

export function sanitizeSvgMarkup(markup: string | undefined): string | undefined {
	if (!markup) return undefined;

	let output = "";
	let index = 0;
	let sawSvg = false;

	while (index < markup.length) {
		const lt = markup.indexOf("<", index);
		if (lt === -1) {
			const text = markup.slice(index);
			if (text.trim()) output += escapeHtml(text);
			break;
		}
		if (lt > index) {
			const text = markup.slice(index, lt);
			if (text.trim()) output += escapeHtml(text);
		}
		if (markup.startsWith("<!--", lt)) {
			const end = markup.indexOf("-->", lt + 4);
			if (end === -1) return undefined;
			index = end + 3;
			continue;
		}

		const match = /^<\s*(\/?)\s*([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/.exec(markup.slice(lt));
		if (!match) return undefined;
		const [full, closing, rawTag, rawAttrs] = match;
		const tag = rawTag!;
		if (!ALLOWED_TAGS.has(tag.toLowerCase())) return undefined;

		if (closing) {
			if (rawAttrs!.trim()) return undefined;
			output += `</${tag}>`;
			index += full.length;
			continue;
		}

		let attrsSource = rawAttrs!;
		const selfClosing = /\/\s*$/.test(attrsSource);
		if (selfClosing) attrsSource = attrsSource.replace(/\/\s*$/, "");
		const attrs = sanitizeAttributes(attrsSource);
		if (attrs === undefined) return undefined;
		if (tag.toLowerCase() === "svg") sawSvg = true;
		output += `<${tag}${attrs}${selfClosing ? " /" : ""}>`;
		index += full.length;
	}

	return sawSvg ? output : undefined;
}
