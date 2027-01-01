# 梦系列

车通的心理惊悚短片集。[打开网站](https://sya-tsuu.github.io/dream-series/) · [金河夜车](https://sya-tsuu.github.io/dream-series/ep01.html) · [第三只手](https://sya-tsuu.github.io/dream-series/ep02.html) · [灯还亮着](https://sya-tsuu.github.io/dream-series/ep03.html)

## 影片上线时

只改 [episodes.js](episodes.js)。找到对应集号，把公开的 HTTPS 观看地址粘贴在双引号之间。每集可同时保留多个观看平台。抖音为首选观看入口，YouTube 为备用。没有可用链接的正片页会显示「即将上线」。

| 字段 | 填法 |
| --- | --- |
| `youtube` | 粘贴 YouTube 的标准观看页。确认影片允许嵌入后，使用含单个 `v` 参数的 `/watch` 地址。访客点击播放才加载官方隐私增强播放器。短链、Shorts、直播和片段地址仅作外链。 |
| `douyin` | 抖音公开作品地址或分享短链，只粘贴网址。访客在新窗口打开原链接。 |
| `other` | 默认 `[]`。每个平台写成 `{ label: "平台名", url: "" }` 放进数组，多个对象之间用英文逗号。若禁止嵌入，把 YouTube 观看页放在这里并清空另两个 YouTube 相关字段。 |
| `embedUrl` | 可留空。仅填写已验证的 YouTube 官方嵌入地址，路径为 `/embed/视频ID`。它优先于标准观看页推导的播放器，两个地址应指向同一视频。 |

链接必须能在未登录时公开打开。整个配置文件都是公开源码，即使页面隐藏了某一项，也不能把保密资料、登录信息、签名链接或未公开内容写进去。播放效果请在已发布的 HTTPS 页面上验证，双击本地文件时播放器可能受来源限制。

## 更新剧集

1. 本地双击 `index.html` 可以直接看首页。分集入口是 `ep01.html` 等独立文件。准备新增一集时，复制 `episodes.js` 中一条完整的公开记录，按显示顺序加入数组。集号 `id` 使用不重复的数字字符串，至少两位，保留前导零。
2. 填写已获准发布的 `title`、`synopsis`、`duration`（分:秒）和图片描述 `alt`。把去除元数据的宣传图存为 `assets/集号-wide.webp` 和 `assets/集号-tall.webp`，分别填入 `thumb` 和 `poster`。没有竖版图可删除 `poster` 字段。将 `status` 设为 `"public"`，清空上一集的所有观看地址。
3. 只预留入口时，整条记录仅写 `{ id: "04", status: "soon" }`。资料获准公开后，在原位置替换这条记录，沿用同一集号和网址。
4. 在网站仓库内用 Node.js 执行 `node build.cjs`，生成分集 HTML 和分享摘要，无需安装依赖。仅改观看链接可跳过。新增页面和封面要在 `.gitignore` 按现有格式逐项放行。双击首页检查卡片和目标页。
5. 如迁移域名，更新 `build.cjs`、`site.js`、`index.html` 中的公开站点地址，并重新生成页面。

## 重新发布

- 仅改链接时，也可以在 GitHub 的 `main` 分支上编辑 `episodes.js` 并提交保存。本地继续编辑前先同步。
- 使用本地 Git 时，先在此网站仓库内执行 `git pull --ff-only`。修改后按文件名明确暂存。以下命令适用于只更新链接的情况。

```sh
git add -- episodes.js
git status --short
git diff --cached --stat
git diff --cached
git ls-files
git commit -m "更新公开观看链接"
git push origin main
```

新增剧集时也要暂存对应的 HTML、公开封面和更新后的 `.gitignore`。提交前逐项核对改动与文件大小。仓库只收录静态网站代码、公开宣传图、短介绍和公开链接。影片由作者在外部平台发布。

发布源为 GitHub 仓库 Settings → Pages → Deploy from a branch → `main` → `/(root)`。推送后在 Actions 中查看 Pages 部署结果。完成后打开首页、分集链接并刷新，分别在手机和电脑检查显示与播放。

[GitHub Pages 发布说明](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [YouTube 官方嵌入说明](https://support.google.com/youtube/answer/171780?hl=zh-Hans)

## 中日英本地化

新增已经公开的剧集时，在 `episodes.js` 对应条目的 `translations` 对象中维护 `ja`、`en` 两组 `title`、`synopsis`、`alt` 字段。中文保留在原字段；缺少译文时显示原文。运行 `node build.cjs` 生成新剧集页面，页面自动使用共享 `site.js` 的语言开关。海报和外部视频本身不会因切换网页语言而改变。
