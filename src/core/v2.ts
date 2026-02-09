import type { RenderOptions, TranscriptPayload } from "./types.js";
import { renderMiniMarkdownDiscord, defaultEmojiUrl, esc } from "./markdown.js";

export function intToRgbCss(n: number) {
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgb(${r}, ${g}, ${b})`;
}

export function renderV2Component(comp: any, payload: TranscriptPayload, opts?: RenderOptions): string {
  if (!comp) return "";

  // 17 = Container V2
  if (comp.type === 17) {
    const accent = typeof comp.accent_color === "number" ? intToRgbCss(comp.accent_color) : "rgb(255,0,0)";
    const inner = (comp.components || []).map((c: any) => renderV2Component(c, payload, opts)).join("");
    return `<div class="container__60fa3 withAccentColor__60fa3" style="--__accent-color:${accent};">${inner}</div>`;
  }

  // 9 = Section (texto + accessory)
  if (comp.type === 9) {
    const text = (comp.components || []).map((c: any) => renderV2Component(c, payload, opts)).join("");
    const accessory = comp.accessory ? renderV2Component(comp.accessory, payload, opts) : "";
    return `
      <div class="section_c3d3d9">
        <div class="children_c3d3d9">
          <div class="textChildren_c3d3d9">${text}</div>
          <div class="accessory_c3d3d9">${accessory}</div>
        </div>
      </div>
    `;
  }

  // 11 = Media (usado no accessory)
  if (comp.type === 11) {
    const url = comp.media?.url || comp.media?.proxy_url;
    if (!url) return "";
    return `
      <div class="imgContainer__8f9ad">
        <img class="img__8f9ad" alt="Imagem" src="${esc(String(url))}"/>
      </div>
    `;
  }

  // 10 = TextDisplay
  if (comp.type === 10) {
    return `<div class="markup__75297 markdownContainer__48344 root_da9de7 sizeReduced_da9de7">
      ${renderMiniMarkdownDiscord(String(comp.content || ""), payload, opts)}
    </div>`;
  }

  // 14 = Divider
  if (comp.type === 14) {
    return `<div class="divider__1fcac"></div>`;
  }

  // 1 = ActionRow
  if (comp.type === 1) {
    const children = (comp.components || []).map((c: any) => renderV2Component(c, payload, opts)).join("");
    return `<div class="container__1647d"><div class="children__1647d">${children}</div></div>`;
  }

  // 2 = Button
  if (comp.type === 2) {
    const label = String(comp.label || "");
    const resolveEmojiUrl = opts?.resolveEmojiUrl ?? defaultEmojiUrl;

    const emoji = comp.emoji?.id
      ? `<img class="emoji textEmoji__57f77" alt="${esc(String(comp.emoji?.name || ""))}" src="${resolveEmojiUrl(String(comp.emoji.id))}">`
      : "";

    const disabled = comp.disabled ? "disabled" : "";
    return `
      <button ${disabled} role="button" type="button"
        class="button__201d5 lookFilled__201d5 colorPrimary__201d5 sizeSmall__201d5 grow__201d5">
        <div class="contents__201d5">
          <div class="content__57f77" aria-hidden="false">
            ${emoji}
            <div class="label__57f77">${esc(label)}</div>
          </div>
        </div>
      </button>
    `;
  }

  return "";
}

export function renderAllComponents(components: any[], payload: TranscriptPayload, opts?: RenderOptions): string {
  if (!components?.length) return "";
  return components.map((c) => renderV2Component(c, payload, opts)).join("");
}
