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
  },
  {
    id: "04",
    title: "拆被子",
    hook: "我跟姥姥两个人，他为什么递过来三根雪糕？",
    synopsis: "放暑假那天，我想吃雪糕，没好意思说，就问姥姥热不热。她买了两根，卖雪糕的大爷却冲我身后抬了抬下巴，又递过来一根。回家的路上，隔壁大姨端着盆水，愣愣地看着我俩。她说，刚才你不都跟你姥进去了吗？",
    alt: "阳光透过晾晒的花被面，一双小手伸向被面裂开的地方。",
    translations: {"ja": {"title": "布団をほどく", "hook": "おばあちゃんと僕の二人だけなのに、どうしてアイスが三本？", "synopsis": "夏休みの初日。アイスが食べたいって言い出せなくて、僕はおばあちゃんに「暑くない？」って聞いた。おばあちゃんが二本買うと、アイス屋のおじさんは僕の後ろをあごで指して、もう一本差し出した。帰り道、水を張ったたらいを抱えた隣のおばさんが、僕らをぽかんと見て言った。「あれ、あんた、さっきおばあちゃんと一緒に家に入ったじゃない」", "alt": "日に干した花柄の布団のほころびから光が差し、小さな両手がそこへ伸びている。"}, "en": {"title": "Unpicking the Quilt", "hook": "It was just Grandma and me. Why did he hand us three ice pops?", "synopsis": "On the first day of summer break, I wanted an ice pop but felt too shy to ask. So I asked Grandma if she was hot. She bought two. The vendor nodded at someone behind me and held out a third. On our way home, the lady next door stopped and stared at us, a basin of water in her arms. “Didn’t I just see you go inside with your grandma?”", "alt": "A child reaches toward a slit of sunlight in a floral quilt hanging out to dry."}},
    thumb: "assets/04-wide.webp",
    poster: "assets/04-tall.webp",
    duration: "07:46",
    status: "public",
    youtube: "https://youtu.be/0Lti1qRlgaA",
    douyin: "https://v.douyin.com/fb1B6PLcSIw/",
    other: [],
    embedUrl: ""
  },
  {
    id: "05",
    title: "最后一道题",
    hook: "毕业十几年又梦见考试。我答对的第一题，吓得我没敢写完。",
    synopsis: "第一题问，今早面馆的钥匙挂哪儿了？我写下“左裤鼻”。老师打了个红勾，我往腰上一摸，空了。旁边那小子正低头往自己裤子上别钥匙。我一把按住他的卷子，想看看他到底写了什么。",
    alt: "旧教室里，红笔正给试卷打勾，前排的男生回过头来。",
    translations: {"ja": {"title": "最後の一問", "hook": "卒業して十数年。また試験の夢を見た。一問目に正解したのが怖くて、続きを書けなくなった。", "synopsis": "一問目は「今朝、麺屋の鍵をどこに掛けたか」。僕は「ズボンの左のベルトループ」と書いた。先生が赤いチェックを入れた。腰に手をやると、鍵がない。隣のやつが、うつむいて自分のズボンに鍵をつけていた。僕はとっさにそいつの答案を押さえた。いったい何て書いたんだ？", "alt": "古い教室で答案に赤いチェックが入る。前の席の男子が振り向く。"}, "en": {"title": "The Last Question", "hook": "More than a decade after graduation, I dreamed I was taking another exam. Getting the first answer right scared me too much to finish.", "synopsis": "The first question asked where I’d clipped the noodle shop key that morning. I wrote, “My left belt loop.” The teacher put a red check beside it. I reached down. The key was gone. The kid next to me had his head down, clipping it to his own pants. I slapped my hand down on his paper. I had to see what he’d written.", "alt": "A red pen marks an exam paper in an old classroom. A boy at the desk ahead turns around."}},
    thumb: "assets/05-wide.webp",
    poster: "assets/05-tall.webp",
    duration: "05:39",
    status: "public",
    youtube: "https://youtu.be/ia3Wj9bqbmI",
    douyin: "https://v.douyin.com/no5JWGrs3H8/",
    other: [],
    embedUrl: ""
  },
  {
    id: "06",
    title: "一直往北",
    hook: "我把地图缩小了两次，路边的石头就撞碎了我的后视镜。",
    synopsis: "我梦见自己第三次复读，总算够上本科了。中午想请同学吃顿饭，走到停车场一看，我俩的车居然都是大巴。她笑着说，跟着我走就行。可到了第一个红灯，我明明开的是空车，车尾却猛地往下一沉。",
    alt: "一只巨眼占满了大巴后窗，过道两旁都是空座。",
    translations: {"ja": {"title": "北へ、ずっと", "hook": "地図を二度縮小したら、道端の石にサイドミラーを砕かれた。", "synopsis": "夢の中で僕は三浪して、ようやく四年制大学に手が届いた。クラスの女の子にお昼をおごろうと駐車場に行くと、僕の車も彼女の車も、なんと大型バスだった。「私についてくればいいよ」と彼女は笑った。ところが最初の赤信号で、誰も乗せていないはずの僕のバスが、後ろだけガクンと沈んだ。", "alt": "空席が並ぶバスの通路の奥で、大きな目が後ろの窓を覆っている。"}, "en": {"title": "Due North", "hook": "I zoomed out twice on the map. A rock by the road smashed my side mirror.", "synopsis": "In my dream, I was repeating my final year for the third time. I’d finally scraped together the grades for university. I offered to buy a classmate lunch. When we got to the parking lot, we found we were each driving a full-size bus. “Just follow me,” she laughed. At the first red light, the back of my bus suddenly sank. There wasn’t a single passenger on board.", "alt": "An enormous eye fills the rear window of a bus at the end of an aisle lined with empty seats."}},
    thumb: "assets/06-wide.webp",
    poster: "assets/06-tall.webp",
    duration: "06:59",
    status: "public",
    youtube: "https://youtu.be/xd2MwirRDM4",
    douyin: "https://v.douyin.com/5Fsl6vbvwjc/",
    other: [],
    embedUrl: ""
  }
];

if (typeof module !== "undefined") module.exports = episodes;
