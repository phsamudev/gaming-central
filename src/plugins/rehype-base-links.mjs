// Lets guide pages write links as "/pokemon-unbound/..." and still work when the site
// is served from a sub-path (GitHub Pages: /gaming-central/). Rewrites root-relative
// `href`s on Markdown links and on MDX components such as <LinkCard href="/...">.
import { visit } from "unist-util-visit";

export default function rehypeBaseLinks({ base = "/" } = {}) {
  const prefix = base.replace(/\/$/, "");
  const fix = (href) =>
    typeof href === "string" && href.startsWith("/") && !href.startsWith("//") && !href.startsWith(prefix + "/")
      ? prefix + href
      : href;

  return (tree) => {
    if (!prefix) return;
    visit(tree, (node) => {
      if (node.type === "element" && node.properties?.href) {
        node.properties.href = fix(node.properties.href);
      }
      if ((node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") && node.attributes) {
        for (const attr of node.attributes) {
          if (attr.type === "mdxJsxAttribute" && attr.name === "href") attr.value = fix(attr.value);
        }
      }
    });
  };
}
