/** Small remark/rehype plugins used by the markdown pipeline (astro.config.mjs). */

function walk(node, visit) {
  visit(node);
  for (const child of node.children ?? []) walk(child, visit);
}

/**
 * Sets `math: true` in the frontmatter returned by `render()` when the
 * document contains math, so only those pages load the KaTeX stylesheet.
 * Must run after remark-math.
 */
export function remarkMathFlag() {
  return (tree, file) => {
    let math = false;
    walk(tree, (node) => {
      if (node.type === 'math' || node.type === 'inlineMath') math = true;
    });
    file.data.astro.frontmatter.math = math;
  };
}

/**
 * Wraps every table in <div class="table-wrap" tabindex="0"> so wide tables
 * scroll sideways while the <table> keeps its semantics for screen readers.
 */
export function rehypeTableWrap() {
  const wrap = (node) => {
    node.children = node.children?.map((child) => {
      if (child.type !== 'element' || child.tagName !== 'table') {
        wrap(child);
        return child;
      }
      return {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-wrap'], tabIndex: 0, role: 'region', ariaLabel: 'Table' },
        children: [child],
      };
    });
  };
  return wrap;
}
