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
