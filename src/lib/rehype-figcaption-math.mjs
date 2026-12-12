// Rehype plugin: LaTeX inside image captions.
// Captions are hand-written HTML (<figure><figcaption>…</figcaption></figure>), which
// remark-math never sees. After rehype-raw turns that HTML into real nodes, this plugin
// wraps every $...$ in a <figcaption> in <span class="math-inline">, which rehype-katex
// then renders like any other inline formula.
import { visit } from 'unist-util-visit';

const MATH = /\$([^$]+)\$/g;

export default function rehypeFigcaptionMath() {
	return (tree) => {
		visit(tree, 'element', (figcaption) => {
			if (figcaption.tagName !== 'figcaption') return;
			visit(figcaption, 'text', (node, index, parent) => {
				if (!parent || index === undefined || !node.value.includes('$')) return;
				const parts = [];
				let last = 0;
				for (const m of node.value.matchAll(MATH)) {
					if (m.index > last) parts.push({ type: 'text', value: node.value.slice(last, m.index) });
					parts.push({
						type: 'element',
						tagName: 'span',
						properties: { className: ['math-inline'] },
						children: [{ type: 'text', value: m[1] }],
					});
					last = m.index + m[0].length;
				}
				if (!parts.length) return;
				if (last < node.value.length) parts.push({ type: 'text', value: node.value.slice(last) });
				parent.children.splice(index, 1, ...parts);
				return index + parts.length; // skip the nodes just inserted
			});
		});
	};
}
