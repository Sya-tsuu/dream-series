(() => {
  "use strict";

  const youtube = new Set(["youtube.com", "www.youtube.com", "m.youtube.com"]);
  const players = new Set(["www.youtube.com", "www.youtube-nocookie.com"]);
  const videoId = /^[A-Za-z0-9_-]{11}$/;

  // 只解析公开 HTTPS 地址，不发请求，也不跟随短链重定向。
  function publicUrl(value) {
    if (typeof value !== "string") return null;
    const text = value.trim();
    if (!/^https:\/\/[^/]/i.test(text) || /[\s\\\x00-\x1f\x7f]/.test(text)) return null;
    try {
      const url = new URL(text);
      if (url.username || url.password || url.port) return null;
      if (!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]+$/.test(url.hostname)) return null;
      if (/\.(localhost|local|internal|lan|home|invalid|onion)$/.test(url.hostname)) return null;
      for (const key of [...url.searchParams.keys(), ...new URLSearchParams(url.hash.slice(1)).keys()]) {
        if (/^(?:access_token|token|password|api[_-]?key|signature|x-amz-signature)$/i.test(key)) return null;
      }
      return url;
    } catch {
      return null;
    }
  }

  function resolve(episode) {
    const links = [];
    const seen = new Set();
    function add(label, value) {
      const url = publicUrl(value);
      if (!url || seen.has(url.href) || typeof label !== "string" || !label.trim()) return;
      seen.add(url.href);
      links.push({ label: label.trim(), url: value.trim() });
    }

    const yt = publicUrl(episode?.youtube);
    let id = "";
    if (yt && youtube.has(yt.hostname) && yt.pathname === "/watch") {
      const ids = yt.searchParams.getAll("v");
      if (ids.length === 1 && videoId.test(ids[0])) {
        id = ids[0];
        add("YouTube", episode.youtube);
      }
    } else if (yt && ((yt.hostname === "youtu.be" && yt.pathname !== "/") ||
      (youtube.has(yt.hostname) && /^\/(shorts|live|clip)\/[^/]+/.test(yt.pathname)))) {
      add("YouTube", episode.youtube);
    }
    const dy = publicUrl(episode?.douyin);
    if (dy && /(^|\.)douyin\.com$/.test(dy.hostname) && dy.pathname !== "/") {
      add("抖音", episode.douyin);
    }
    if (Array.isArray(episode?.other)) {
      for (const link of episode.other) add(link?.label, link?.url);
    }

    // 手动填写的官方 iframe 只取视频 ID，忽略追踪、自动播放等参数。
    const player = publicUrl(episode?.embedUrl);
    if (player && players.has(player.hostname)) {
      const match = player.pathname.match(/^\/embed\/([A-Za-z0-9_-]{11})\/?$/);
      if (match) id = match[1];
    }
    const embedUrl = id ? "https://www.youtube-nocookie.com/embed/" + id : "";
    return { links, embedUrl };
  }

  window.DreamPlatforms = { resolve };
})();
