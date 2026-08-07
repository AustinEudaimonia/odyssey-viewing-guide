const places = {
  cyclops: {
    title: "独眼巨人之岛",
    enTitle: "Cyclops Isle",
    region: "海上奇境",
    dialogue: "这是一座由独眼巨人居住的海岛。岛上有巨大的洞穴、牧场和陡峭的海岸。",
    scene: { image: "public/optimized/cyclops-isle-wide.webp", tone: "sea-tone" },
    people: [{ name: "波吕斐摩斯", role: "独眼巨人 · 波塞冬之子", symbol: "◉", copy: "波吕斐摩斯只有一只眼睛，却拥有巨大的力量。他是海神波塞冬的儿子，住在洞穴中，以放牧为生。独眼巨人不建造城市，也不遵守普通人的法律。", tags: ["独眼", "巨人", "洞穴"] }],
  },
  aeolus: {
    title: "埃俄罗斯岛",
    enTitle: "Aeolus Island",
    region: "海上奇境",
    dialogue: "这是风神埃俄罗斯掌管的岛屿。岛上聚集着不同方向的风，风向可以随时改变。",
    scene: { image: "public/optimized/aeolus-isle-wide.webp", tone: "sea-tone" },
    people: [{ name: "埃俄罗斯", role: "风的掌管者", symbol: "⌁", copy: "埃俄罗斯是风的掌管者，也是一位居住在埃俄罗斯岛上的国王。他能控制顺风、逆风和风暴，还能把风装进皮袋。皮袋被打开后，里面的强风会同时冲出。", tags: ["风", "天气", "浮岛"] }],
  },
  laestrygonians: {
    title: "巨人海岸",
    enTitle: "The Giant Coast",
    region: "海上奇境",
    dialogue: "这里是拉厄斯特律戈涅斯巨人居住的海岸。港口被高山包围，巨人可以从山上攻击靠岸的船只。",
    scene: { image: "public/optimized/laestrygonians-coast-wide.webp", tone: "rust-tone" },
    people: [{ name: "安提法忒斯", role: "拉厄斯特律戈涅斯人首领", symbol: "◆", copy: "安提法忒斯统治着一群以人为食的巨人。他身材巨大，把外来者当成猎物。巨人们住在海岸附近的山地和洞穴中。", tags: ["巨人", "食人", "海岸"] }],
  },
  circe: {
    title: "喀耳刻之岛",
    enTitle: "Circe's Isle",
    region: "海上奇境",
    dialogue: "这座岛被森林覆盖，岛中央有喀耳刻的宫殿。岛上生长着许多具有魔力的药草。",
    scene: { image: "public/optimized/circe-isle-wide.webp", tone: "violet-tone" },
    people: [{ name: "喀耳刻", role: "女巫 · 赫利俄斯之女", symbol: "✦", copy: "喀耳刻是太阳神赫利俄斯的女儿，也是一位精通药草、药剂和咒语的女巫。她能够把人变成猪、狼和狮子。", tags: ["变形", "药剂", "女巫"] }],
  },
  sirens: {
    title: "塞壬海域",
    enTitle: "The Siren Sea",
    region: "海上奇境",
    dialogue: "这片海域附近有塞壬居住的岛屿。岛上遍布礁石，海面上经常传来歌声。",
    scene: { image: "public/optimized/sirens-waters-wide.webp", tone: "sea-tone" },
    people: [{ name: "塞壬", role: "以歌声诱惑航海者的怪物", symbol: "♫", copy: "塞壬拥有迷人的歌声，能够唱出听者最想知道、最想听见的内容。早期的希腊艺术把她们画成鸟身、女人头或带翅膀的女性。", tags: ["歌声", "诱惑", "鸟身"] }],
  },
  scylla: {
    title: "斯库拉与卡律布狄斯",
    enTitle: "Scylla & Charybdis",
    region: "海上奇境",
    dialogue: "这里是一条狭窄的海峡，一边是悬崖上的多头海怪，另一边是不断吞吐海水的巨大漩涡。",
    scene: { image: "public/optimized/scylla-strait-wide.webp", tone: "storm-tone" },
    people: [
      { name: "斯库拉", role: "六头海怪", symbol: "≋", copy: "斯库拉住在悬崖洞穴里，拥有六条长颈和六个犬形头颅。她的下半身连接着蛇尾和犬身，会从悬崖上伸出头颅抓住经过的生物。", tags: ["六头", "海崖", "捕食"] },
      { name: "卡律布狄斯", role: "吞吐海水的漩涡", symbol: "◌", copy: "卡律布狄斯是海神波塞冬的女儿。她因为吞食土地和牲畜触怒宙斯，被变成了海上的巨大漩涡，会反复吸入海水，再把海水猛烈吐出。", tags: ["漩涡", "海水", "深渊"] },
    ],
  },
  helios: {
    title: "太阳神的牧场",
    enTitle: "The Sun God's Island",
    region: "海上奇境",
    dialogue: "这座岛上放养着太阳神赫利俄斯的神圣牛群。它们每天在岛上吃草，不能被伤害或捕杀。",
    scene: { image: "public/optimized/helios-pasture-wide.webp", tone: "sun-tone" },
    people: [{ name: "赫利俄斯", role: "太阳神 · 神圣牛群的主人", symbol: "☉", copy: "赫利俄斯是泰坦神许珀里翁和忒亚的儿子。他每天驾驶太阳车从天空经过，照亮大地，并守护着一群不会自然死亡、数量也不会减少的神圣牛羊。", tags: ["太阳", "神牛", "战车"] }],
  },
  calypso: {
    title: "奥吉吉亚岛",
    enTitle: "Ogygia",
    region: "海上奇境",
    dialogue: "奥吉吉亚岛是一座远离大陆的神秘岛屿。岛上有森林、泉水、花园和喀吕普索居住的洞穴。",
    scene: { image: "public/optimized/calypso-ogygia-wide.webp", tone: "green-tone" },
    people: [{ name: "卡吕普索", role: "神女 · 奥吉吉亚岛的主人", symbol: "◌", copy: "卡吕普索是海洋女神，也是巨人阿特拉斯的女儿。她居住在奥吉吉亚岛，精通歌唱、织布和魔法，能够用长生和安逸的生活挽留来到岛上的人。", tags: ["孤岛", "永生", "洞穴"] }],
  },
  phaeacia: {
    title: "斯刻里亚",
    enTitle: "Phaeacia",
    region: "海上奇境",
    dialogue: "斯刻里亚是斐阿刻斯人的王国。这里的人们擅长航海，拥有快速而神奇的船只。",
    scene: { image: "public/optimized/phaeacia-wide.webp", tone: "sea-tone" },
    people: [{ name: "瑙西卡娅", role: "斐阿刻斯公主", symbol: "✧", copy: "瑙西卡娅是斐阿刻斯国王阿尔喀诺俄斯和王后阿瑞忒的女儿。她擅长织布，接受过王室教育，是斐阿刻斯王室的年轻公主。", tags: ["公主", "织布", "王室"] }],
  },
  lotus: {
    title: "吃莲人之地",
    enTitle: "The Lotus-Eaters",
    region: "海上奇境",
    dialogue: "这里生长着一种能让人忘记家乡的莲花。吃下莲花的人会失去离开的愿望，只想继续留在岛上。",
    scene: { image: "public/optimized/lotus-eaters-wide.webp", tone: "dream-tone" },
    people: [{ name: "吃莲人", role: "食用忘忧莲的人们", symbol: "❋", copy: "吃莲人生活在莲花遍布的海岛上。他们不热衷战争和远行，只依靠莲花带来的平静生活。莲花会让人忘记过去、家乡和回去的理由。", tags: ["遗忘", "莲花", "岛民"] }],
  },
  olympus: {
    title: "奥林匹斯的神山",
    enTitle: "Olympus",
    region: "神明界域",
    dialogue: "奥林匹斯是众神居住的神山。山上有神明的宫殿、祭坛和云海，宙斯的王座位于众神之中。",
    scene: { image: "public/optimized/olympus-wide.webp", tone: "olympus-tone" },
    people: [
      { name: "宙斯", role: "众神之王 · 雷霆之神", symbol: "ϟ", copy: "宙斯是克洛诺斯和瑞亚的儿子。他推翻了克洛诺斯，成为新的众神之王，掌管雷电、天空和众神之间的秩序。", tags: ["雷霆", "天空", "王座"] },
      { name: "雅典娜", role: "智慧与策略女神", symbol: "Δ", copy: "雅典娜从宙斯的头部诞生，出生时已经身披盔甲。她掌管智慧、策略、工艺和有计划的战争，猫头鹰、橄榄树、长矛和盾牌都是她的象征。", tags: ["智慧", "策略", "橄榄树"] },
      { name: "波塞冬", role: "海神 · 地震之神 · 马匹之神", symbol: "♆", copy: "波塞冬是克洛诺斯和瑞亚的儿子，也是宙斯的兄弟。他手持三叉戟，能够控制海水、制造地震和召唤风暴，也被认为是马匹的创造者。", tags: ["海洋", "地震", "三叉戟"] },
      { name: "赫尔墨斯", role: "众神使者 · 道路之神", symbol: "⌁", copy: "赫尔墨斯是宙斯的儿子，出生后不久就偷走了阿波罗的牛群，并用龟壳制作了第一把里拉琴。他负责传递神明的命令，也掌管旅行、贸易、速度和欺骗。", tags: ["神使", "速度", "里拉琴"] },
    ],
  },
  ithaca: {
    title: "伊萨卡",
    enTitle: "Ithaca",
    region: "归乡之地",
    dialogue: "伊萨卡是一座位于海上的小岛王国。岛上有王宫、港口、山地和适合放牧的土地。",
    scene: { image: "public/optimized/ithaca-wide.webp", tone: "green-tone" },
    people: [
      { name: "奥德修斯", role: "伊萨卡国王 · 计谋家", symbol: "◎", copy: "奥德修斯是伊萨卡国王，也是拉厄尔忒斯的儿子。他擅长伪装、演说、射箭和设计计谋，语言和耐心都是他的武器。", tags: ["谋略", "伪装", "射箭"] },
      { name: "佩涅洛佩", role: "伊萨卡王后 · 织布者", symbol: "✢", copy: "佩涅洛佩是伊卡里俄斯的女儿，也是伊萨卡王后。她擅长织布，曾用一件反复拆解和重织的布料拖延再婚。", tags: ["织布", "王后", "耐心"] },
      { name: "忒勒马科斯", role: "奥德修斯之子 · 王位继承人", symbol: "◇", copy: "忒勒马科斯是奥德修斯和佩涅洛佩的儿子。他在父亲缺席的情况下长大，是伊萨卡王位的继承人。", tags: ["继承", "王子", "家族"] },
    ],
  },
  troy: {
    title: "特洛伊",
    enTitle: "Troy",
    region: "战争之城",
    dialogue: "特洛伊是一座拥有高墙和宫殿的古老城市。城中有王室、神庙、城门和宽阔的战车道路。",
    scene: { image: "public/optimized/troy-wide.webp", tone: "troy-tone" },
    people: [
      { name: "海伦", role: "斯巴达王后 · 宙斯之女", symbol: "◇", copy: "海伦是宙斯和勒达的女儿，也是斯巴达王后。她拥有极高的美貌，许多国王和英雄都曾向她求婚。", tags: ["美貌", "王后", "宙斯之女"] },
      { name: "阿喀琉斯", role: "希腊最强的英雄", symbol: "⚔", copy: "阿喀琉斯是英雄珀琉斯和海洋女神忒提斯的儿子。他从小接受战斗训练，拥有极强的速度和力量，身体几乎不会受伤，脚踵是致命弱点。", tags: ["英雄", "战士", "脚踵"] },
      { name: "奥德修斯", role: "计谋家 · 伊萨卡国王", symbol: "◎", copy: "奥德修斯是希腊联军中的重要英雄。他不依靠蛮力，而是通过伪装、语言和计划解决问题，木马计就是他最著名的计谋之一。", tags: ["木马", "计谋", "伪装"] },
    ],
  },
  sparta: {
    title: "斯巴达",
    enTitle: "Sparta",
    region: "王室之地",
    dialogue: "斯巴达是一座崇尚武力和纪律的城邦。这里有王室宫殿、战士训练场和严格的军事生活。",
    scene: { image: "public/optimized/sparta-wide.webp", tone: "sparta-tone" },
    people: [
      { name: "墨涅拉俄斯", role: "斯巴达国王", symbol: "♜", copy: "墨涅拉俄斯是阿特柔斯的儿子，也是阿伽门农的兄弟。他继承了斯巴达王位，娶海伦为王后，与她共同统治斯巴达。", tags: ["国王", "王室", "斯巴达"] },
      { name: "海伦", role: "斯巴达王后 · 宙斯之女", symbol: "◇", copy: "海伦是斯巴达王室成员，也是宙斯和勒达的女儿。她拥有非凡的美貌和很高的王室地位，曾与墨涅拉俄斯共同生活在斯巴达王宫。", tags: ["王后", "美貌", "王室"] },
    ],
  },
  underworld: {
    title: "冥界",
    enTitle: "The Underworld",
    region: "世界的另一面",
    dialogue: "冥界是亡者居住的世界。这里有冥河、亡魂、审判之地和哈得斯的宫殿，入口由刻耳柏洛斯看守。",
    scene: { image: "public/optimized/underworld-wide.webp", tone: "underworld-tone" },
    people: [
      { name: "哈得斯", role: "冥界之王", symbol: "☾", copy: "哈得斯是克洛诺斯和瑞亚的儿子，也是宙斯和波塞冬的兄弟。众神分配世界时，他获得了地下世界，掌管亡者、冥河、地下财富和冥界秩序。", tags: ["死亡", "冥河", "地下财富"] },
      { name: "珀耳塞福涅", role: "冥后 · 春天女神", symbol: "◐", copy: "珀耳塞福涅是宙斯和得墨忒耳的女儿。她被带入冥界后吃下石榴籽，每年有一部分时间生活在地下世界，回到地面时春天开始。", tags: ["冥后", "石榴", "春天"] },
      { name: "忒瑞西阿斯", role: "底比斯的盲眼先知", symbol: "◌", copy: "忒瑞西阿斯是底比斯的先知，失去视力后获得了预言能力。即使死后，他仍然保有意识，可以回答活人的问题。", tags: ["预言", "先知", "亡魂"] },
    ],
  },
};

const sceneSilhouettes = {
  humanoid: "polygon(42% 0%, 58% 0%, 67% 8%, 68% 18%, 79% 24%, 90% 40%, 83% 56%, 70% 58%, 74% 80%, 84% 98%, 60% 100%, 50% 84%, 38% 100%, 16% 98%, 26% 79%, 31% 58%, 18% 54%, 8% 38%, 20% 24%, 32% 18%, 33% 8%)",
  giant: "polygon(42% 0%, 59% 2%, 68% 13%, 83% 18%, 96% 34%, 88% 49%, 76% 52%, 79% 72%, 95% 93%, 76% 100%, 57% 81%, 43% 100%, 20% 96%, 31% 73%, 22% 55%, 7% 47%, 11% 29%, 29% 21%, 32% 9%)",
  winged: "polygon(50% 0%, 61% 13%, 78% 10%, 100% 25%, 84% 41%, 74% 44%, 66% 67%, 75% 91%, 57% 100%, 47% 78%, 35% 100%, 24% 91%, 31% 66%, 22% 45%, 10% 42%, 0% 25%, 20% 10%, 39% 13%)",
  monster: "polygon(46% 0%, 61% 8%, 72% 4%, 83% 17%, 100% 13%, 94% 31%, 100% 50%, 80% 48%, 88% 69%, 69% 55%, 56% 80%, 44% 57%, 25% 70%, 31% 49%, 0% 50%, 9% 31%, 0% 16%, 30% 20%)",
  whirlpool: "polygon(50% 0%, 72% 7%, 91% 22%, 100% 45%, 91% 72%, 72% 91%, 50% 100%, 28% 91%, 9% 72%, 0% 48%, 9% 23%, 28% 7%)",
  sun: "polygon(47% 0%, 59% 5%, 64% 18%, 76% 27%, 94% 35%, 100% 52%, 84% 64%, 68% 55%, 77% 89%, 62% 100%, 48% 78%, 37% 100%, 21% 90%, 31% 55%, 14% 65%, 0% 49%, 16% 33%, 34% 25%, 39% 12%)",
  reclining: "polygon(16% 25%, 28% 8%, 47% 4%, 60% 15%, 75% 22%, 100% 38%, 91% 56%, 72% 52%, 58% 72%, 38% 68%, 20% 74%, 0% 56%, 12% 42%)",
};

const sceneHotspots = {
  cyclops: [
    { index: 0, left: "43%", top: "7%", width: "39%", height: "68%", shape: sceneSilhouettes.giant, asset: "public/polyphemus.png" },
  ],
  aeolus: [
    { index: 0, left: "47%", top: "14%", width: "30%", height: "57%", shape: sceneSilhouettes.humanoid },
  ],
  laestrygonians: [
    { index: 0, left: "46%", top: "4%", width: "35%", height: "60%", shape: sceneSilhouettes.giant },
  ],
  circe: [
    { index: 0, left: "35%", top: "16%", width: "29%", height: "61%", shape: sceneSilhouettes.humanoid },
  ],
  sirens: [
    { index: 0, left: "70%", top: "14%", width: "26%", height: "48%", shape: sceneSilhouettes.winged },
  ],
  scylla: [
    { index: 0, left: "3%", top: "8%", width: "36%", height: "59%", shape: sceneSilhouettes.monster },
    { index: 1, left: "61%", top: "20%", width: "37%", height: "57%", shape: sceneSilhouettes.whirlpool },
  ],
  helios: [
    { index: 0, left: "35%", top: "2%", width: "48%", height: "49%", shape: sceneSilhouettes.sun },
  ],
  calypso: [
    { index: 0, left: "67%", top: "32%", width: "17%", height: "38%", shape: sceneSilhouettes.humanoid },
  ],
  phaeacia: [
    { index: 0, left: "69%", top: "20%", width: "25%", height: "61%", shape: sceneSilhouettes.humanoid },
  ],
  lotus: [
    { index: 0, left: "70%", top: "40%", width: "29%", height: "42%", shape: sceneSilhouettes.reclining },
  ],
  olympus: [
    { index: 1, left: "34%", top: "19%", width: "19%", height: "55%", shape: sceneSilhouettes.humanoid },
    { index: 0, left: "47%", top: "11%", width: "25%", height: "56%", shape: sceneSilhouettes.giant },
    { index: 2, left: "66%", top: "13%", width: "22%", height: "59%", shape: sceneSilhouettes.giant },
    { index: 3, left: "81%", top: "26%", width: "18%", height: "49%", shape: sceneSilhouettes.humanoid },
  ],
  ithaca: [
    { index: 1, left: "3%", top: "26%", width: "25%", height: "57%", shape: sceneSilhouettes.humanoid },
    { index: 0, left: "27%", top: "18%", width: "29%", height: "64%", shape: sceneSilhouettes.humanoid },
    { index: 2, left: "74%", top: "23%", width: "23%", height: "61%", shape: sceneSilhouettes.humanoid },
  ],
  troy: [
    { index: 0, left: "2%", top: "9%", width: "20%", height: "39%", shape: sceneSilhouettes.humanoid },
    { index: 1, left: "12%", top: "24%", width: "27%", height: "61%", shape: sceneSilhouettes.humanoid },
    { index: 2, left: "65%", top: "28%", width: "28%", height: "62%", shape: sceneSilhouettes.humanoid },
  ],
  sparta: [
    { index: 0, left: "64%", top: "22%", width: "20%", height: "61%", shape: sceneSilhouettes.humanoid },
    { index: 1, left: "77%", top: "26%", width: "20%", height: "57%", shape: sceneSilhouettes.humanoid },
  ],
  underworld: [
    { index: 0, left: "1%", top: "7%", width: "31%", height: "57%", shape: sceneSilhouettes.giant },
    { index: 1, left: "21%", top: "12%", width: "21%", height: "51%", shape: sceneSilhouettes.humanoid },
    { index: 2, left: "26%", top: "39%", width: "24%", height: "47%", shape: sceneSilhouettes.humanoid },
  ],
};

const sceneLabelAnchors = {
  cyclops: [
    { x: 1080, y: 535 },
  ],
  aeolus: [
    { x: 930, y: 555 },
  ],
  laestrygonians: [
    { x: 1050, y: 520 },
  ],
  circe: [
    { x: 1020, y: 560 },
  ],
  sirens: [
    { x: 1290, y: 545 },
  ],
  scylla: [
    { x: 600, y: 560 },
    { x: 1340, y: 570 },
  ],
  helios: [
    { x: 940, y: 520 },
  ],
  calypso: [
    { x: 1200, y: 560 },
  ],
  phaeacia: [
    { x: 1400, y: 570 },
  ],
  lotus: [
    { x: 1360, y: 570 },
  ],
  olympus: [
    { x: 830, y: 500 },
    { x: 1020, y: 475 },
    { x: 1240, y: 515 },
    { x: 1400, y: 550 },
  ],
  ithaca: [
    { x: 540, y: 560 },
    { x: 850, y: 570 },
    { x: 1300, y: 570 },
  ],
  troy: [
    { x: 520, y: 400 },
    { x: 650, y: 570 },
    { x: 1260, y: 570 },
  ],
  sparta: [
    { x: 1280, y: 560 },
    { x: 1430, y: 570 },
  ],
  underworld: [
    { x: 500, y: 560 },
    { x: 640, y: 360 },
    { x: 720, y: 570 },
  ],
};

const appShell = document.querySelector("#appShell");
const landingView = document.querySelector("#landingView");
const homeView = document.querySelector(".atlas-layout");
const mapImage = document.querySelector(".map-image");
const locationView = document.querySelector("#locationView");
const characterModal = document.querySelector("#characterModal");
const sceneCanvas = document.querySelector("#sceneCanvas");
const sceneBreadcrumb = document.querySelector("#sceneBreadcrumb");
const sceneKicker = document.querySelector("#sceneKicker");
const sceneTitle = document.querySelector("#sceneTitle");
const characterRail = document.querySelector("#characterRail");
const dialogueText = document.querySelector("#dialogueText");
const characterRole = document.querySelector("#characterRole");
const characterSymbol = document.querySelector("#characterSymbol");
const characterName = document.querySelector("#characterName");
const characterCopy = document.querySelector("#characterCopy");
const characterTags = document.querySelector("#characterTags");

const sceneContext = sceneCanvas.getContext("2d", { alpha: false });
const sceneAssets = new Map();
const sceneState = {
  placeId: null,
  image: null,
  hitData: null,
  hitWidth: 0,
  hitHeight: 0,
  hitBounds: [],
  hoverLayers: new Map(),
  hoverIndex: null,
  transform: null,
  dpr: 1,
  loadToken: 0,
};

let mapWarmImage = null;

function polygonPoints(shape) {
  return shape
    .replace(/^polygon\(/, "")
    .replace(/\)$/, "")
    .split(",")
    .map((point) => point.trim().replace(/%/g, "").replace(/\s+/g, " "))
    .join(" ");
}

function ensureMapLoaded() {
  if (mapImage?.hasAttribute("src") || !mapImage?.dataset.src) return;
  const useMobileAsset = window.matchMedia?.("(max-width: 1200px)")?.matches;
  if ("fetchPriority" in mapImage) mapImage.fetchPriority = "high";
  mapImage.src = useMobileAsset && mapImage.dataset.mobileSrc
    ? mapImage.dataset.mobileSrc
    : mapImage.dataset.src;
}

function warmMapAsset() {
  if (mapImage?.hasAttribute("src") || mapWarmImage || !mapImage?.dataset.src) return;
  const useMobileAsset = window.matchMedia?.("(max-width: 1200px)")?.matches;
  const src = useMobileAsset && mapImage.dataset.mobileSrc
    ? mapImage.dataset.mobileSrc
    : mapImage.dataset.src;
  mapWarmImage = new Image();
  mapWarmImage.decoding = "async";
  if ("fetchPriority" in mapWarmImage) mapWarmImage.fetchPriority = "low";
  mapWarmImage.src = src;
}

function scheduleMapWarmup() {
  const schedule = window.requestIdleCallback
    ? (callback) => window.requestIdleCallback(callback, { timeout: 1800 })
    : (callback) => window.setTimeout(callback, 900);
  schedule(warmMapAsset);
}

function enterGuide() {
  ensureMapLoaded();
  appShell.classList.remove("intro-mode");
  landingView.setAttribute("hidden", "");
  landingView.setAttribute("aria-hidden", "true");
  homeView.removeAttribute("hidden");
  document.querySelector(".hotspot")?.focus({ preventScroll: true });
}

function openLocation(placeId) {
  ensureMapLoaded();
  appShell.classList.remove("intro-mode");
  landingView.setAttribute("hidden", "");
  landingView.setAttribute("aria-hidden", "true");
  homeView.setAttribute("hidden", "");
  locationView.removeAttribute("hidden");
  document.body.classList.add("location-open");
  renderLocation(placeId);
  document.querySelector("#backToAtlas").focus({ preventScroll: true });
}

function showHome() {
  closeCharacter();
  locationView.setAttribute("hidden", "");
  homeView.removeAttribute("hidden");
  document.body.classList.remove("location-open");
}

function loadImage(src, fetchPriority = "auto") {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    if ("fetchPriority" in image) image.fetchPriority = fetchPriority;
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Unable to load ${src}`));
    image.src = src;
  });
}

function getSceneAssets(placeId) {
  if (!sceneAssets.has(placeId)) {
    const place = places[placeId];
    sceneAssets.set(placeId, Promise.all([
      loadImage(place.scene.image, "high"),
      loadImage(`public/hitmaps/${placeId}.png`, "low"),
    ]));
  }
  return sceneAssets.get(placeId);
}

function sceneFitMode() {
  return "cover";
}

function getSceneTransform() {
  const rect = sceneCanvas.getBoundingClientRect();
  const sourceWidth = sceneState.image?.naturalWidth || 1536;
  const sourceHeight = sceneState.image?.naturalHeight || 1024;
  const fit = sceneFitMode();
  const scale = fit === "contain"
    ? Math.min(rect.width / sourceWidth, rect.height / sourceHeight)
    : Math.max(rect.width / sourceWidth, rect.height / sourceHeight);
  const drawWidth = sourceWidth * scale;
  const drawHeight = sourceHeight * scale;
  return {
    rect,
    fit,
    scale,
    scaleX: scale,
    scaleY: scale,
    offsetX: (rect.width - drawWidth) / 2,
    offsetY: (rect.height - drawHeight) / 2,
    drawWidth,
    drawHeight,
  };
}

function syncSceneLabelPositions() {
  const anchors = sceneLabelAnchors[sceneState.placeId];
  if (!anchors || !sceneState.transform) return;
  const { offsetX, offsetY, scale, scaleX = scale, scaleY = scale } = sceneState.transform;
  characterRail.querySelectorAll(".character-label-button").forEach((button) => {
    const anchor = anchors[Number(button.dataset.hotspotIndex)];
    if (!anchor) return;
    button.style.left = `${offsetX + anchor.x * scaleX}px`;
    button.style.top = `${offsetY + anchor.y * scaleY}px`;
  });
}

function rebuildHitBounds() {
  sceneState.hitBounds = sceneHotspots[sceneState.placeId].map(() => ({ left: sceneState.hitWidth, top: sceneState.hitHeight, right: 0, bottom: 0 }));
  for (let y = 0; y < sceneState.hitHeight; y += 1) {
    for (let x = 0; x < sceneState.hitWidth; x += 1) {
      const id = sceneState.hitData[(y * sceneState.hitWidth + x) * 4];
      if (!id || !sceneState.hitBounds[id - 1]) continue;
      const bounds = sceneState.hitBounds[id - 1];
      bounds.left = Math.min(bounds.left, x);
      bounds.top = Math.min(bounds.top, y);
      bounds.right = Math.max(bounds.right, x);
      bounds.bottom = Math.max(bounds.bottom, y);
    }
  }
}

function buildHoverLayer(hotspotIndex) {
  if (sceneState.hoverLayers.has(hotspotIndex)) return sceneState.hoverLayers.get(hotspotIndex);
  const layer = document.createElement("canvas");
  layer.width = sceneState.hitWidth;
  layer.height = sceneState.hitHeight;
  const context = layer.getContext("2d");
  const pixels = context.createImageData(layer.width, layer.height);
  const target = hotspotIndex + 1;
  const bounds = sceneState.hitBounds[hotspotIndex];
  if (!bounds || bounds.right < bounds.left) return layer;

  const left = Math.max(0, bounds.left - 2);
  const top = Math.max(0, bounds.top - 2);
  const right = Math.min(layer.width - 1, bounds.right + 2);
  const bottom = Math.min(layer.height - 1, bounds.bottom + 2);
  const isTarget = (x, y) => sceneState.hitData[(y * sceneState.hitWidth + x) * 4] === target;

  for (let y = top; y <= bottom; y += 1) {
    for (let x = left; x <= right; x += 1) {
      if (!isTarget(x, y)) continue;
      const offset = (y * layer.width + x) * 4;
      const edge = x === 0 || y === 0 || x === layer.width - 1 || y === layer.height - 1
        || !isTarget(x - 1, y) || !isTarget(x + 1, y) || !isTarget(x, y - 1) || !isTarget(x, y + 1);
      pixels.data[offset] = 255;
      pixels.data[offset + 1] = 216;
      pixels.data[offset + 2] = 122;
      pixels.data[offset + 3] = edge ? 238 : 44;
    }
  }
  context.putImageData(pixels, 0, 0);
  sceneState.hoverLayers.set(hotspotIndex, layer);
  return layer;
}

function drawScene() {
  if (!sceneState.image) return;
  const transform = getSceneTransform();
  sceneState.transform = transform;
  syncSceneLabelPositions();
  const { rect, offsetX, offsetY, drawWidth, drawHeight } = transform;
  sceneContext.setTransform(sceneState.dpr, 0, 0, sceneState.dpr, 0, 0);
  sceneContext.clearRect(0, 0, rect.width, rect.height);
  sceneContext.imageSmoothingEnabled = false;
  sceneContext.drawImage(sceneState.image, offsetX, offsetY, drawWidth, drawHeight);

  if (sceneState.hoverIndex === null) return;
  const layer = buildHoverLayer(sceneState.hoverIndex);
  sceneContext.save();
  sceneContext.globalCompositeOperation = "screen";
  sceneContext.globalAlpha = 0.4;
  sceneContext.filter = "blur(10px)";
  sceneContext.drawImage(layer, offsetX, offsetY, drawWidth, drawHeight);
  sceneContext.filter = "none";
  sceneContext.globalAlpha = 0.72;
  sceneContext.drawImage(layer, offsetX, offsetY, drawWidth, drawHeight);
  sceneContext.restore();
}

function resizeSceneCanvas() {
  const rect = sceneCanvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(rect.width * dpr);
  const height = Math.round(rect.height * dpr);
  if (sceneCanvas.width !== width || sceneCanvas.height !== height || sceneState.dpr !== dpr) {
    sceneCanvas.width = width;
    sceneCanvas.height = height;
    sceneState.dpr = dpr;
  }
  drawScene();
}

function hitTestScene(event) {
  if (!sceneState.hitData || !sceneState.transform) return null;
  const { rect, scale, scaleX = scale, scaleY = scale, offsetX, offsetY } = sceneState.transform;
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const sourceX = Math.floor((x - offsetX) / scaleX);
  const sourceY = Math.floor((y - offsetY) / scaleY);
  if (sourceX < 0 || sourceY < 0 || sourceX >= sceneState.hitWidth || sourceY >= sceneState.hitHeight) return null;
  const id = sceneState.hitData[(sourceY * sceneState.hitWidth + sourceX) * 4];
  return id ? id - 1 : null;
}

function setSceneHover(hotspotIndex) {
  if (sceneState.hoverIndex === hotspotIndex) return;
  sceneState.hoverIndex = hotspotIndex;
  sceneCanvas.classList.toggle("is-targeted", hotspotIndex !== null);
  drawScene();
}

async function loadSceneCanvas(placeId) {
  const token = sceneState.loadToken + 1;
  sceneState.loadToken = token;
  try {
    const [image, hitmap] = await getSceneAssets(placeId);
    if (sceneState.loadToken !== token) return;
    const hitCanvas = document.createElement("canvas");
    hitCanvas.width = hitmap.naturalWidth;
    hitCanvas.height = hitmap.naturalHeight;
    const hitContext = hitCanvas.getContext("2d", { willReadFrequently: true });
    hitContext.imageSmoothingEnabled = false;
    hitContext.drawImage(hitmap, 0, 0);
    sceneState.placeId = placeId;
    sceneState.image = image;
    sceneState.hitWidth = hitCanvas.width;
    sceneState.hitHeight = hitCanvas.height;
    sceneState.hitData = hitContext.getImageData(0, 0, hitCanvas.width, hitCanvas.height).data;
    sceneState.hoverLayers = new Map();
    sceneState.hoverIndex = null;
    rebuildHitBounds();
    resizeSceneCanvas();
    sceneCanvas.dataset.ready = "true";
  } catch (error) {
    sceneCanvas.dataset.ready = "error";
    console.error(error);
  }
}

function renderLocation(placeId) {
  const place = places[placeId];
  if (!place) return;

  sceneCanvas.className = `scene-canvas ${place.scene.tone}`;
  sceneCanvas.setAttribute("aria-label", `${place.title} pixel-art scene`);
  sceneBreadcrumb.textContent = `绁炶瘽鍥鹃壌 / ${place.title}`;
  sceneKicker.textContent = place.region;
  sceneTitle.textContent = place.title;
  dialogueText.textContent = place.dialogue;
  locationView.dataset.place = placeId;
  const labelMode = Boolean(sceneLabelAnchors[placeId]);
  characterRail.className = `character-rail scene-character-layer${labelMode ? " nameplate-mode" : ""}`;
  characterRail.innerHTML = sceneHotspots[placeId].map((hotspot, hotspotIndex) => {
    const person = place.people[hotspot.index];
    const style = labelMode ? "" : `--hotspot-left:${hotspot.left};--hotspot-top:${hotspot.top};--hotspot-width:${hotspot.width};--hotspot-height:${hotspot.height};`;
    return `
      <button class="character-hitbox${labelMode ? " character-label-button" : ""}" type="button" data-character-index="${hotspot.index}" data-hotspot-index="${hotspotIndex}" style="${style}" aria-label="View ${person.name} details">
        ${labelMode ? `<span class="character-nameplate">${person.name}</span>` : ""}
      </button>
    `;
  }).join("");
  characterRail.dataset.place = placeId;
  sceneState.placeId = placeId;
  sceneState.hoverIndex = null;
  sceneState.image = null;
  sceneState.hitData = null;
  sceneCanvas.dataset.ready = "false";
  sceneCanvas.classList.remove("is-targeted");
  loadSceneCanvas(placeId);
}

window.addEventListener("resize", resizeSceneCanvas);

sceneCanvas.addEventListener("pointermove", (event) => {
  if (sceneLabelAnchors[sceneState.placeId] || event.pointerType === "touch") return;
  setSceneHover(hitTestScene(event));
});

sceneCanvas.addEventListener("pointerleave", () => setSceneHover(null));

sceneCanvas.addEventListener("pointerup", (event) => {
  if (sceneLabelAnchors[sceneState.placeId]) return;
  const hotspotIndex = hitTestScene(event);
  if (hotspotIndex === null) return;
  setSceneHover(hotspotIndex);
  const hotspot = sceneHotspots[sceneState.placeId][hotspotIndex];
  openCharacter(sceneState.placeId, hotspot.index);
});

characterRail.addEventListener("focusin", (event) => {
  const button = event.target.closest(".character-hitbox");
  if (button && !sceneLabelAnchors[sceneState.placeId]) setSceneHover(Number(button.dataset.hotspotIndex));
});

characterRail.addEventListener("focusout", (event) => {
  if (!sceneLabelAnchors[sceneState.placeId] && !event.relatedTarget?.closest?.(".character-hitbox")) setSceneHover(null);
});

function openCharacter(placeId, index) {
  const person = places[placeId]?.people[index];
  if (!person) return;
  characterRole.textContent = person.role;
  characterSymbol.textContent = person.symbol;
  characterName.textContent = person.name;
  characterCopy.textContent = person.copy;
  characterTags.innerHTML = person.tags.map((tag) => `<span>${tag}</span>`).join("");
  characterModal.setAttribute("aria-hidden", "false");
  characterModal.classList.add("is-open");
  document.body.classList.add("character-open");
  document.querySelector("#closeCharacterButton").focus({ preventScroll: true });
}

function closeCharacter() {
  characterModal.classList.remove("is-open");
  characterModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("character-open");
}

document.addEventListener("click", (event) => {
  const hotspot = event.target.closest(".hotspot");
  if (hotspot) {
    openLocation(hotspot.dataset.place);
    return;
  }

  const character = event.target.closest(".character-card, .character-hitbox");
  if (character) {
    openCharacter(characterRail.dataset.place, Number(character.dataset.characterIndex));
  }
});

document.querySelector("#enterGuide").addEventListener("click", enterGuide);
document.querySelector("#backToAtlas").addEventListener("click", showHome);
document.querySelector("#closeCharacter").addEventListener("click", closeCharacter);
document.querySelector("#closeCharacterButton").addEventListener("click", closeCharacter);

const landingImage = document.querySelector(".landing-image");
if (landingImage?.complete) {
  scheduleMapWarmup();
} else {
  landingImage?.addEventListener("load", scheduleMapWarmup, { once: true });
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (characterModal.classList.contains("is-open")) {
    closeCharacter();
  } else if (!locationView.hidden) {
    showHome();
  }
});
