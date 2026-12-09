import { decodeHTMLStrict } from "entities";

// Render editorial text as React text nodes, never as executable HTML.
export function plainText(html: string): string {
  const text = html
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<\/(p|h[1-6]|li|div)>|<br\s*\/?\s*>/gi, "\n\n")
    .replace(/<[^>]*>/g, "");
  return decodeHTMLStrict(text).replace(/\u00a0/g, " ").trim();
}
