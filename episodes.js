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
    youtube: "https://youtu.be/gjDr6RQMDps",
    douyin: "https://v.douyin.com/M9djAVURQ7o/",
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
    youtube: "https://youtu.be/r-R_JWqsvgo",
    douyin: "https://v.douyin.com/_P5CJPuw03A/",
    other: [],
    embedUrl: ""
  },
  {
    id: "03",
    title: "灯还亮着",
    synopsis: "除夕夜，我们四个上后山放炮，回来一看，家家户户灯火通明，年夜饭都还热着，可谁也找不着爸妈。后来，街上终于有人声了。数到八的时候，还在我脚底下。数到七，已经到了前头那块井盖儿底下。",
    thumb: "assets/03-wide.webp",
    poster: "assets/03-tall.webp",
    alt: "除夕夜，灯火通明却空无一人的街道。",
    duration: "05:50",
    status: "public",
    youtube: "https://youtu.be/32mju-dwIZ8",
    douyin: "https://v.douyin.com/o7LQaEntg_4/",
    other: [],
    embedUrl: ""
  }
];

if (typeof module !== "undefined") module.exports = episodes;
