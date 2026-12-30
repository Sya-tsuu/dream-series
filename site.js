(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const id = document.body.dataset.id;
  const home = id ? "index.html" : "";
  const indexURL = home + "#episodes";
  const path = ep => "ep" + ep.id + ".html";
  const isPublic = ep => ep.status === "public";
  const name = ep => isPublic(ep) ? ep.title : "敬请期待";
  const icons = {
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5 15.4 6.5M8.6 13.5l6.8 4"/>',
    arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    prev: '<path d="m15 5-7 7 7 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    external: '<path d="M5 19 19 5M6 5h13v13"/>',
    up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
    close: '<path d="M5 5l14 14M5 19 19 5"/>',
    lock: '<rect x="4.5" y="10" width="15" height="11" rx="2"/><path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 14v3"/>',
    poster: '<rect x="5" y="2" width="14" height="20" rx="1"/><circle cx="10" cy="8" r="1.5"/><path d="m5 18 5-5 3 3 3-4 3 4"/>',
    play: '<path d="M6 3v18l14-9Z" fill="currentColor"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/>'
  };
  const icon = key => '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[key] + '</svg>';
  const button = (cls, key, label, action) => {
    const b = make("button", cls);
    b.type = "button";
    b.innerHTML = icon(key);
    b.append(label);
    b.addEventListener("click", action);
    return b;
  };
  $("header").innerHTML = `
    <div class="bar wrap">
      <a class="brand" href="${home || '#top'}" aria-label="梦系列首页"><img alt="" src="assets/eye.svg" width="42" height="32">梦系列</a>
      <nav aria-label="主导航">
        <a class="nav-home" href="${home || '#top'}">首页</a>
        <a class="nav-episodes" href="${indexURL}">剧集索引</a>
        <button class="about" type="button">关于系列</button>
        <button class="share" type="button" aria-label="分享此页" title="分享此页">${icon('share')}<span>分享</span></button>
      </nav>
    </div>`;
  $("footer").innerHTML = `<div class="wrap foot"><span>© 车通 <b>·</b> 梦系列</span><a href="#top">回到顶部 ${icon('up')}</a></div>`;
  function updateNav() {
    const active = id || location.hash === "#episodes" ? ".nav-episodes" : ".nav-home";
    document.querySelectorAll("nav a").forEach(link => link.removeAttribute("aria-current"));
    $(active).setAttribute("aria-current", id ? "true" : "location");
  }
  updateNav();
  window.addEventListener("hashchange", updateNav);
  const dialog = make("dialog");
  const close = button("close", "close", "", () => dialog.close());
  close.setAttribute("aria-label", "关闭");
  document.body.append(dialog);
  dialog.addEventListener("click", e => {
    if (e.target === dialog) dialog.close();
  });
  function modal(kind, title, ...children) {
    dialog.className = kind;
    dialog.setAttribute("aria-label", title);
    const inside = make("div", "inside");
    inside.append(close, ...children);
    dialog.replaceChildren(inside);
    dialog.showModal();
  }
  $(".about").onclick = () => {
    const art = make("img", "about-art");
    art.src = "assets/rain.webp";
    art.alt = "";
    modal("about-box", "关于系列", art, make("h2", "", "关于《梦系列》"),
      make("p", "", "《梦系列》是车通创作的心理惊悚短片集。每一集都从一场梦开始，可以单独观看。"),
      make("p", "", "一趟夜车，一道床单上的褶儿。梦里最让人不安的，往往是那些再熟悉不过的东西。"));
  };
  function share() {
    const url = location.protocol === "file:"
      ? "https://sya-tsuu.github.io/dream-series/" + (id ? "ep" + id + ".html" : "")
      : new URL(id ? "ep" + id + ".html" : "./", location.href).href;
    const input = make("input");
    input.type = "text";
    input.readOnly = true;
    input.value = url;
    input.setAttribute("aria-label", "分享地址");
    input.onclick = () => input.select();
    const hint = make("p", "hint");
    hint.role = "status";
    const copy = button("primary", "copy", "复制链接", async () => {
      try {
        await navigator.clipboard.writeText(url);
        hint.textContent = "已复制链接";
      } catch {
        input.focus();
        input.select();
        hint.textContent = "请复制选中的链接";
      }
    });
    modal("share-box", "分享此页", make("h2", "", id ? "分享本集" : "分享系列"),
      make("p", "", document.title), input, copy, hint);
  }
  $(".share").onclick = share;

  function cover(ep, cls, index) {
    const img = make("img", cls);
    img.src = ep.thumb;
    img.alt = ep.alt || name(ep);
    img.width = 1600;
    img.height = 1200;
    if (index > 2) img.loading = "lazy";
    return img;
  }

  function drawIndex() {
    episodes.forEach((ep, i) => {
      const live = isPublic(ep);
      const card = make("a", live ? "card" : "card future");
      card.href = path(ep);
      card.setAttribute("aria-label", "第" + ep.id + "集 " + name(ep));
      const frame = make("div", "frame");
      if (live) {
        frame.append(cover(ep, "", i));
        if (ep.duration) frame.append(make("span", "duration", ep.duration));
      } else {
        const pending = make("span", "pending");
        pending.innerHTML = icon("lock") + "敬请期待";
        frame.append(pending);
      }
      const caption = make("div", "caption");
      const row = make("div", "row");
      row.append(make("span", "number", "第 " + ep.id + " 集"), make("h3", "", name(ep)));
      row.insertAdjacentHTML("beforeend", icon("arrow"));
      caption.append(row);
      if (live) caption.append(make("p", "", ep.synopsis));
      card.append(frame, caption);
      $("#cards").append(card);
    });
    const views = document.querySelectorAll("[data-view]");
    for (const b of views) {
      b.onclick = () => {
        $("#cards").className = b.dataset.view;
        views.forEach(v => v.setAttribute("aria-pressed", String(v === b)));
      };
    }
  }

  function watch(ep, stage) {
    const actions = make("div", "actions");
    const { links, embedUrl } = window.DreamPlatforms.resolve(ep);
    if (embedUrl) {
      const play = button("primary", "play", "播放正片", () => {
        const player = make("iframe");
        player.src = embedUrl + "?autoplay=1";
        player.title = "YouTube · " + ep.title;
        player.referrerPolicy = "strict-origin-when-cross-origin";
        player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        player.allowFullscreen = true;
        stage.replaceChildren(player);
        stage.classList.add("playing");
        stage.scrollIntoView({ block: "nearest" });
        player.focus();
        play.remove();
      });
      actions.append(play);
    }
    for (const link of links) {
      const a = make("a", link.label === "抖音" ? "primary" : "platform", link.label === "抖音" ? "抖音观看" : link.label);
      a.href = link.url;
      a.rel = "noopener noreferrer";
      a.target = "_blank";
      a.insertAdjacentHTML("beforeend", icon("external"));
      if (link.label === "抖音") actions.prepend(a);
      else actions.append(a);
    }
    if (!actions.childElementCount) {
      const status = make("p", "unavailable");
      status.innerHTML = icon("clock") + "即将上线";
      actions.append(status);
    }
    return actions;
  }

  function episodeLink(ep, backward) {
    const a = make("a", backward ? "prev" : "next");
    if (ep) {
      a.href = path(ep);
      a.textContent = (backward ? "上一集" : "下一集") + " · " + name(ep);
    } else {
      a.href = indexURL;
      a.textContent = "剧集索引";
    }
    a.insertAdjacentHTML(backward ? "afterbegin" : "beforeend", icon(backward ? "prev" : "next"));
    return a;
  }
  function drawDetail() {
    const main = $("main");
    const order = episodes.findIndex(ep => ep.id === id);
    const ep = episodes[order];
    const back = make("a", "back", "剧集索引");
    back.href = indexURL;
    back.insertAdjacentHTML("afterbegin", icon("prev"));
    main.append(back);
    if (!ep) {
      main.append(make("h1", "", "此集尚未公开"));
      return;
    }
    const feature = make("article", isPublic(ep) ? "feature" : "feature soon");
    const info = make("div", "info");
    const meta = make("p", "eyebrow", "第 " + id + " 集");
    if (isPublic(ep) && ep.duration) {
      meta.append(make("i"), make("span", "", ep.duration));
    }
    info.append(meta, make("h1", "", name(ep)));
    if (isPublic(ep)) {
      const stage = make("div", "stage");
      stage.append(cover(ep));
      feature.append(stage);
      info.append(make("p", "synopsis", ep.synopsis), watch(ep, stage));
      const extras = make("div", "extras");
      if (ep.poster) {
        extras.append(button("text-btn", "poster", "竖版海报", () => {
          const poster = make("img");
          poster.src = ep.poster;
          poster.alt = ep.title + " · 竖版海报";
          modal("poster-box", poster.alt, poster);
        }));
      }
      extras.append(button("text-btn", "share", "分享本集", share));
      info.append(extras);
    }
    feature.append(info);
    const step = make("nav", "step");
    step.setAttribute("aria-label", "分集导航");
    step.append(episodeLink(episodes[order - 1], true), episodeLink(episodes[order + 1], false));
    main.append(feature, step);
  }

  if (id) drawDetail();
  else drawIndex();
})();
