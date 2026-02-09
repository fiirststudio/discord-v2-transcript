import type { RenderOptions, TranscriptPayload } from "./types.js";

export function esc(s = "") {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function defaultEmojiUrl(id: string) {
  return `https://cdn.discordapp.com/emojis/${id}.webp?size=40`;
}

export function renderInlineDiscord(raw: string, payload: TranscriptPayload, opts?: RenderOptions) {
  const resolveMention = opts?.resolveMention ?? ((id: string, p: TranscriptPayload) => (id === p.userId ? `@${p.userName}` : `@${id}`));
  const resolveEmojiUrl = opts?.resolveEmojiUrl ?? defaultEmojiUrl;

  // escape first
  let s = esc(raw);

  // **bold**
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

  // <:name:id>
  s = s.replace(/&lt;:([a-zA-Z0-9_]+):(\d+)&gt;/g, (_m, name, id) => {
    return `<img class="emoji" alt=":${name}:" src="${resolveEmojiUrl(String(id))}">`;
  });

  // <@id>
  s = s.replace(/&lt;@(\d+)&gt;/g, (_m, id) => {
    const label = resolveMention(String(id), payload);
    return `<span class="mention wrapper_f61d60 interactive">${esc(label)}</span>`;
  });

  return s;
}

export function renderMiniMarkdownDiscord(md: string, payload: TranscriptPayload, opts?: RenderOptions) {
  if (!md) return "";

  // code fence
  if (/```[\s\S]*?```/.test(md)) {
    return md.replace(/```([\s\S]*?)```/g, (_m, code) => {
      const clean = String(code).replace(/^\n+|\n+$/g, "");
      return `<div class="codeContainer__75297"><code class="hljs">${renderInlineDiscord(clean, payload, opts)}</code></div>`;
    });
  }

  // heading
  if (md.trimStart().startsWith("## ")) {
    const title = md.trimStart().slice(3);
    return `<h2 class="md-h2">${renderInlineDiscord(title, payload, opts)}</h2>`;
  }

  // blockquote
  if (md.trimStart().startsWith(">")) {
    const lines = md
      .split("\n")
      .map((l) => l.replace(/^>\s?/, ""))
      .join("\n");

    return `
      <div class="blockquoteContainer__75297">
        <div class="blockquoteDivider__75297"></div>
        <blockquote>${renderInlineDiscord(lines, payload, opts).replace(/\n/g, "<br/>")}</blockquote>
      </div>
    `;
  }

  // paragraph
  return `<div class="md-p">${renderInlineDiscord(md, payload, opts)}</div>`;
}
