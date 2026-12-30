// 为每一集生成独立入口和分享预览信息。仅依赖 Node.js 内置模块。
const fs = require("node:fs");
const path = require("node:path");
const episodes = require("./episodes.js");
const base = "https://sya-tsuu.github.io/dream-series/";
const escapeHTML = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const ids = new Set();
const pages = episodes.map(ep => {
  if (typeof ep.id !== 'string' || !/^\d{2,}$/.test(ep.id) || ids.has(ep.id)) throw Error("请检查集号 " + ep.id);
  ids.add(ep.id);
  const soon = ep.status === "soon";
  if (soon && Object.keys(ep).some(k => !["id","status"].includes(k))) {
    throw Error("预告条目只能包含 id 和 status");
  }
  if (!soon) {
    if (ep.status !== "public" || !ep.title || !ep.synopsis || !ep.thumb) throw Error("资料不完整 " + ep.id);
    for (const item of [ep.thumb, ep.poster].filter(Boolean)) {
      if (!/^assets\/\d+-(wide|tall)\.webp$/.test(item) || !fs.existsSync(path.join(__dirname, item))) throw Error("请检查封面 " + item);
    }
  }
  const name = soon ? "敬请期待" : escapeHTML(ep.title);
  const title = `梦系列 · 第${ep.id}集 · ${name}`;
  const summary = soon ? "敬请期待" : escapeHTML(ep.synopsis);
  return [`ep${ep.id}.html`, `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#090d10">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${title}</title>
  <meta name="description" content="${summary}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${summary}">
  <meta property="og:image" content="${base}${soon ? "assets/rain.webp" : ep.thumb}">
  <link rel="icon" href="assets/eye.svg">
  <link rel="stylesheet" href="style.css">
  <script defer src="episodes.js"></script>
  <script defer src="platforms.js"></script>
  <script defer src="site.js"></script>
</head>
<body id="top" data-id="${ep.id}">
  <header></header>
  <main class="detail wrap">
    <noscript><h1>${title}</h1><p>${summary}</p><a href="index.html#episodes">返回剧集索引</a></noscript>
  </main>
  <footer></footer>
</body>
</html>
`];
});
for (const [filename, html] of pages) fs.writeFileSync(path.join(__dirname, filename), html);
console.log("已生成", pages.map(p => p[0]).join("、"));
