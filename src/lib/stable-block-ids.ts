/**
 * Stable block IDs keep block identity across ProseMirror JSON round trips.
 *
 * Automerge lists preserve their own element identities, but the editor
 * boundary exchanges plain ProseMirror JSON. Without an explicit ID, an
 * application cannot tell whether a changed JSON block is an edit to an
 * existing block or a delete plus a new block. The editor therefore stores an
 * `id` attribute on block nodes and the application reconciles blocks by that
 * ID while Automerge merges the resulting native operations.
 */
import {
	defineNodeAttr,
	definePlugin,
	union,
	type Extension,
	type NodeJSON
} from 'prosekit/core';
import { Plugin, PluginKey, type EditorState, type Transaction } from 'prosekit/pm/state';

const STABLE_ID_ATTR = 'id';
const STABLE_ID_PLUGIN_KEY = new PluginKey('stableBlockIds');

/** Block node types that receive a stable ID. Inline text nodes do not. */
export const STABLE_BLOCK_ID_NODE_TYPES = [
	'paragraph',
	'heading',
	'list',
	'blockquote',
	'image',
	'horizontalRule',
	'table',
	'tableRow',
	'tableCell',
	'tableHeaderCell',
	'codeBlock'
] as const;

const stableBlockTypes = new Set<string>(STABLE_BLOCK_ID_NODE_TYPES);

type IdFactory = () => string;

let fallbackIdCounter = 0;

/** Generate one unique block ID for content created without an editor. */
export function createStableBlockId(): string {
	const cryptoApi = globalThis.crypto;
	if (cryptoApi && typeof cryptoApi.randomUUID === 'function') {
		return cryptoApi.randomUUID();
	}
	fallbackIdCounter += 1;
	return `block-${Date.now().toString(36)}-${fallbackIdCounter.toString(36)}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasUsableId(value: unknown): value is string {
	return typeof value === 'string' && value.length > 0;
}

function uniqueBlockId(nextId: IdFactory, seen: Set<string>): string {
	const candidate = nextId();
	if (!seen.has(candidate)) {
		seen.add(candidate);
		return candidate;
	}
	let suffix = 1;
	let unique = `${candidate}-${suffix}`;
	while (seen.has(unique)) {
		suffix += 1;
		unique = `${candidate}-${suffix}`;
	}
	seen.add(unique);
	return unique;
}

/**
 * Return a copy of ProseMirror content where every block node has a unique
 * stable `attrs.id`. The first existing ID is kept; missing or duplicate IDs
 * are replaced with fresh IDs.
 */
export function ensureStableBlockIds(
	content: NodeJSON,
	nextId: IdFactory = createStableBlockId
): NodeJSON {
	const seen = new Set<string>();

	function visitNode(value: unknown): unknown {
		if (!isRecord(value)) return value;
		const copy: Record<string, unknown> = { ...value };
		if (typeof copy.type === 'string' && stableBlockTypes.has(copy.type)) {
			const attrs = isRecord(copy.attrs) ? { ...copy.attrs } : {};
			const existing = attrs[STABLE_ID_ATTR];
			if (hasUsableId(existing) && !seen.has(existing)) {
				seen.add(existing);
			} else {
				attrs[STABLE_ID_ATTR] = uniqueBlockId(nextId, seen);
			}
			copy.attrs = attrs;
		}
		if (Array.isArray(copy.content)) {
			copy.content = copy.content.map(visitNode);
		}
		return copy;
	}

	return visitNode(content) as NodeJSON;
}

function ensureStateIds(state: EditorState, nextId: IdFactory): Transaction | null {
	const seen = new Set<string>();
	let changed = false;
	const transaction = state.tr;
	state.doc.descendants((node, position) => {
		if (!stableBlockTypes.has(node.type.name)) return true;
		const existing = node.attrs[STABLE_ID_ATTR];
		if (hasUsableId(existing) && !seen.has(existing)) {
			seen.add(existing);
			return true;
		}
		transaction.setNodeMarkup(position, undefined, {
			...node.attrs,
			[STABLE_ID_ATTR]: uniqueBlockId(nextId, seen)
		});
		changed = true;
		return true;
	});
	return changed ? transaction : null;
}

function createStableBlockIdsPlugin(nextId: IdFactory): Plugin {
	return new Plugin({
		key: STABLE_ID_PLUGIN_KEY,
		view(view) {
			const transaction = ensureStateIds(view.state, nextId);
			if (transaction) view.dispatch(transaction);
			return {};
		},
		appendTransaction(transactions, _oldState, newState) {
			if (!transactions.some((transaction) => transaction.docChanged)) return null;
			return ensureStateIds(newState, nextId);
		}
	});
}

/** Add stable block IDs and keep assigning them as the editor creates blocks. */
export function stableBlockIdsExtension(nextId: IdFactory = createStableBlockId): Extension {
	return union(
		...STABLE_BLOCK_ID_NODE_TYPES.map((type) =>
			defineNodeAttr({ type, attr: STABLE_ID_ATTR, default: null })
		),
		definePlugin(createStableBlockIdsPlugin(nextId))
	);
}
