(() => {
  "use strict";
  const locales = {"zh-CN":0, ja:1, en:2};
  let savedLang;
  try { savedLang = localStorage.getItem("dream-series-language"); } catch {}
  const requested = new URLSearchParams(location.search).get("lang");
  const lang = Object.hasOwn(locales, requested) ? requested : Object.hasOwn(locales, savedLang) ? savedLang : "zh-CN";
  try { localStorage.setItem("dream-series-language", lang); } catch {}
  document.documentElement.lang = lang;
  const dictionary = {
  "原创主题曲预告": ["オリジナル主題歌予告", "Original theme song · Coming soon"],
  "醒来不算结案": ["目覚めても、事件は終わらない", "Waking Up Won’t Close the Case"],
  "车通": ["車通", "Che Tong"],
  "梦里，女声在吟唱。梦外，男声用说唱追查她留下的线索。直到副歌，两道声音才第一次相遇。": [
    "夢の中で、女性の歌声が響く。夢の外では、男がラップで彼女の残した手がかりをたどる。サビで初めて、二人の声が重なる。",
    "She sings in a dream. Awake, he follows her clues one rap verse at a time. Their voices meet for the first time in the chorus."
  ],
  "敬请期待": [
    "近日公開",
    "Coming soon"
  ],
  "梦系列": [
    "夢シリーズ",
    "Dream Series"
  ],
  "梦系列首页": [
    "夢シリーズのホーム",
    "Dream Series home"
  ],
  "主导航": [
    "メインナビゲーション",
    "Main navigation"
  ],
  "首页": [
    "ホーム",
    "Home"
  ],
  "剧集索引": [
    "エピソード一覧",
    "Episodes"
  ],
  "关于系列": [
    "シリーズについて",
    "About"
  ],
  "分享此页": [
    "このページを共有",
    "Share this page"
  ],
  "分享": [
    "共有",
    "Share"
  ],
  "回到顶部": [
    "ページの先頭へ",
    "Back to top"
  ],
  "关闭": [
    "閉じる",
    "Close"
  ],
  "关于《梦系列》": [
    "『夢シリーズ』について",
    "About Dream Series"
  ],
  "《梦系列》是车通创作的心理惊悚短片集。每一集都从一场梦开始，可以单独观看。": [
    "『夢シリーズ』は車通による心理スリラー短編シリーズ。すべてのエピソードは一つの夢から始まり、それぞれ独立した作品として楽しめます。",
    "Dream Series is a collection of psychological thriller shorts by Che Tong. Each episode begins with a dream and can be watched on its own."
  ],
  "一趟夜车，一道床单上的褶儿。梦里最让人不安的，往往是那些再熟悉不过的东西。": [
    "夜行列車、シーツのしわ一つ。夢の中で最も不気味なのは、見慣れたはずのものかもしれません。",
    "A night train, a crease in a bedsheet. In dreams, the most unsettling things are often the ones we know best."
  ],
  "分享地址": [
    "共有リンク",
    "Share URL"
  ],
  "复制链接": [
    "リンクをコピー",
    "Copy link"
  ],
  "已复制链接": [
    "リンクをコピーしました",
    "Link copied"
  ],
  "请复制选中的链接": [
    "選択したリンクをコピーしてください",
    "Please copy the selected link"
  ],
  "分享本集": [
    "この話を共有",
    "Share episode"
  ],
  "分享系列": [
    "シリーズを共有",
    "Share series"
  ],
  "播放正片": [
    "本編を再生",
    "Play episode"
  ],
  "抖音观看": [
    "抖音で視聴",
    "Watch on Douyin"
  ],
  "即将上线": [
    "近日公開",
    "Coming soon"
  ],
  "上一集": [
    "前の話",
    "Previous"
  ],
  "下一集": [
    "次の話",
    "Next"
  ],
  "此集尚未公开": [
    "このエピソードはまだ公開されていません",
    "This episode has not been released"
  ],
  "竖版海报": [
    "縦型ポスター",
    "Portrait poster"
  ],
  "分集导航": [
    "エピソードナビゲーション",
    "Episode navigation"
  ],
  "心理惊悚短片集": [
    "心理スリラー短編集",
    "Psychological thriller shorts"
  ],
  "醒来之后，你怎么知道自己不在另一个梦里？": [
    "目が覚めたとき、そこがまた別の夢ではないと、どうして分かる？",
    "When you wake up, how do you know you're not in another dream?"
  ],
  "浏览剧集": [
    "エピソードを見る",
    "Browse episodes"
  ],
  "剧集布局": [
    "表示形式",
    "Episode layout"
  ],
  "封面视图": [
    "サムネイル表示",
    "Cover view"
  ],
  "列表视图": [
    "リスト表示",
    "List view"
  ],
  "语言": [
    "言語",
    "Language"
  ],
  "车通的心理惊悚短片集": [
    "車通の心理スリラー短編集",
    "Psychological thriller shorts by Che Tong"
  ],
  "车通的心理惊悚短片集《梦系列》。从金河的雪夜到枕边的第三只手，每一集都是一场独立的梦。": [
    "車通の心理スリラー短編集『夢シリーズ』。金河の雪の夜から枕元の第三の手まで、すべての話は独立した夢です。",
    "Dream Series, psychological thriller shorts by Che Tong. From a snowy night in Jinhe to a third hand beside the pillow, each episode is a standalone dream."
  ]
};
  const t = zh => lang === "zh-CN" ? zh : dictionary[zh]?.[locales[lang]-1] || zh;
  const localized = (ep, key) => ep.translations?.[lang]?.[key] || ep[key];
  const episodeNumber = id => lang === "ja" ? "第" + id + "話" : lang === "en" ? "EP " + id : "第 " + id + " 集";
  function setLang(next) {
    if (next === lang) return;
    try { localStorage.setItem("dream-series-language", next); } catch {}
    const url = new URL(location.href); url.searchParams.set("lang", next); location.assign(url.href);
  }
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
  const name = ep => isPublic(ep) ? localized(ep, "title") : t("敬请期待");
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
      <a class="brand" href="${home || '#top'}" aria-label="${t('梦系列首页')}"><img alt="" src="assets/eye.svg" width="42" height="32">${t('梦系列')}</a>
      <nav aria-label="${t('主导航')}">
        <a class="nav-home" href="${home || '#top'}">${t('首页')}</a>
        <a class="nav-episodes" href="${indexURL}">${t('剧集索引')}</a>
        <button class="about" type="button">${t('关于系列')}</button>
        <button class="share" type="button" aria-label="${t('分享此页')}" title="${t('分享此页')}">${icon('share')}<span>${t('分享')}</span></button>
      </nav>
      <div class="languages" role="group" aria-label="${t('语言')}">${[['zh-CN','中文'],['ja','日本語'],['en','English']].map(([code,label])=>`<button type="button" lang="${code}" data-lang="${code}" aria-pressed="${lang===code}">${label}</button>`).join('')}</div>
    </div>`;
  document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
  $("footer").innerHTML = `<div class="wrap foot"><span>© 车通 <b>·</b> ${t('梦系列')}</span><a href="#top">${t('回到顶部')} ${icon('up')}</a></div>`;
  function updateNav() {
    const active = id || location.hash === "#episodes" ? ".nav-episodes" : ".nav-home";
    document.querySelectorAll("nav a").forEach(link => link.removeAttribute("aria-current"));
    $(active).setAttribute("aria-current", id ? "true" : "location");
  }
  updateNav();
  window.addEventListener("hashchange", updateNav);
  const dialog = make("dialog");
  const close = button("close", "close", "", () => dialog.close());
  close.setAttribute("aria-label", t("关闭"));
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
    modal("about-box", t("关于系列"), art, make("h2", "", t("关于《梦系列》")),
      make("p", "", t("《梦系列》是车通创作的心理惊悚短片集。每一集都从一场梦开始，可以单独观看。")),
      make("p", "", t("一趟夜车，一道床单上的褶儿。梦里最让人不安的，往往是那些再熟悉不过的东西。")));
  };
  function share() {
    const shareUrl = location.protocol === "file:"
      ? "https://sya-tsuu.github.io/dream-series/" + (id ? "ep" + id + ".html" : "")
      : new URL(id ? "ep" + id + ".html" : "./", location.href).href;
    const urlObj = new URL(shareUrl); if (lang !== "zh-CN") urlObj.searchParams.set("lang", lang); const url = urlObj.href;
    const input = make("input");
    input.type = "text";
    input.readOnly = true;
    input.value = url;
    input.setAttribute("aria-label", t("分享地址"));
    input.onclick = () => input.select();
    const hint = make("p", "hint");
    hint.role = "status";
    const copy = button("primary", "copy", t("复制链接"), async () => {
      try {
        await navigator.clipboard.writeText(url);
        hint.textContent = t("已复制链接");
      } catch {
        input.focus();
        input.select();
        hint.textContent = t("请复制选中的链接");
      }
    });
    modal("share-box", t("分享此页"), make("h2", "", id ? t("分享本集") : t("分享系列")),
      make("p", "", document.title), input, copy, hint);
  }
  $(".share").onclick = share;

  function cover(ep, cls, index) {
    const img = make("img", cls);
    img.src = ep.thumb;
    img.alt = localized(ep, "alt") || name(ep);
    img.width = 1600;
    img.height = 1200;
    if (index > 2) img.loading = "lazy";
    return img;
  }

  function drawIndex() {
    document.querySelectorAll(".song-copy > *").forEach(el => {
      el.textContent = t(el.textContent);
    });
    episodes.forEach((ep, i) => {
      const live = isPublic(ep);
      const card = make("a", live ? "card" : "card future");
      card.href = path(ep);
      card.setAttribute("aria-label", episodeNumber(ep.id) + " " + name(ep));
      const frame = make("div", "frame");
      if (live) {
        frame.append(cover(ep, "", i));
        const { links, embedUrl } = window.DreamPlatforms.resolve(ep);
        if (!links.length && !embedUrl) {
          frame.append(make("span", "release-label", t("即将上线")));
          card.setAttribute("aria-label", card.getAttribute("aria-label") + " · " + t("即将上线"));
        }
        if (ep.duration) frame.append(make("span", "duration", ep.duration));
      } else {
        const pending = make("span", "pending");
        pending.innerHTML = icon("lock") + t("敬请期待");
        frame.append(pending);
      }
      const caption = make("div", "caption");
      const row = make("div", "row");
      row.append(make("span", "number", episodeNumber(ep.id)), make("h3", "", name(ep)));
      row.insertAdjacentHTML("beforeend", icon("arrow"));
      caption.append(row);
      if (live) {
        if (ep.hook) caption.append(make("p", "episode-hook", localized(ep, "hook")));
        caption.append(make("p", "", localized(ep, "synopsis")));
      }
      card.append(frame, caption);
      $("#cards").append(card);
    });
    const views = document.querySelectorAll("[data-view]");
    let savedView;
    try { savedView = localStorage.getItem("dream-series-view"); } catch {}
    if (savedView === "list" || savedView === "grid") {
      $("#cards").className = savedView;
      views.forEach(v => v.setAttribute("aria-pressed", String(v.dataset.view === savedView)));
    }
    for (const b of views) {
      b.onclick = () => {
        $("#cards").className = b.dataset.view;
        try { localStorage.setItem("dream-series-view", b.dataset.view); } catch {}
        views.forEach(v => v.setAttribute("aria-pressed", String(v === b)));
      };
    }
  }

  function watch(ep, stage) {
    const actions = make("div", "actions");
    const { links, embedUrl } = window.DreamPlatforms.resolve(ep);
    if (embedUrl) {
      const play = button("primary", "play", t("播放正片"), () => {
        const player = make("iframe");
        player.src = embedUrl + "?autoplay=1";
        player.title = "YouTube · " + localized(ep, "title");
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
      const a = make("a", link.label === "抖音" ? "primary" : "platform", link.label === "抖音" ? t("抖音观看") : link.label);
      a.href = link.url;
      a.rel = "noopener noreferrer";
      a.target = "_blank";
      a.insertAdjacentHTML("beforeend", icon("external"));
      if (link.label === "抖音") actions.prepend(a);
      else actions.append(a);
    }
    if (!actions.childElementCount) {
      const status = make("p", "unavailable");
      status.innerHTML = icon("clock") + t("即将上线");
      actions.append(status);
    }
    return actions;
  }

  function episodeLink(ep, backward) {
    const a = make("a", backward ? "prev" : "next");
    if (ep) {
      a.href = path(ep);
      a.textContent = (backward ? t("上一集") : t("下一集")) + " · " + name(ep);
    } else {
      a.href = indexURL;
      a.textContent = t("剧集索引");
    }
    a.insertAdjacentHTML(backward ? "afterbegin" : "beforeend", icon(backward ? "prev" : "next"));
    return a;
  }
  function drawDetail() {
    const main = $("main");
    const order = episodes.findIndex(ep => ep.id === id);
    const ep = episodes[order];
    const back = make("a", "back", t("剧集索引"));
    back.href = indexURL;
    back.insertAdjacentHTML("afterbegin", icon("prev"));
    main.append(back);
    if (!ep) {
      main.append(make("h1", "", t("此集尚未公开")));
      return;
    }
    const feature = make("article", isPublic(ep) ? "feature" : "feature soon");
    const info = make("div", "info");
    const meta = make("p", "eyebrow", episodeNumber(id));
    if (isPublic(ep) && ep.duration) {
      meta.append(make("i"), make("span", "", ep.duration));
    }
    info.append(meta, make("h1", "", name(ep)));
    if (isPublic(ep)) {
      const stage = make("div", "stage");
      stage.append(cover(ep));
      feature.append(stage);
      if (ep.hook) info.append(make("p", "episode-hook", localized(ep, "hook")));
      info.append(make("p", "synopsis", localized(ep, "synopsis")), watch(ep, stage));
      const extras = make("div", "extras");
      if (ep.poster) {
        extras.append(button("text-btn", "poster", t("竖版海报"), () => {
          const poster = make("img");
          poster.src = ep.poster;
          poster.alt = localized(ep, "title") + " · " + t("竖版海报");
          modal("poster-box", poster.alt, poster);
        }));
      }
      extras.append(button("text-btn", "share", t("分享本集"), share));
      info.append(extras);
    }
    feature.append(info);
    const step = make("nav", "step");
    step.setAttribute("aria-label", t("分集导航"));
    step.append(episodeLink(episodes[order - 1], true), episodeLink(episodes[order + 1], false));
    main.append(feature, step);
  }

  const pageEp = episodes.find(ep => ep.id === id);
  document.title = pageEp ? t("梦系列") + " · " + episodeNumber(id) + " · " + name(pageEp) : t("梦系列") + " · " + t("车通的心理惊悚短片集");
  const summary = pageEp ? (isPublic(pageEp) ? localized(pageEp, "synopsis") : t("敬请期待")) : t("车通的心理惊悚短片集《梦系列》。从金河的雪夜到枕边的第三只手，每一集都是一场独立的梦。");
  document.querySelector('meta[name="description"]')?.setAttribute("content", summary);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", summary);
  if (!id) {
    const title = $(".intro h1"); title.firstChild.textContent = t("梦系列");
    const eyebrow = $(".intro .eyebrow"); eyebrow.lastChild.textContent = t("心理惊悚短片集");
    $(".tagline").textContent = t("醒来之后，你怎么知道自己不在另一个梦里？");
    $(".intro .primary").firstChild.textContent = t("浏览剧集");
    $("#catalogue-title").textContent = t("剧集索引");
    $(".switch").setAttribute("aria-label", t("剧集布局"));
    for (const b of document.querySelectorAll("[data-view]")) {
      const label = t(b.dataset.view === "grid" ? "封面视图" : "列表视图");
      b.title = label; b.setAttribute("aria-label", label);
    }
  }
  if (id) drawDetail();
  else drawIndex();
  // Preserve language even if browser storage is unavailable.
  document.querySelectorAll("a[href]").forEach(a => {
    const href = a.getAttribute("href");
    if (lang === "zh-CN" || !href || href.startsWith("#") || /^(https?:|mailto:)/i.test(href)) return;
    const url = new URL(href, location.href); url.searchParams.set("lang", lang); a.href = url.href;
  });
})();
