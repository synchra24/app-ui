/** Serializes a small semantic HTML allowlist; no event handlers, scripts or arbitrary CSS. */
export function sanitizeRichText(value) {
  const allowed = new Set(
    "p div span b strong i em u s strike del h1 h2 h3 h4 h5 h6 ul ol li a img figure figcaption blockquote pre code table thead tbody tfoot tr th td br hr sup sub".split(
      " "
    )
  );
  const escape = (value) =>
    value
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  const source = String(value || "").replace(
    /<(script|style|iframe|object|svg|math)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,
    ""
  );
  const tag = /<\/?([a-zA-Z][\w:-]*)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/g;
  let result = "",
    last = 0,
    match;
  while ((match = tag.exec(source))) {
    result += source.slice(last, match.index).replace(/</g, "&lt;");
    last = tag.lastIndex;
    const name = match[1].toLowerCase();
    if (!allowed.has(name)) continue;
    if (match[0][1] === "/") {
      if (!["img", "br", "hr"].includes(name)) result += `</${name}>`;
      continue;
    }
    const attributes = [];
    for (const attr of match[0].matchAll(
      /\s([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g
    )) {
      const key = attr[1].toLowerCase(),
        v = attr[2] ?? attr[3] ?? attr[4] ?? "";
      if (
        key === "href" &&
        name === "a" &&
        /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(v)
      )
        attributes.push(`href="${escape(v)}"`);
      if (
        key === "src" &&
        name === "img" &&
        /^(https?:\/\/|\/(?!\/)|data:image\/(png|jpe?g|webp|gif);base64,)/i.test(
          v
        )
      )
        attributes.push(`src="${escape(v)}"`);
      if (["alt", "title"].includes(key))
        attributes.push(`${key}="${escape(v)}"`);
      if (
        ["colspan", "rowspan", "width"].includes(key) &&
        /^\d{1,3}%?$/.test(v)
      )
        attributes.push(`${key}="${v}"`);
      if (key === "style") {
        const styles = v
          .split(";")
          .filter((d) =>
            /^\s*(text-align\s*:\s*(left|right|center|justify)|font-weight\s*:\s*(bold|[4-9]00)|font-style\s*:\s*italic|text-decoration(?:-line)?\s*:\s*(underline|line-through))\s*$/i.test(
              d
            )
          );
        if (styles.length)
          attributes.push(`style="${escape(styles.join(";"))}"`);
      }
    }
    result += `<${name}${attributes.length ? " " + attributes.join(" ") : ""}>`;
  }
  return result + source.slice(last).replace(/</g, "&lt;");
}
