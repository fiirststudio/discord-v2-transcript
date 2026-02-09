import type { RenderOptions, TranscriptPayload } from "./types.js";
import { CSS_DISCORD_LIKE } from "./css.js";
import { esc, renderInlineDiscord } from "./markdown.js";
import { renderAllComponents } from "./v2.js";

export function renderTranscriptHTML(payload: TranscriptPayload, opts: RenderOptions = {}) {
  const createdAt = new Date().toLocaleString("pt-BR");
  const title = opts.title ?? "Transcript do Canal";
  const maxWidth = opts.maxWidth ?? 760;
  const panelMaxWidth = opts.panelMaxWidth ?? 680;

  const cssBase = opts.themeCss ?? CSS_DISCORD_LIKE;
  const css = cssBase
    .replace("max-width:760px", `max-width:${maxWidth}px`)
    .replace("max-width:680px", `max-width:${panelMaxWidth}px`);

  const items = payload.messages
    .map((m) => {
      const content = m.content ? `<div class="content">${renderInlineDiscord(m.content, payload, opts)}</div>` : "";

      const atts =
        m.attachments?.length
          ? `<div class="atts">${m.attachments
              .map((a) => `<a href="${esc(a.url)}" target="_blank" rel="noreferrer">${esc(a.name || "arquivo")}</a>`)
              .join(" ")}</div>`
          : "";

      const embeds = (m.embeds || [])
        .map((e) => {
          const t = e.title ? `<div class="embed-title">${esc(e.title)}</div>` : "";
          const d = e.description ? `<div class="embed-desc">${esc(e.description)}</div>` : "";
          const color = e.color ? `#${e.color.toString(16).padStart(6, "0")}` : "#2f3136";
          return `<div class="embed" style="border-left-color:${color}">${t}${d}</div>`;
        })
        .join("");

      const components = renderAllComponents(m.components || [], payload, opts);

      return `<div class="msg">
        <img class="avatar" src="${esc(m.author.avatar)}" alt="avatar"/>
        <div class="body">
          <div class="head">
            <span class="username" style="color:${esc(m.author.color)}">${esc(m.author.username)}</span>
            <span class="timestamp">${esc(new Date(m.timestamp).toLocaleString("pt-BR"))}</span>
          </div>
          ${content}
          ${embeds}
          ${components}
          ${atts}
          ${!content && !embeds && !components && !atts ? "<i class='muted'>(vazio)</i>" : ""}
        </div>
      </div>`;
    })
    .join("\n");

  return `<!doctype html>
<html lang="pt-br">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>Transcript ${esc(payload.channelName)}</title>
  <style>${css}</style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <img src="${esc(payload.userAvatar)}" alt="avatar"/>
      <div>
        <div><strong style="font-size: 18px;">${esc(title)}</strong></div>
        <div class="muted" style="font-size: 13px; margin-top: 4px;">
          Servidor: ${esc(payload.serverId)} • Canal: #${esc(payload.channelName)} • Mensagens: ${payload.messageCount} • Gerado: ${esc(createdAt)}
        </div>
      </div>
    </div>
    ${items}
  </div>
</body>
</html>`;
}
