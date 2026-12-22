// Generated from packages/figma-describe by `pnpm build`. Do not edit.
// @ts-nocheck
// src/tokens.ts
/**
* Every token the design system publishes, by its resolved value.
*
* Style Dictionary chains references several levels deep (`{space.30}`), so they are
* followed to a concrete value before indexing; a token whose reference cannot be
* resolved is dropped rather than indexed under a brace.
*
* Pass the shared files and exactly one theme's file. Themes define the same keys with
* different values, and a later file wins.
*/
function indexTokens(files, { theme = "light" } = {}) {
	const opposite = theme.toLowerCase() === "dark" ? /^light\// : /^dark\//;
	const raw = /* @__PURE__ */ new Map();
	for (const file of files) for (const [category, entries] of Object.entries(file)) for (const [key, entry] of Object.entries(entries ?? {})) {
		const value = entry?.value;
		if (typeof value === "string" || typeof value === "number") raw.set(`${category}.${key}`, String(value));
	}
	const resolve = (path, seen = /* @__PURE__ */ new Set()) => {
		if (seen.has(path)) return;
		seen.add(path);
		const value = raw.get(path);
		if (value === void 0) return;
		const ref = /^\{([^}]+)\}$/.exec(value)?.[1];
		return ref === void 0 ? value : resolve(ref, seen);
	};
	const byValue = /* @__PURE__ */ new Map();
	for (const path of raw.keys()) {
		const dot = path.indexOf(".");
		const category = path.slice(0, dot);
		const key = path.slice(dot + 1);
		const resolved = resolve(path);
		if (resolved === void 0) continue;
		if (category === "color" && opposite.test(key.toLowerCase())) continue;
		const token = {
			category,
			key,
			cssVar: `--charcoal-${[category, key].join("-").replace(/(.)([A-Z])/g, "$1-$2").replace(/([A-Z])([A-Z])/g, "$1-$2").toLowerCase().replaceAll("/", "-").replaceAll(" ", "-").replace(/(--)(\D)/g, "-$2")}`,
			value: normalize(resolved)
		};
		const bucket = byValue.get(token.value);
		if (bucket) bucket.push(token);
		else byValue.set(token.value, [token]);
	}
	if (byValue.size === 0) throw new Error("no Style Dictionary tokens found");
	const onRoles = /* @__PURE__ */ new Set();
	for (const bucket of byValue.values()) for (const token of bucket) {
		const role = /^(?:text|icon)\/on-([^/]+)\//i.exec(token.key)?.[1];
		if (role) onRoles.add(role.toLowerCase());
	}
	return {
		byValue,
		onRoles
	};
}
/**
* Colors to `#rrggbb`, lengths to a bare pixel count, so equal values compare equal.
*/
function normalize(raw) {
	const value = String(raw).trim().toLowerCase();
	const rgba = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)$/.exec(value);
	if (rgba) {
		const channels = [
			rgba[1],
			rgba[2],
			rgba[3]
		].map((n) => Math.max(0, Math.min(255, Math.round(Number(n)))));
		const a = rgba[4] === void 0 ? 1 : rgba[4].endsWith("%") ? Number(rgba[4].slice(0, -1)) / 100 : Number(rgba[4]);
		const hex = channels.map((n) => n.toString(16).padStart(2, "0")).join("");
		return a >= 1 ? `#${hex}` : `#${hex}${Math.round(a * 255).toString(16).padStart(2, "0")}`;
	}
	if (value.startsWith("#")) {
		let hex = value.slice(1);
		if (hex.length === 3 || hex.length === 4) hex = [...hex].map((c) => c + c).join("");
		if (hex.length === 8 && hex.slice(6) === "ff") hex = hex.slice(0, 6);
		return `#${hex}`;
	}
	const px = /^(-?[\d.]+)px$/.exec(value);
	if (px) return `${Number(px[1])}px`;
	if (/^-?[\d.]+$/.test(value)) return `${Number(value)}px`;
	return value;
}
/**
* Which tokens a property may legitimately resolve to, by category and key prefix.
*
* Category alone is too coarse. `text` holds both `font-size/40` and `line-height/40`,
* so a 36px line height resolves to a font size and the pack states it as fact. Geometry
* is absent on purpose: a width is the design's, and no token owns it.
*/
const MATCH = {
	gap: { category: "space" },
	padding: { category: "space" },
	"padding-inline": { category: "space" },
	"padding-block": { category: "space" },
	"padding-top": { category: "space" },
	"padding-bottom": { category: "space" },
	"padding-left": { category: "space" },
	"padding-right": { category: "space" },
	"border-radius": { category: "radius" },
	"border-width": { category: "border-width" },
	"border-top-width": { category: "border-width" },
	"border-right-width": { category: "border-width" },
	"border-bottom-width": { category: "border-width" },
	"border-left-width": { category: "border-width" },
	"font-size": {
		category: "text",
		prefix: "font-size/"
	},
	"line-height": {
		category: "text",
		prefix: "line-height/"
	},
	color: { category: "color" },
	"background-color": { category: "color" },
	"border-color": { category: "color" }
};
/**
* A raw palette entry, which names a color rather than a role.
*
* Keys arrive capitalised (`Light/Cyan/50`), so every comparison here folds case first.
*/
const PALETTE = /^(light|dark)\//;
/**
* A key that names an interaction state rather than a resting value.
*
* Many state variants resolve to the same color as some unrelated role's resting
* value — white is `text/on-color/default` and also the hover shade of three other
* roles — and they are the same depth and often shorter, so a tie-break on length
* alone hands a plain white label `text/on-on-img/hover`.
*/
const STATE = /\/(hover|press|pressed|active|focus|focused|disabled|visited)(\/|$)/;
/**
* The token a literal resolves to, or — where the system offers several and the design
* does not say which — the candidates that tied, so the pack can hand the choice over
* instead of guessing.
*
* Several tokens commonly share one value, so candidates are ranked rather than taken in
* file order: `#1f1f1f` is both `text/default` and `dark/blue/0`, and naming the palette
* entry teaches the wrong vocabulary. Among equals the shallower key wins.
*/
function rankTokens(property, literal, tokens, prefer = []) {
	const rule = MATCH[property];
	if (!rule || literal === void 0) return {
		token: void 0,
		tied: []
	};
	const candidates = (tokens.byValue.get(normalize(literal)) ?? []).filter((t) => {
		const key = t.key.toLowerCase();
		return t.category === rule.category && (!rule.prefix || key.startsWith(rule.prefix));
	});
	if (candidates.length === 0) return {
		token: void 0,
		tied: []
	};
	const role = (t) => {
		const key = t.key.toLowerCase();
		const i = prefer.findIndex((wanted) => Array.isArray(wanted) ? wanted.some((one) => key.startsWith(one)) : key.startsWith(wanted));
		return i === -1 ? prefer.length : i;
	};
	const stateRank = (t) => STATE.test(t.key.toLowerCase()) ? 1 : 0;
	const preferred = candidates.filter((t) => role(t) < prefer.length);
	const sorted = (preferred.length > 0 ? preferred : prefer.length === 0 ? candidates : candidates.filter((t) => PALETTE.test(t.key.toLowerCase()))).sort((a, b) => {
		const byRole = role(a) - role(b);
		if (byRole !== 0) return byRole;
		const state = stateRank(a) - stateRank(b);
		if (state !== 0) return state;
		const depth = a.key.split("/").length - b.key.split("/").length;
		if (depth !== 0) return depth;
		return a.key.length - b.key.length;
	});
	const best = sorted[0];
	if (!best) return {
		token: void 0,
		tied: []
	};
	const family = (t) => t.key.toLowerCase().split("/").slice(0, -1).join("/");
	const tied = sorted.filter((t) => role(t) === role(best) && stateRank(t) === stateRank(best) && t.key.split("/").length === best.key.split("/").length);
	const families = /* @__PURE__ */ new Map();
	for (const candidate of tied) if (!families.has(family(candidate))) families.set(family(candidate), candidate.key);
	if (families.size > 1) return {
		token: void 0,
		tied: tied.every((t) => PALETTE.test(t.key.toLowerCase())) ? [] : [...families.values()]
	};
	return {
		token: best,
		tied: []
	};
}
/**
* `var(--token)` where the system names the value, the literal where it does not.
*/
function material(property, literal, tokens, prefer) {
	if (literal === void 0 || literal === "") return;
	const { token, tied } = rankTokens(property, literal, tokens, prefer);
	if (token) return `${property}: var(${token.cssVar})`;
	const choices = tied.length > 0 ? ` /* ${tied.join(" | ")} */` : "";
	return `${property}: ${normalize(literal)}${choices}`;
}
// src/nodes.ts
/**
* Figma's tree read as the thing to build: the nodes worth describing, and what each one
* is made of, with the design system's own token names on the materials.
*/
const rgba = (color) => `rgba(${Math.round(color.r * 255)}, ${Math.round(color.g * 255)}, ${Math.round(color.b * 255)}, ${color.a ?? 1})`;
/**
* The paint a reader sees where it is not a flat color: a gradient, a pattern, a noise
* fill. None of them is a value the design system has a word for, and none can be
* written as a length or a hex — but saying nothing is worse, because a box painted
* with a gradient then reads exactly like a box painted with nothing.
*/
function unnameable(paints) {
	for (const paint of paints ?? []) {
		if (paint.visible === false || paint.type === "SOLID") continue;
		if (paint.type === "IMAGE") return;
		const kind = /^GRADIENT_(.+)$/.exec(paint.type)?.[1];
		return kind ? `${kind.toLowerCase()} gradient` : paint.type.toLowerCase();
	}
}
/**
* The first visible solid paint, which is the one a reader sees.
*/
function solid(paints) {
	for (const paint of paints ?? []) if (paint.visible !== false && paint.type === "SOLID" && paint.color) return rgba({
		...paint.color,
		a: (paint.color.a ?? 1) * (paint.opacity ?? 1)
	});
}
/** What a screen is laid out on in a Figma file, rather than part of the screen. */
const CANVAS = /* @__PURE__ */ new Set([
	"DOCUMENT",
	"CANVAS",
	"SECTION"
]);
/** Figma's node types, in the vocabulary the pack uses. */
const KIND = {
	FRAME: "frame",
	GROUP: "group",
	INSTANCE: "instance",
	COMPONENT: "component",
	TEXT: "text",
	RECTANGLE: "rectangle",
	ELLIPSE: "ellipse",
	VECTOR: "vector",
	LINE: "vector",
	BOOLEAN_OPERATION: "vector",
	STAR: "vector",
	REGULAR_POLYGON: "vector"
};
/**
* Whether a node is a bitmap fill's placement rather than a box in the layout.
*
* Figma crops an image by making a childless rectangle larger than and offset from the
* frame that clips it. Left in, the pack asks for boxes that paint nothing.
*/
const FILL_KINDS = /* @__PURE__ */ new Set([
	"rectangle",
	"rounded-rectangle",
	"vector",
	"ellipse"
]);
function isFillTransform(node, parent, image) {
	if (!image || !parent || !FILL_KINDS.has(node.kind) || node.children.length > 0) return false;
	return node.x < parent.x - .5 || node.y < parent.y - .5 || node.x + node.width > parent.x + parent.width + .5 || node.y + node.height > parent.y + parent.height + .5;
}
/**
* The image fill on a node, if it has one.
*
* `scaleMode` is the crop Figma applies, and it maps onto `object-fit` exactly. Without
* it an implementation has to guess where a 512x512 bitmap sits inside a 294x165 slot,
* and every guess is wrong somewhere.
*/
const OBJECT_FIT = {
	FILL: "cover",
	FIT: "contain",
	TILE: "repeat",
	STRETCH: "fill"
};
function imageFill(raw) {
	for (const fill of raw.fills ?? []) if (fill.visible !== false && fill.type === "IMAGE" && fill.imageRef) return {
		ref: fill.imageRef,
		fit: OBJECT_FIT[fill.scaleMode ?? ""] ?? "cover"
	};
}
/**
* Flattens Figma's tree into the nodes worth describing, in document order.
*/
function flatten(document, components) {
	const origin = document.absoluteBoundingBox ?? {
		x: 0,
		y: 0
	};
	const out = [];
	const walk = (raw, depth, parent) => {
		if (raw.visible === false) return;
		const box = raw.absoluteBoundingBox ?? {
			x: 0,
			y: 0,
			width: 0,
			height: 0
		};
		const node = {
			kind: KIND[raw.type] ?? raw.type.toLowerCase(),
			name: raw.name,
			x: box.x - origin.x,
			y: box.y - origin.y,
			width: box.width,
			height: box.height,
			depth,
			raw,
			children: raw.children ?? [],
			component: raw.componentId ? components[raw.componentId]?.name : void 0,
			id: raw.id,
			parentId: parent?.raw.id,
			parent
		};
		if (node.kind === "rectangle" && (raw.cornerRadius ?? 0) > 0) node.kind = "rounded-rectangle";
		const fill = imageFill(raw);
		if (parent && isFillTransform(node, parent, fill)) {
			parent.image = fill;
			return;
		}
		if (fill) node.image = fill;
		out.push(node);
		for (const child of node.children) walk(child, depth + 1, node);
	};
	walk(document, 0, void 0);
	return out;
}
/**
* The surface roles a node could be sitting on — the container's own name, so the
* family built from it is `text/on-<role>` and a photograph gives `text/on-on-img`.
*
* Five roles share one white, and nothing about the color says which; what says it is
* what the text sits on. More than one comes back when the surface is itself ambiguous
* (charcoal paints `container/negative` and `container/discovery` the same red).
*/
function surfaceRole(node, tokens) {
	const cached = SURFACES.get(tokens)?.get(node.parent ?? EMPTY);
	if (cached) return cached;
	const roles = walkSurface(node, tokens);
	let perTokens = SURFACES.get(tokens);
	if (!perTokens) {
		perTokens = /* @__PURE__ */ new WeakMap();
		SURFACES.set(tokens, perTokens);
	}
	perTokens.set(node.parent ?? EMPTY, roles);
	return roles;
}
/** Stands in for "no parent", which is one answer too and cannot key a WeakMap. */
const EMPTY = {};
/**
* Keyed by the token set as well as the parent: `materialsOf` is exported, and two
* callers with two design systems must not share an answer.
*/
const SURFACES = /* @__PURE__ */ new WeakMap();
function walkSurface(node, tokens) {
	let fallback;
	for (let at = node.parent; at; at = at.parent) {
		if (at.image) return ["on-img"];
		const fill = solid(at.raw.fills);
		if (!fill) continue;
		const { token, tied } = rankTokens("background-color", fill, tokens, ["container/", "background/"]);
		const known = tokens.onRoles;
		const roles = [...new Set((token ? [token.key] : tied).flatMap((key) => {
			const role = /^container\/([^/]+)/i.exec(key)?.[1]?.toLowerCase();
			return role && (!known || known.has(role)) ? [role] : [];
		}))];
		const opaque = normalize(fill).length === 7;
		if (roles.length > 0 && opaque) return roles;
		if (roles.length > 0) {
			fallback = fallback ?? roles;
			continue;
		}
		if (opaque) return fallback ?? [];
	}
	return fallback ?? [];
}
/**
* Everything the design states about one node, as token-named declarations.
*/
function materialsOf(node, tokens) {
	const raw = node.raw;
	const out = [];
	const push = (property, value, prefer) => {
		const line = material(property, value, tokens, prefer);
		if (line) out.push(line);
	};
	const fill = solid(raw.fills);
	const property = node.kind === "text" || node.kind === "vector" ? "color" : "background";
	const painted = fill === void 0 && unnameable(raw.fills);
	if (painted) out.push(`${property}: ${painted} /* no token for this; read it from the design */`);
	if (node.kind === "text" || node.kind === "vector") {
		const family = node.kind === "text" ? "text" : "icon";
		push("color", fill, [surfaceRole(node, tokens).map((role) => `${family}/on-${role}/`), `${family}/`]);
	} else push("background-color", fill, !node.parent || CANVAS.has(node.parent.raw.type) ? ["background/", "container/"] : ["container/", "background/"]);
	if (raw.layoutMode && raw.layoutMode !== "NONE") {
		out.push({
			HORIZONTAL: "flex-direction: row",
			VERTICAL: "flex-direction: column"
		}[raw.layoutMode] ?? "display: grid");
		if (raw.primaryAxisAlignItems === "SPACE_BETWEEN") out.push("justify-content: space-between");
		else if (raw.itemSpacing) push("gap", raw.itemSpacing);
	}
	const pad = {
		top: raw.paddingTop ?? 0,
		right: raw.paddingRight ?? 0,
		bottom: raw.paddingBottom ?? 0,
		left: raw.paddingLeft ?? 0
	};
	const axis = (a, b, both, first, second) => pad[a] === pad[b] ? [[both, pad[a]]] : [[first, pad[a]], [second, pad[b]]];
	const padding = pad.top === pad.right && pad.right === pad.bottom && pad.bottom === pad.left ? [["padding", pad.top]] : [...axis("left", "right", "padding-inline", "padding-left", "padding-right"), ...axis("top", "bottom", "padding-block", "padding-top", "padding-bottom")];
	for (const [property, value] of padding.filter(([, value]) => value)) push(property, value);
	if (raw.cornerRadius) push("border-radius", raw.cornerRadius);
	else if (raw.rectangleCornerRadii?.some((r) => r > 0)) out.push(`border-radius: ${raw.rectangleCornerRadii.map((r) => `${r}px`).join(" ")}`);
	const stroke = solid(raw.strokes);
	if (stroke) {
		push("border-color", stroke, ["border/"]);
		const sides = raw.individualStrokeWeights;
		const perSide = sides && new Set(Object.values(sides)).size > 1 ? Object.entries(sides).filter(([, weight]) => weight > 0) : [];
		if (perSide.length > 0) for (const [side, weight] of perSide) push(`border-${side}-width`, weight);
		else push("border-width", raw.strokeWeight);
	}
	if (raw.style?.fontSize) push("font-size", raw.style.fontSize);
	if (raw.style?.lineHeightPx) push("line-height", raw.style.lineHeightPx);
	if (raw.style?.fontWeight && raw.style.fontWeight !== 400) out.push(`font-weight: ${raw.style.fontWeight}`);
	return out;
}
// src/describe.ts
const NO_ASSET = "(not downloaded)";
const round = Math.round;
/** The bitmaps a design paints, by `imageRef`, in document order. */
function imageRefs(document) {
	return [...new Set(flatten(document, {}).flatMap((node) => node.image ? [node.image.ref] : []))];
}
/**
* A Figma node as the structure to build and what it is made of: once as text for a
* reader, once as facts for a script. Both come from one pass, so they cannot disagree.
*/
function describeFigma({ document, only, ids = false, components = {}, tokens = { byValue: /* @__PURE__ */ new Map() }, assets = /* @__PURE__ */ new Map() }) {
	const all = flatten(document, components);
	const start = only === void 0 ? 0 : all.findIndex((node) => node.id === only);
	const root = all[start];
	if (!root) throw new Error(`No visible node ${only ?? document.id} in this design.`);
	const end = all.findIndex((node, index) => index > start && node.depth <= root.depth);
	const nodes = all.slice(start, end === -1 ? void 0 : end);
	const rootMaterials = materialsOf(root, tokens);
	const rootImage = root.image;
	if (rootImage) {
		const file = assets.get(rootImage.ref) ?? NO_ASSET;
		rootMaterials.push(`image: ${file}; object-fit: ${rootImage.fit}`);
	}
	const lines = [
		`# ${root.name}`,
		"",
		`Frame: ${round(root.width)}×${round(root.height)}px.`,
		...rootMaterials.length > 0 ? ["", `The frame's own styles: ${rootMaterials.join("; ")}`] : [],
		...root.raw.characters ? ["", `text: ${JSON.stringify(root.raw.characters)}`] : [],
		"",
		"One line per element: the box it occupies, then what it is made of. A value given as",
		"`var(--…)` has a design token and should be written as that token; a bare value with",
		"no comment after it has none. Widths and heights are the design's geometry — no token",
		"owns those.",
		"",
		"A literal followed by `/* a | b */` means the system has several names for that",
		"value and the design does not say which: pick the one whose meaning fits the",
		"element, and write it as the token.",
		"",
		"The nesting is the structure to build. Position children with their parent's `gap` and",
		"`padding`, not with offsets on the children.",
		"",
		"Where an element has words, they are given as `text:` — use them verbatim. A node name",
		"is its Figma layer, which is often a label rather than what it says.",
		""
	];
	const owners = /* @__PURE__ */ new Map();
	const described = [];
	for (const node of nodes) {
		const parent = node.parent;
		const owner = parent ? owners.get(parent) ?? (parent.kind === "instance" && parent !== root ? parent : void 0) : void 0;
		owners.set(node, owner);
		if (owner) {
			if (node.raw.characters) (owner.words ??= []).push(node.raw.characters);
			continue;
		}
		if (node !== root) described.push(node);
	}
	/** Ranking a node's materials is the expensive part; the spec restates them. */
	const materialsFor = new Map(described.map((node) => [node, materialsOf(node, tokens)]));
	for (const node of described) {
		const indent = "  ".repeat(node.depth - root.depth - 1);
		const as = node.component ? ` — \`${node.component}\`` : "";
		const id = ids ? ` [${node.id}]` : "";
		lines.push(`${indent}- ${node.kind} "${node.name}"${id} ${round(node.width)}×${round(node.height)} at (${round(node.x - root.x)}, ${round(node.y - root.y)})${as}`);
		const words = node.raw.characters ? [node.raw.characters, ...node.words ?? []] : node.words ?? [];
		if (words.length > 0) lines.push(`${indent}  text: ${words.map((w) => JSON.stringify(w)).join(", ")}`);
		const materials = materialsFor.get(node) ?? [];
		if (materials.length > 0) lines.push(`${indent}  ${materials.join("; ")}`);
		if (node.image) {
			const file = assets.get(node.image.ref) ?? NO_ASSET;
			lines.push(`${indent}  image: ${file}; object-fit: ${node.image.fit}`);
		}
	}
	const spec = {
		name: root.name,
		frame: {
			width: round(root.width),
			height: round(root.height)
		},
		nodes: described.map((node) => ({
			id: node.id,
			parentId: node.parentId,
			name: node.name,
			kind: node.kind,
			depth: node.depth - root.depth,
			x: round(node.x - root.x),
			y: round(node.y - root.y),
			width: round(node.width),
			height: round(node.height),
			text: node.raw.characters ?? void 0,
			styles: materialsFor.get(node) ?? []
		}))
	};
	return {
		markdown: `${lines.join("\n")}\n`,
		spec
	};
}
export { describeFigma, imageRefs, indexTokens };

