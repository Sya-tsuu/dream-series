// 只填已公开的资料。影片链接粘贴到对应的引号内，没上线就留空。
// status 为 "soon" 的条目只保留集号。新增集或更新分享摘要后运行 node build.cjs。
const episodes = [
  {
    id: "01",
    title: "金河夜车",
    synopsis: "我在梦里上了一趟夜车。广播说，千万别跟那个满脸煤灰的男人坐一块儿。我还挺庆幸，这车一排就一个座儿。直到我扭头看了一眼车窗。",
    thumb: "assets/01-wide.webp",
    poster: "assets/01-tall.webp",
    alt: "雪覆盖着老屋，门前只有一行脚印，窗里亮着灯。",
    duration: "03:45",
    status: "public",
    youtube: "",
    douyin: "",
    other: [],
    embedUrl: ""
  },
  {
    id: "02",
    title: "第三只手",
    synopsis: "背后有东西轻轻碰了我两下。我想回头，可浑身上下就眼珠子能动。我盯着两只手中间那道床单褶儿。盯着盯着，几根手指头把它挡住了。",
    thumb: "assets/02-wide.webp",
    poster: "assets/02-tall.webp",
    alt: "窗光透过纱帐，两只手之间的床单上又出现了一只手。",
    duration: "04:48",
    status: "public",
    youtube: "",
    douyin: "",
    other: [],
    embedUrl: ""
  },
  { id: "03", status: "soon" }
];

if (typeof module !== "undefined") module.exports = episodes;
