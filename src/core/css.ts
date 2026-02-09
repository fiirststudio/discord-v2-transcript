export const CSS_DISCORD_LIKE = `
:root{
  --bg:#313338; --card:#2b2d31; --card2:#1e1f22; --text:#dbdee1; --muted:#949ba4; --border:rgba(255,255,255,.06);
  --codebg:#1e1f22; --codeborder:rgba(255,255,255,.08);
  --button-bg: rgba(88,101,242,1); --button-hover: rgba(71,82,196,1);
  --font: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif;
  --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  --__accent-color: rgb(255,0,0);
}
*{box-sizing:border-box}
body{background:var(--bg);color:var(--text);font-family:var(--font);margin:0}
.wrap{max-width:760px;margin:0 auto;padding:24px}

.header{display:flex;align-items:center;gap:12px;margin-bottom:18px;border-bottom:1px solid rgba(255,255,255,.08);padding-bottom:14px}
.header img{width:48px;height:48px;border-radius:10px}
.muted{color:var(--muted)}

.msg{display:flex;gap:12px;padding:12px;border-radius:8px;background:var(--card);margin-bottom:10px;border:1px solid var(--border)}
.avatar{width:38px;height:38px;border-radius:999px}
.body{flex:1;min-width:0}
.head{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.username{font-weight:700;font-size:13px}
.timestamp{color:var(--muted);font-size:12px}
.content{white-space:pre-wrap;word-break:break-word;margin-bottom:6px;font-size:13px;line-height:1.35}

.embed{background:#1e1f22;border-left:4px solid #2f3136;padding:10px;border-radius:6px;margin:8px 0;max-width:520px}
.embed-title{font-weight:700;font-size:14px;margin-bottom:6px}
.embed-desc{font-size:13px;color:#d1d5db;line-height:1.35}

.container__60fa3{background:var(--card);border:1px solid var(--border);border-left:4px solid var(--__accent-color);border-radius:6px;padding:8px 8px 6px;max-width:680px;margin-top:6px}
.section_c3d3d9{margin-bottom:6px}
.children_c3d3d9{display:flex;gap:8px;align-items:flex-start;justify-content:flex-start}
.textChildren_c3d3d9{min-width:0;flex:1}

.markup__75297{font-size:12.8px;line-height:1.25}
.md-h2{margin:0 0 3px 0;font-size:13.5px;font-weight:600;display:flex;align-items:center;gap:6px}
.md-p{margin:0}

img.emoji{width:16px;height:16px;vertical-align:middle;border-radius:4px}
.mention.wrapper_f61d60{color:#c9cdfb;background:rgba(88,101,242,.18);border-radius:4px;padding:0 4px;font-weight:600}

.blockquoteContainer__75297{margin-top:3px;display:flex;gap:6px;align-items:stretch}
.blockquoteDivider__75297{width:3px;border-radius:4px;background:rgba(255,255,255,.12)}
blockquote{margin:0;padding:5px 7px;background:rgba(30,31,34,.55);border:1px solid rgba(255,255,255,.06);border-radius:6px}

.accessory_c3d3d9{flex:0 0 auto;margin-left:auto}
.imgContainer__8f9ad{width:80px;height:80px;border-radius:6px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:rgba(0,0,0,.15)}
.img__8f9ad{width:100%;height:100%;object-fit:cover;display:block}

.divider__1fcac{height:1px;background:rgba(255,255,255,.08);margin:6px 0}
.codeContainer__75297{background:var(--codebg);border:1px solid var(--codeborder);border-radius:6px;padding:6px 8px;margin-top:6px}
code.hljs{font-family:var(--mono);font-size:12px;color:var(--text)}

.container__1647d{margin-top:10px}
.children__1647d{display:flex;gap:6px;flex-wrap:wrap}
.button__201d5{border:none;border-radius:3px;padding:0;background:transparent}
.lookFilled__201d5 .contents__201d5{background:var(--button-bg);border-radius:3px;min-height:28px;padding:0 10px;display:flex;align-items:center;justify-content:center;cursor:default;transition:background .12s ease}
.lookFilled__201d5 .contents__201d5:hover{background:var(--button-hover)}
.content__57f77{display:inline-flex;align-items:center;gap:8px}
.textEmoji__57f77{width:15px;height:15px;border-radius:4px}
.label__57f77{color:#fff;font-size:12px;font-weight:600}
button[disabled] .contents__201d5{opacity:.6;cursor:not-allowed}

.atts{margin-top:10px;display:flex;gap:8px;flex-wrap:wrap}
.atts a{color:#58a6ff;text-decoration:none;font-size:13px;background:rgba(255,255,255,.04);padding:4px 8px;border-radius:6px;border:1px solid var(--border)}
.atts a:hover{background:rgba(255,255,255,.06)}
`;

