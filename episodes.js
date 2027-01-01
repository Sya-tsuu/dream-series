// 只填已公开的资料。影片链接粘贴到对应的引号内，没上线就留空。
// status 为 "soon" 的条目只保留集号。新增集或更新分享摘要后运行 node build.cjs。
const episodes = [
  {
    id: "01",
    translations: {"ja":{"title":"金河行きの夜行列車","synopsis":"夢の中で夜行列車に乗った。車内放送が、顔中すすだらけの男の隣に座るな、と告げる。幸い、この列車は一列に一席しかない。そう思って窓の方を振り向くまでは。","alt":"雪に覆われた古い家。玄関前には一筋の足跡だけがあり、窓には明かりがともっている。"},"en":{"title":"The Night Train to Jinhe","synopsis":"In a dream, I boarded a night train. An announcement warned me never to sit next to the man with a soot-blackened face. I felt lucky: there was only one seat in each row. Until I turned to look at the window.","alt":"An old snow-covered house, a single trail of footprints, and a light in the window."}},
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
    translations: {"ja":{"title":"第三の手","synopsis":"背後から何かが、そっと二度触れた。振り向こうとしても、動くのは目だけだった。両手の間にあるシーツのしわをじっと見つめる。すると、何本かの指がそれを覆った。","alt":"窓からの光が薄いカーテンを透かし、両手の間のシーツにもう一本の手が現れる。"},"en":{"title":"The Third Hand","synopsis":"Something behind me touched me twice, gently. I wanted to turn around, but only my eyes would move. I stared at a crease in the sheet between my two hands. As I watched, several fingers covered it.","alt":"Window light filters through a sheer curtain as a third hand appears on the sheet between two hands."}},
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
    translations: {"ja":{"title":"明かりはまだともっている","synopsis":"旧正月の大晦日、四人で裏山へ爆竹を鳴らしに行った。戻ると、どの家にも明かりがともり、年越しのごちそうもまだ温かい。なのに誰も親を見つけられない。やがて通りから人の声がした。八を数えたときは足元。七を数えたときには、もう先のマンホールの下から聞こえていた。","alt":"旧正月の大晦日、明るく照らされているのに誰もいない通り。"},"en":{"title":"The Lights Are Still On","synopsis":"On Lunar New Year's Eve, the four of us went up the hill to set off firecrackers. When we came back, every house was lit and the reunion dinners were still warm, yet none of us could find our parents. Then voices finally came from the street. At eight, the voice was beneath my feet. At seven, it was already under the manhole ahead.","alt":"A brightly lit but deserted street on Lunar New Year's Eve."}},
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
