import {
  coreIcons,
  compressedCatalog,
  catalogCount,
} from "./material-symbols-data.js";
export { catalogCount };
const key = (name) =>
  String(name || "")
    .replace(/^ms(?=[A-Z])/, "")
    .replace(/[^a-z0-9]/gi, "")
    .toLowerCase();
let catalog, loading;
export const coreIcon = (name) => coreIcons[key(name)];
export async function materialIcon(name) {
  const id = key(name);
  if (coreIcons[id]) return coreIcons[id];
  if (!loading)
    loading = (async () => {
      const bytes = Uint8Array.from(atob(compressedCatalog), (c) =>
        c.charCodeAt(0),
      );
      const stream = new Blob([bytes])
        .stream()
        .pipeThrough(new DecompressionStream("gzip"));
      catalog = JSON.parse(await new Response(stream).text());
      return catalog;
    })();
  return (catalog || (await loading))[id] || "";
}
// A consumer can supply the same MsIconDefinition object as the native component.
export function safeIcon(xml) {
  if (typeof xml !== "string" || xml.length > 100000) return "";
  const doc = new DOMParser().parseFromString(xml, "image/svg+xml");
  const allowed = new Set([
    "svg",
    "path",
    "g",
    "circle",
    "rect",
    "ellipse",
    "line",
    "polyline",
    "polygon",
  ]);
  if (
    doc.querySelector("parsererror") ||
    doc.documentElement.localName !== "svg"
  )
    return "";
  for (const el of doc.querySelectorAll("*")) {
    if (!allowed.has(el.localName)) return "";
    for (const a of [...el.attributes])
      if (
        ![
          "xmlns",
          "viewBox",
          "d",
          "fill",
          "fill-rule",
          "clip-rule",
          "transform",
          "opacity",
          "width",
          "height",
          "x",
          "y",
          "cx",
          "cy",
          "r",
          "rx",
          "ry",
          "x1",
          "x2",
          "y1",
          "y2",
          "points",
        ].includes(a.name) ||
        /url\(|javascript:/i.test(a.value)
      )
        el.removeAttribute(a.name);
  }
  const svg = doc.documentElement;
  svg.setAttribute("fill", "currentColor");
  svg.removeAttribute("width");
  svg.removeAttribute("height");
  svg.setAttribute("aria-hidden", "true");
  return svg.outerHTML;
}
export function coreSVG(name, cls = "") {
  return (coreIcon(name) || "").replace(/<svg[^>]*>/, (tag) =>
    tag
      .replace(/\s(height|width)="[^"]*"/g, "")
      .replace(
        "<svg ",
        `<svg class="${cls}" fill="currentColor" aria-hidden="true" `,
      ),
  );
}
