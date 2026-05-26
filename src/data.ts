import { Task, CollectibleToy, MailMessage, Badge } from "./types";

export const DEFAULT_TASKS: Task[] = [
  // 语文
  {
    id: "cn_hw",
    category: "语文",
    name: "翻开作业本，认真完成学校作业",
    secret: "清空书桌，坐下来就是胜利！",
    points: 2
  },
  {
    id: "cn_read",
    category: "语文",
    name: "翻开课外书读2页（顺便读完30分钟）",
    secret: "清空书桌，坐下来就是胜利！",
    points: 2
  },
  // 数学
  {
    id: "math_hw",
    category: "数学",
    name: "认真完成学校数学作业",
    secret: "哪怕只攻克一个难题，也是巨大进步。",
    points: 2
  },
  {
    id: "math_calc_page",
    category: "数学",
    name: "专注完成计算一篇",
    secret: "哪怕只攻克一个难题，也是巨大进步。",
    points: 2
  },
  {
    id: "math_calc_one",
    category: "数学",
    name: "攻克计算题一题（小到不可思议）",
    secret: "哪怕只攻克一个难题，也是巨大进步。",
    points: 2
  },
  // 英语
  {
    id: "en_hw",
    category: "英语",
    name: "认真完成学校英语作业",
    secret: "保持每天见单词的节奏。",
    points: 2
  },
  {
    id: "en_sheep",
    category: "英语",
    name: "英语 Sheep 打卡",
    secret: "保持每天见单词的节奏。",
    points: 2
  },
  {
    id: "en_vocab",
    category: "英语",
    name: "单词背诵打卡",
    secret: "保持每天见单词的节奏。",
    points: 2
  },
  // 舞蹈
  {
    id: "dance_practice",
    category: "舞蹈",
    name: "换上舞蹈鞋，练习30分钟",
    secret: "换上鞋子和衣服，就已经成功了一半。",
    points: 2
  },
  // 早睡
  {
    id: "sleep_early",
    category: "早睡",
    name: "21:30 前洗漱完毕上床（小猫陪你睡觉）",
    secret: "灵儿姐按时躺下，小猫才能安心睡觉。",
    points: 2
  },
  // 早起
  {
    id: "wake_early",
    category: "早起",
    name: "6:30 准时起床并完成晨跑",
    secret: "早上起来跟小猫击个掌。",
    points: 2
  }
];

// All possible toys in the display cabinets
export const ALL_COLLECTIBLES: CollectibleToy[] = [
  {
    id: "toy_yarn",
    name: "炫彩小毛线球",
    description: "猫咪最喜欢的彩虹色毛线，滚来滚去十分解压。",
    icon: "🎾",
    color: "from-pink-300 to-rose-400"
  },
  {
    id: "toy_feather",
    name: "仙女逗猫羽毛棒",
    description: "带有闪闪亮片和轻柔羽毛，猫咪一抓就犯困。",
    icon: "🪄",
    color: "from-purple-300 to-indigo-400"
  },
  {
    id: "toy_fish_can",
    name: "至尊黄金小鱼罐",
    description: "装满深海极品小黄鱼，打开就会散发迷人香气！",
    icon: "🥫",
    color: "from-yellow-300 to-amber-400"
  },
  {
    id: "toy_pot",
    name: "元气猫薄荷小盆栽",
    description: "小绿芽散发神奇幽香，小猫一闻就会愉快打滚。",
    icon: "🌱",
    color: "from-green-300 to-emerald-400"
  },
  {
    id: "toy_cloud",
    name: "晴空云朵猫抓板",
    description: "云朵形状的超大磨爪神器，爪感一绝。",
    icon: "☁️",
    color: "from-sky-200 to-blue-400"
  },
  {
    id: "toy_tunnel",
    name: "马卡龙梦幻传送隧道",
    description: "粉嫩粉嫩的钻洞钻袋，捉迷藏的最佳游乐地点。",
    icon: "🌀",
    color: "from-cyan-300 to-teal-400"
  },
  {
    id: "toy_box",
    name: "猫之秘密快递纸箱",
    description: "虽然简单，但这是全宇宙猫咪共同的主神神殿。",
    icon: "📦",
    color: "from-orange-300 to-amber-500"
  },
  {
    id: "toy_glasses",
    name: "酷帅猫咪遮阳黑镜",
    description: "戴上它，小猫咪就是整条街上最靓的仔！",
    icon: "🕶️",
    color: "from-gray-300 to-slate-400"
  },
  {
    id: "toy_wings",
    name: "天使纯白小短羽翼",
    description: "给猫小精灵准备的花纹翅膀，戴上就能飞哦！",
    icon: "🪽",
    color: "from-violet-200 to-fuchsia-300"
  },
  {
    id: "toy_ribbon",
    name: "璀璨发光晶莹蝴蝶结",
    description: "散发柔光，点缀在耳朵上的灵儿姐同款名媛装饰。",
    icon: "🎀",
    color: "from-red-300 to-pink-500"
  }
];

export const INITIAL_MESSAGES: MailMessage[] = [
  {
    id: "msg_welcome",
    sender: "小猫咪",
    content: "喵呜~ 灵儿姐你好！我是陪伴你的专属小守护猫，每天陪你“今日修炼”哦！每积攒100积分我就会用爪爪推出来一个现实盲盒小鱼干，1000分我们就能让许愿树开花并召唤终极大奖啦！一起加油吧，喵~",
    sentAt: "2026-05-25T08:00:00Z",
    isRead: false
  },
  {
    id: "msg_parents_1",
    sender: "爸妈",
    content: "灵儿宝贝，看到你今天认真完成了跳舞练习和数学作业！特别是舞蹈，动作像小天鹅一样太优雅亮眼啦，字也写得很帅气！爸爸妈妈奖励你2个额外魔法小鱼干，要继续保持对生活的热爱和专注哦！",
    sentAt: "2026-05-25T09:00:00Z",
    isRead: false,
    bonusPoints: 2
  }
];

export const ALL_BADGES: Badge[] = [
  {
    id: "badge_cn_star",
    title: "书海翱翔星",
    description: "累计完成阅读语文修炼10次：博览群书，下笔有神！",
    icon: "🏆",
    type: "academic"
  },
  {
    id: "badge_math_ace",
    title: "口算小旋风",
    description: "连续三天完美完成计算大对决：思维敏锐，计算如风！",
    icon: "🧩",
    type: "academic"
  },
  {
    id: "badge_dance_angel",
    title: "优雅小天鹅",
    description: "累计换上舞鞋并坚持舞蹈练习200分钟：每一个舒展都有光芒！",
    icon: "🩰",
    type: "special"
  },
  {
    id: "badge_sleep_star",
    title: "早睡早起优等生",
    description: "达成多次9点半前准时熄灯睡觉：气色满满，朝气蓬勃！",
    icon: "🌟",
    type: "habit"
  },
  {
    id: "badge_perfect_week",
    title: "全勤执念王者",
    description: "连续一整周不漏打任何一次卡：百折不挠的绝佳毅力！",
    icon: "👑",
    type: "habit"
  },
  {
    id: "badge_forest_guardian",
    title: "许愿树御守使",
    description: "分数累积超过500分：许愿树开始壮成长，绽放生命奇迹！",
    icon: "🌳",
    type: "special"
  }
];

export const BLIND_BOX_REWARDS = [
  { id: "box_1", name: "免做一次家务特权卡 🧼", chance: "20%" },
  { id: "box_2", name: "周末加餐冰淇淋兑换金币 🍦", chance: "30%" },
  { id: "box_3", name: "周末多看30分钟动画片卡 📺", chance: "30%" },
  { id: "box_4", name: "买一张自选超漂亮贴纸券 🎨", chance: "15%" },
  { id: "box_5", name: "任选一款可爱手办/发夹卡 🧸", chance: "5%" }
];
