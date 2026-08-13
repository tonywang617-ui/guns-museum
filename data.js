/**
 * 儿童枪械博物馆 - 数据文件
 * 所有内容优先基于公开可验证资料编写，图片使用 Wikimedia Commons 公开图片。
 * 若图片链接失效，请在 facts-checklist.md 中记录并替换。
 */

const IMAGE_PLACEHOLDER = "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Placeholder_view_vector.svg/640px-Placeholder_view_vector.svg.png";

const GUNS_DATA = [
  // ========== 手枪 ==========
  {
    id: "glock17",
    name: "格洛克 17",
    nameEn: "Glock 17",
    category: "手枪",
    type: "real",
    year: 1982,
    country: "奥地利",
    inventor: "加斯顿·格洛克",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Glock_17_%286825676904%29_%D0%B1%D0%B5%D0%B7_%D1%84%D0%BE%D0%BD%D0%B0.jpg/960px-Glock_17_%286825676904%29_%D0%B1%D0%B5%D0%B7_%D1%84%D0%BE%D0%BD%D0%B0.jpg",
    imageAlt: "格洛克 17 手枪侧面照片",
    usage: "警察、军队和安全人员常用的手枪。",
    originStory: "奥地利工程师加斯顿·格洛克在 1980 年代设计了这把枪。他之前是生产窗帘杆和刀具的，却设计出了世界上最受欢迎的手枪之一。",
    facts: [
      "格洛克 17 的名字来自它是公司第 17 个设计样品。",
      "它大量使用了塑料部件，所以比很多金属手枪更轻。",
      "世界上很多国家的警察都在使用它。"
    ],
    coolFacts: [
      "格洛克公司本来不是造枪的，而是做五金零件的！",
      "这把枪摔进泥水里后，经常还能正常射击。"
    ],
    
  },
  {
    id: "colt1911",
    name: "柯尔特 M1911",
    nameEn: "Colt M1911",
    category: "手枪",
    type: "real",
    year: 1911,
    country: "美国",
    inventor: "约翰·勃朗宁",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/M1911_and_M1911A1_pistols.JPG/960px-M1911_and_M1911A1_pistols.JPG",
    imageAlt: "柯尔特 M1911 手枪侧面照片",
    usage: "美军用了超过 70 年的制式手枪，现在仍被很多射击爱好者喜欢。",
    originStory: "著名枪械设计师约翰·勃朗宁设计了 M1911。它在 1911 年被美国军队选中，参加了两次世界大战。",
    facts: [
      "M1911 是美国军队使用时间最长的手枪之一。",
      "它的设计师约翰·勃朗宁还设计了很多其他著名枪械。",
      "这把枪的结构非常经典，影响了很多后来的手枪。"
    ],
    coolFacts: [
      "这把枪已经 100 多岁了，比爷爷的爷爷还老！",
      "很多电影里的英雄都用这把枪。"
    ],
    
  },
  {
    id: "beretta92",
    name: "贝雷塔 92",
    nameEn: "Beretta 92",
    category: "手枪",
    type: "real",
    year: 1975,
    country: "意大利",
    inventor: "贝雷塔公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Interpolitex_2013_%28536-8%29.jpg/960px-Interpolitex_2013_%28536-8%29.jpg",
    imageAlt: "贝雷塔 92 手枪侧面照片",
    usage: "意大利贝雷塔公司生产的手枪，曾被美军长期使用。",
    originStory: "贝雷塔是世界上最古老的枪械制造商之一，从 1526 年就开始造枪。贝雷塔 92 在 1975 年推出，后来成为美军制式手枪。",
    facts: [
      "贝雷塔公司已经 500 岁了，是世界上历史最悠久的枪厂。",
      "贝雷塔 92 曾经是美国军队的标准手枪。",
      "它的外形非常经典，在很多电影里出现过。"
    ],
    coolFacts: [
      "造这把枪的公司比美国的历史还长！",
      "它的枪身是金属的，拿起来比较重。"
    ],
    
  },
  {
    id: "deserteagle",
    name: "沙漠之鹰",
    nameEn: "Desert Eagle",
    category: "手枪",
    type: "real",
    year: 1982,
    country: "美国/以色列",
    inventor: "马格南研究所",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/DesertEagle_50AE.jpg/960px-DesertEagle_50AE.jpg",
    imageAlt: "沙漠之鹰手枪侧面照片",
    usage: "一把威力很大、体积也很大的手枪，更多出现在电影和游戏中。",
    originStory: "沙漠之鹰在 1982 年设计完成，它的体积和威力都很大，后坐力也很强，所以军队和警察其实很少用它。",
    facts: [
      "沙漠之鹰使用的子弹比很多步枪子弹还大。",
      "因为它又大又重，实战携带不方便。",
      "它是电影和电子游戏里的常客。"
    ],
    coolFacts: [
      "这把枪开枪时的火光比别的手枪大很多！",
      "它的子弹和某些步枪用的子弹一样大。"
    ],
    
  },
  {
    id: "cz75",
    name: "CZ-75",
    nameEn: "CZ-75",
    category: "手枪",
    type: "real",
    year: 1975,
    country: "捷克",
    inventor: "弗朗蒂谢克·库斯基",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/1977_CZ-75.png/960px-1977_CZ-75.png",
    imageAlt: "CZ-75 手枪照片",
    usage: "捷克生产的手枪，被很多专家认为是最优秀的人手一把的手枪设计之一。",
    originStory: "在冷战时期的捷克斯洛伐克，弗朗蒂谢克·库斯基设计了 CZ-75。因为它不能出口到西方，反而让它充满神秘感，后来成为经典。",
    facts: [
      "CZ-75 出生在冷战时期的捷克。",
      "它的设计影响了后来很多手枪。",
      "很多国家仿制过它的设计。"
    ],
    coolFacts: [
      "冷战时西方人很难买到它，所以觉得它特别神秘。",
      "它的握把形状特别适合大人的手。"
    ],
    
  },
  {
    id: "sigp226",
    name: "SIG Sauer P226",
    nameEn: "SIG Sauer P226",
    category: "手枪",
    type: "real",
    year: 1984,
    country: "瑞士/德国",
    inventor: "SIG Sauer 公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/SIG_Sauer_P226_neu.jpg/960px-SIG_Sauer_P226_neu.jpg",
    imageAlt: "SIG Sauer P226 手枪照片",
    usage: "瑞士和德国合作生产的手枪，被多国特种部队和军队使用。",
    originStory: "P226 是 SIG Sauer 公司在 1984 年推出的。它原本想参加美军新手枪选拔，虽然没赢，却被美国海军海豹突击队选中。",
    facts: [
      "美国海军海豹突击队曾长期使用 P226。",
      "它的做工非常精密。",
      "瑞士和德国都有制造这款手枪。"
    ],
    coolFacts: [
      "海豹突击队是美国最厉害的特种部队之一。",
      "这把枪的扳机手感被很多人称赞。"
    ],
    
  },

  // ========== 左轮手枪 ==========
  {
    id: "coltpython",
    name: "柯尔特蟒蛇",
    nameEn: "Colt Python",
    category: "左轮",
    type: "real",
    year: 1955,
    country: "美国",
    inventor: "柯尔特公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Colt-Python.jpg",
    imageAlt: "柯尔特蟒蛇左轮手枪照片",
    usage: "美国柯尔特公司生产的高端左轮手枪，做工精良。",
    originStory: "柯尔特蟒蛇在 1955 年推出，因为做工非常精细、射击很准，被人们称为「左轮中的劳斯莱斯」。",
    facts: [
      "左轮手枪有一个可以转动的弹巢。",
      "柯尔特蟒蛇因为做工好而很有名。",
      "它在 2005 年停产，后来又恢复生产。"
    ],
    coolFacts: [
      "它被称为「左轮中的劳斯莱斯」，说明它很高级。",
      "左轮手枪很少卡壳，因为结构简单。"
    ],
    
  },
  {
    id: "sw29",
    name: "史密斯威森 M29",
    nameEn: "Smith & Wesson Model 29",
    category: "左轮",
    type: "real",
    year: 1955,
    country: "美国",
    inventor: "史密斯威森公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Smith_%26_Wesson_Model_29_retouched.jpg/960px-Smith_%26_Wesson_Model_29_retouched.jpg",
    imageAlt: "史密斯威森 M29 左轮手枪照片",
    usage: "美国经典的大口径左轮手枪，使用 .44 马格南子弹。",
    originStory: "史密斯威森 M29 在 1955 年推出，使用威力很大的 .44 马格南子弹。它因为电影《紧急追捕令》而成为传奇。",
    facts: [
      ".44 马格南是一种很厉害的子弹。",
      "这把枪在电影《紧急追捕令》里非常有名。",
      "史密斯威森是美国历史最悠久的枪械公司之一。"
    ],
    coolFacts: [
      "电影里有一句话：「这是世界上最厉害的手枪」。",
      "它的后坐力很大，小孩子绝对拿不住。"
    ],
    
  },

  // ========== 步枪 ==========
  {
    id: "ak47",
    name: "AK-47",
    nameEn: "AK-47",
    category: "步枪",
    type: "real",
    year: 1947,
    country: "苏联",
    inventor: "米哈伊尔·卡拉什尼科夫",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/AK-47_type_II_noBG.png/960px-AK-47_type_II_noBG.png",
    imageAlt: "AK-47 步枪侧面照片",
    usage: "世界上产量最大、使用最广泛的步枪之一。",
    originStory: "苏联士兵卡拉什尼科夫在二战中受伤住院时，开始构思一种简单可靠的步枪。1947 年，AK-47 诞生。他希望这把枪能保卫家园。",
    facts: [
      "AK-47 的 A 代表自动步枪，K 是卡拉什尼科夫名字的首字母。",
      "它因为结构简单、耐用而闻名。",
      "它是历史上产量最大的步枪之一。"
    ],
    coolFacts: [
      "卡拉什尼科夫是在医院里想出了 AK-47 的设计！",
      "这把枪可以在很脏的环境里继续工作。"
    ],
    
  },
  {
    id: "m16",
    name: "M16",
    nameEn: "M16",
    category: "步枪",
    type: "real",
    year: 1963,
    country: "美国",
    inventor: "尤金·斯通纳",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/M16A2_noBG.jpg/960px-M16A2_noBG.jpg",
    imageAlt: "M16 步枪侧面照片",
    usage: "美国军队长期使用的标准步枪，在越南战争中成名。",
    originStory: "M16 由尤金·斯通纳设计，在 1960 年代成为美军主要步枪。它使用小口径子弹，士兵可以携带更多弹药。",
    facts: [
      "M16 是越南战争中美军士兵的主要武器。",
      "它比 AK-47 更轻，后坐力也更小。",
      "它的后代 M4 卡宾枪今天仍在广泛使用。"
    ],
    coolFacts: [
      "M16 的子弹比 AK-47 的小，但飞得更快。",
      "宇航员甚至带了一把特殊版本的 M16 上太空训练。"
    ],
    
  },
  {
    id: "m4",
    name: "M4 / AR-15",
    nameEn: "M4 / AR-15",
    category: "步枪",
    type: "real",
    year: 1994,
    country: "美国",
    inventor: "尤金·斯通纳 / 柯尔特公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/PEO_M4_Carbine_RAS_M68_CCO.png/960px-PEO_M4_Carbine_RAS_M68_CCO.png",
    imageAlt: "M4A1 卡宾枪侧面照片",
    usage: "M16 的缩短轻便版，适合近距离作战，被很多军队和警察使用。",
    originStory: "M4 卡宾枪是从 M16 发展来的，枪管更短、更轻，方便在狭窄空间里使用。AR-15 是它的民用半自动版本。",
    facts: [
      "M4 比 M16 短，更适合坐车或室内使用。",
      "AR-15 是 M16 的民用版本，不能连发。",
      "它是很多特种部队的首选步枪。"
    ],
    coolFacts: [
      "AR 不代表突击步枪，而是制造商 ArmaLite 的缩写。",
      "M4 枪托可以伸缩，大人小孩...不对，只有大人能用！"
    ],
    
  },
  {
    id: "fnfal",
    name: "FN FAL",
    nameEn: "FN FAL",
    category: "步枪",
    type: "real",
    year: 1953,
    country: "比利时",
    inventor: "迪厄多内·塞弗",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/FN-FAL_belgian_noBG.png/960px-FN-FAL_belgian_noBG.png",
    imageAlt: "FN FAL 步枪照片",
    usage: "比利时 FN 公司生产的步枪，被很多国家使用，被称为「自由世界的右手」。",
    originStory: "二战后，比利时 FN 公司设计了 FAL 步枪。它使用威力较大的子弹，在冷战时期被很多西方国家采用。",
    facts: [
      "FAL 被称为「自由世界的右手」。",
      "超过 90 个国家曾经使用过它。",
      "它的设计影响了后来的很多步枪。"
    ],
    coolFacts: [
      "「自由世界的右手」意思是西方很多国家都用它。",
      "它的子弹比 M16 的大，威力更强。"
    ],
    
  },
  {
    id: "steyraug",
    name: "斯泰尔 AUG",
    nameEn: "Steyr AUG",
    category: "步枪",
    type: "real",
    year: 1977,
    country: "奥地利",
    inventor: "斯泰尔公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Steyr_AUG_5%2C56_mm.JPG/960px-Steyr_AUG_5%2C56_mm.JPG",
    imageAlt: "斯泰尔 AUG 步枪照片",
    usage: "奥地利设计的无托步枪，外形很科幻，被多个国家的军队采用。",
    originStory: "斯泰尔 AUG 在 1977 年推出，是第一批成功的大量使用塑料部件的军用步枪之一。它的外形看起来很像科幻电影里的枪。",
    facts: [
      "AUG 是「通用陆军步枪」的缩写。",
      "它采用无托设计，枪身短但枪管不短。",
      "奥地利、澳大利亚等国家军队曾使用它。"
    ],
    coolFacts: [
      "它的外形像外星人用的枪！",
      "它的枪管可以很快更换。"
    ],
    
  },
  {
    id: "qbz95",
    name: "QBZ-95",
    nameEn: "QBZ-95",
    category: "步枪",
    type: "real",
    year: 1995,
    country: "中国",
    inventor: "中国北方工业公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/QBZ95_automatic_rifle_mod_noBG.png/960px-QBZ95_automatic_rifle_mod_noBG.png",
    imageAlt: "QBZ-95 步枪照片",
    usage: "中国人民解放军使用的无托步枪。",
    originStory: "QBZ-95 在 1995 年开始装备中国人民解放军。它采用无托结构，使用中国自己设计的 5.8 毫米子弹。",
    facts: [
      "QBZ 代表「轻型自动步枪」。",
      "它是中国自己设计制造的主要步枪。",
      "它的弹夹在握把后面，所以枪身比较短。"
    ],
    coolFacts: [
      "这是我们中国自己设计的步枪！",
      "它使用的子弹是中国独有的 5.8 毫米口径。"
    ],
    
  },
  {
    id: "m1garand",
    name: "M1 加兰德",
    nameEn: "M1 Garand",
    category: "步枪",
    type: "real",
    year: 1936,
    country: "美国",
    inventor: "约翰·加兰德",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/M1_Garand_rifle_USA_noBG_new.png/960px-M1_Garand_rifle_USA_noBG_new.png",
    imageAlt: "M1 加兰德步枪照片",
    usage: "二战中美军士兵广泛使用的半自动步枪。",
    originStory: "约翰·加兰德为美国军队设计了这把半自动步枪。在二战中，美国士兵非常喜欢它，因为它比手动步枪射得更快。",
    facts: [
      "M1 加兰德是美军第一支大量装备的半自动步枪。",
      "二战中很多美国士兵用它。",
      "打完最后一发子弹后，弹夹会「叮」的一声弹出来。"
    ],
    coolFacts: [
      "士兵们会给它起外号叫「大拇指杀手」，因为装弹时容易夹到拇指。",
      "它打完后会发出很好听的「叮」声。"
    ],
    
  },
  {
    id: "mosinnagant",
    name: "莫辛-纳甘",
    nameEn: "Mosin-Nagant",
    category: "步枪",
    type: "real",
    year: 1891,
    country: "俄罗斯帝国/苏联",
    inventor: "谢尔盖·莫辛 / 埃米尔·纳甘",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Mosin-Nagant-9130.jpg/960px-Mosin-Nagant-9130.jpg",
    imageAlt: "莫辛-纳甘步枪照片",
    usage: "俄罗斯和苏联经典的栓动步枪，历史上产量巨大。",
    originStory: "莫辛-纳甘在 1891 年被俄罗斯军队选中，经历了第一次世界大战、第二次世界大战，生产了数百万支。",
    facts: [
      "它是 19 世纪末设计的步枪。",
      "苏联在二战中大量生产和使用它。",
      "它的设计非常坚固耐用。"
    ],
    coolFacts: [
      "这把枪已经 130 多岁了！",
      "它的拉机柄动作很长，士兵叫它「脚蹬枪」。"
    ],
    
  },

  // ========== 狙击枪 ==========
  {
    id: "m24",
    name: "M24",
    nameEn: "M24 SWS",
    category: "狙击枪",
    type: "real",
    year: 1988,
    country: "美国",
    inventor: "雷明顿公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/M24-Sniper-Weapon-System.png/960px-M24-Sniper-Weapon-System.png",
    imageAlt: "M24 狙击步枪照片",
    usage: "美国陆军使用的栓动狙击步枪，适合远距离精确射击。",
    originStory: "M24 由美国雷明顿公司在 1980 年代为美国陆军设计。它以雷明顿 700 猎枪为基础，改装成军用狙击步枪。",
    facts: [
      "M24 是美国陆军的制式狙击步枪。",
      "它基于著名的雷明顿 700 猎枪。",
      "狙击手的训练非常重要，不只是枪好。"
    ],
    coolFacts: [
      "狙击手要趴在地上很久很久，很有耐心。",
      "这把枪的瞄准镜可以把远处的东西放大很多倍。"
    ],
    
  },
  {
    id: "awp",
    name: "AWP / L96A1",
    nameEn: "AWP / L96A1",
    category: "狙击枪",
    type: "real",
    year: 1982,
    country: "英国",
    inventor: "精密国际公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ef/Arctic_Warfare_Police_Model.jpg",
    imageAlt: "AWP 狙击步枪照片",
    usage: "英国精密国际公司生产的狙击步枪，游戏里常出现的绿色狙击枪。",
    originStory: "英国精密国际公司在 1980 年代设计了 AWP 狙击步枪。它的枪身常常是绿色的，射击非常精准。",
    facts: [
      "AWP 是「北极作战警察版」的缩写。",
      "它在很冷的地方也能正常工作。",
      "很多电子游戏都有这把枪。"
    ],
    coolFacts: [
      "它的枪托可以折叠，方便携带。",
      "游戏里它一枪能打很多血，但真枪可不能乱用！"
    ],
    
  },
  {
    id: "barrettm82",
    name: "巴雷特 M82",
    nameEn: "Barrett M82",
    category: "狙击枪",
    type: "real",
    year: 1982,
    country: "美国",
    inventor: "罗尼·巴雷特",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Barrett-M82A1-Independence-Day-2017-IZE-048-white.jpg/960px-Barrett-M82A1-Independence-Day-2017-IZE-048-white.jpg",
    imageAlt: "巴雷特 M82 狙击步枪照片",
    usage: "美国设计的大口径反器材狙击步枪，可以远距离打击轻型装甲目标。",
    originStory: "罗尼·巴雷特在 1982 年设计了大口径狙击步枪 M82。它使用的子弹非常大，可以打穿轻型装甲车辆。",
    facts: [
      "M82 使用的子弹是 12.7 毫米口径，非常大。",
      "它主要用于打击车辆、器材，而不是打人。",
      "它的后坐力被特殊的枪管后退设计减小。"
    ],
    coolFacts: [
      "这把枪超级重，要两个人抬！",
      "它的子弹比你的手指还粗。"
    ],
    
  },
  {
    id: "svd",
    name: "德拉贡诺夫 SVD",
    nameEn: "Dragunov SVD",
    category: "狙击枪",
    type: "real",
    year: 1963,
    country: "苏联",
    inventor: "叶夫根尼·德拉贡诺夫",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/SVD_Dragunov.jpg/960px-SVD_Dragunov.jpg",
    imageAlt: "SVD 狙击步枪照片",
    usage: "苏联设计的第一支专用狙击步枪，被很多国家使用。",
    originStory: "苏联在 1963 年采用了 SVD 狙击步枪。它的设计师德拉贡诺夫原本是运动员，所以他把枪设计得很像一把精密运动步枪。",
    facts: [
      "SVD 是苏联第一款专门设计的狙击步枪。",
      "它的外形和 AK-47 有点像，但内部结构不同。",
      "直到今天，很多国家还在使用它。"
    ],
    coolFacts: [
      "设计师德拉贡诺夫以前是射击运动员！",
      "它的枪托上有一个可以翻下来的托腮板。"
    ],
    
  },

  // ========== 霰弹枪 ==========
  {
    id: "remington870",
    name: "雷明顿 870",
    nameEn: "Remington 870",
    category: "霰弹枪",
    type: "real",
    year: 1950,
    country: "美国",
    inventor: "雷明顿公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Remington_870.png",
    imageAlt: "雷明顿 870 霰弹枪照片",
    usage: "美国非常流行的泵动霰弹枪，猎人、警察和运动比赛常用。",
    originStory: "雷明顿 870 在 1950 年推出，因为价格便宜、结构可靠，成为美国历史上销量最大的霰弹枪之一。",
    facts: [
      "雷明顿 870 是美国最畅销的霰弹枪之一。",
      "每次射击前，射手要手动拉动前护木上膛。",
      "它广泛用于打猎和运动射击。"
    ],
    coolFacts: [
      "它一次可以装好几颗小弹丸！",
      "警察和猎人都喜欢用。"
    ],
    
  },
  {
    id: "mossberg500",
    name: "莫斯伯格 500",
    nameEn: "Mossberg 500",
    category: "霰弹枪",
    type: "real",
    year: 1960,
    country: "美国",
    inventor: "莫斯伯格公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/PEO_Mossberg_590A1.jpg/960px-PEO_Mossberg_590A1.jpg",
    imageAlt: "莫斯伯格 500 霰弹枪照片",
    usage: "美国常见的泵动霰弹枪，家用、打猎和运动都可以见到。",
    originStory: "莫斯伯格 500 在 1960 年推出，和雷明顿 870 竞争。它的安全设计在扳机护圈上，操作方便。",
    facts: [
      "莫斯伯格 500 是雷明顿 870 的主要竞争对手。",
      "它的保险按钮位置很受射手喜欢。",
      "它有很多不同长度和用途的版本。"
    ],
    coolFacts: [
      "它和雷明顿 870 是「死对头」！",
      "它的安全开关在扳机旁边，很方便。"
    ],
    
  },
  {
    id: "benellim4",
    name: "贝内利 M4",
    nameEn: "Benelli M4",
    category: "霰弹枪",
    type: "real",
    year: 1999,
    country: "意大利",
    inventor: "贝内利公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Benelli_M4_Super_90.jpg/960px-Benelli_M4_Super_90.jpg",
    imageAlt: "贝内利 M4 霰弹枪照片",
    usage: "意大利设计的半自动霰弹枪，被美国海军陆战队采用。",
    originStory: "贝内利 M4 在 1999 年被美国海军陆战队选中，编号 M1014。它是半自动的，射速比泵动霰弹枪快。",
    facts: [
      "美国海军陆战队给它的编号是 M1014。",
      "它是半自动霰弹枪，不需要手动拉护木。",
      "贝内利是意大利著名的枪械公司。"
    ],
    coolFacts: [
      "美国海军陆战队用这把枪！",
      "半自动意思是扣一下扳机打一枪，不用手动上膛。"
    ],
    
  },

  // ========== 冲锋枪 ==========
  {
    id: "mp5",
    name: "MP5",
    nameEn: "Heckler & Koch MP5",
    category: "冲锋枪",
    type: "real",
    year: 1966,
    country: "德国",
    inventor: "黑克勒-科赫公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Heckler_%26_Koch_MP5-1.jpg/960px-Heckler_%26_Koch_MP5-1.jpg",
    imageAlt: "MP5 冲锋枪照片",
    usage: "德国设计的冲锋枪，被特警和特种部队广泛使用。",
    originStory: "MP5 在 1966 年由德国黑克勒-科赫公司推出。它射速可控、后坐力小，成为特警和特种部队的经典武器。",
    facts: [
      "MP5 是世界上最有名冲锋枪之一。",
      "它发射的是手枪子弹。",
      "很多国家的特警都使用它。"
    ],
    coolFacts: [
      "电影里特警冲进房间时，经常拿的就是 MP5。",
      "它的后坐力很小，所以打得很准。"
    ],
    
  },
  {
    id: "uzi",
    name: "乌兹",
    nameEn: "Uzi",
    category: "冲锋枪",
    type: "real",
    year: 1954,
    country: "以色列",
    inventor: "乌兹·盖尔",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uzi_of_the_israeli_armed_forces.jpg/960px-Uzi_of_the_israeli_armed_forces.jpg",
    imageAlt: "乌兹冲锋枪照片",
    usage: "以色列设计的冲锋枪，体积小巧但射速很快。",
    originStory: "乌兹冲锋枪在 1954 年由以色列军官乌兹·盖尔设计。它的弹匣插在握把里，所以枪身很短。",
    facts: [
      "乌兹冲锋枪是以色列设计师乌兹·盖尔的名字命名的。",
      "它的弹匣装在握把里面。",
      "它曾被很多国家的军队和警察使用。"
    ],
    coolFacts: [
      "这把枪的设计师名字就叫乌兹！",
      "它的弹匣在握把里，所以枪身很短小。"
    ],
    
  },
  {
    id: "p90",
    name: "P90",
    nameEn: "FN P90",
    category: "冲锋枪",
    type: "real",
    year: 1990,
    country: "比利时",
    inventor: "FN 公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/P90_Official_No_Bg.png/960px-P90_Official_No_Bg.png",
    imageAlt: "FN P90 冲锋枪照片",
    usage: "比利时 FN 公司设计的个人防卫武器，外形像盒子。",
    originStory: "P90 在 1990 年推出，专门为车辆驾驶员、后勤人员设计。它的外形很特别，子弹形状像小飞镖。",
    facts: [
      "P90 的弹匣装在枪身顶部。",
      "它使用的子弹形状很特别，像飞镖。",
      "它的外形非常科幻。"
    ],
    coolFacts: [
      "P90 的子弹头是尖的，弹壳是塑料的！",
      "它的弹匣横放在枪顶上，子弹会转个弯进入枪膛。"
    ],
    
  },

  // ========== 机枪 ==========
  {
    id: "m249",
    name: "M249",
    nameEn: "M249 SAW",
    category: "机枪",
    type: "real",
    year: 1984,
    country: "美国/比利时",
    inventor: "FN 公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/FN_MINIMI_Standard_Right.jpg/960px-FN_MINIMI_Standard_Right.jpg",
    imageAlt: "M249 班用自动武器照片",
    usage: "美国军队使用的班用自动武器，为步兵小队提供持续火力。",
    originStory: "M249 在 1984 年被美军采用，原型是比利时 FN Minimi 机枪。它使用步枪子弹，可以由一名士兵携带。",
    facts: [
      "M249 是比利时 FN Minimi 的美国版本。",
      "它使用弹链或弹匣供弹。",
      "它是步兵小队的重要火力支援。"
    ],
    coolFacts: [
      "它的弹链像一条金属小蛇一样 feeding 进枪里。",
      "换枪管的时候要戴厚手套，因为很烫。"
    ],
    
  },
  {
    id: "mg42",
    name: "MG42",
    nameEn: "MG42",
    category: "机枪",
    type: "real",
    year: 1942,
    country: "德国",
    inventor: "德国军备局",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/MG42-1.jpg/960px-MG42-1.jpg",
    imageAlt: "MG42 通用机枪照片",
    usage: "二战中德国使用的通用机枪，射速极快。",
    originStory: "MG42 在 1942 年投入使用，以极高的射速闻名。它的枪声像撕裂布匹一样，盟军士兵给它起了外号。",
    facts: [
      "MG42 的射速非常快，每分钟可以发射上千发子弹。",
      "它使用冲压零件制造，生产成本低。",
      "二战后它的设计影响了很多机枪。"
    ],
    coolFacts: [
      "它的枪声像撕布一样！",
      "它可以很快更换枪管，只要几秒钟。"
    ],
    
  },
  {
    id: "pkm",
    name: "PKM",
    nameEn: "PKM",
    category: "机枪",
    type: "real",
    year: 1961,
    country: "苏联",
    inventor: "卡拉什尼科夫团队",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/SpB-Museum-artillery-114.jpg/960px-SpB-Museum-artillery-114.jpg",
    imageAlt: "PKM 通用机枪照片",
    usage: "苏联设计的通用机枪，是世界上使用最广泛的机枪之一。",
    originStory: "PKM 在 1961 年被苏联采用，由卡拉什尼科夫团队设计。它结构简单、重量轻，可以和 AK-47 共享部分设计思路。",
    facts: [
      "PKM 是世界上最常见的通用机枪之一。",
      "它使用的子弹和莫辛-纳甘、SVD 相同。",
      "很多国家至今仍在使用。"
    ],
    coolFacts: [
      "它和 AK-47 是同一个设计团队的孩子！",
      "它的三脚架可以拆下来当铲子用。"
    ],
    
  },

  // ========== 历史节点枪械 ==========
  {
    id: "gunpowder",
    name: "火药与早期火器",
    nameEn: "Gunpowder and Early Firearms",
    category: "历史枪械",
    type: "timeline",
    year: 900,
    country: "中国",
    inventor: "中国古代炼丹家",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Black_Powder-1.JPG/960px-Black_Powder-1.JPG",
    imageAlt: "古代火药与火器示意图",
    usage: "火药是中国古代四大发明之一，后来发展出火箭、火炮和最早的枪。",
    originStory: "中国古代炼丹家在寻找长生不老药时意外发明了火药。宋朝时期，中国人开始用火药制作火箭和管形火器，这是枪的雏形。",
    facts: [
      "火药是中国古代四大发明之一。",
      "最早的管形火器出现在中国宋朝。",
      "火药后来传到欧洲，改变了整个世界。"
    ],
    coolFacts: [
      "火药本来是想做长生不老药，结果变成了火药！",
      "最早的枪管是用竹子做的。"
    ],
    
  },
  {
    id: "matchlock",
    name: "火绳枪",
    nameEn: "Matchlock",
    category: "历史枪械",
    type: "timeline",
    year: 1400,
    country: "欧洲/中国",
    inventor: "不详",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/PS8004046.jpg/960px-PS8004046.jpg",
    imageAlt: "火绳枪照片",
    usage: "最早能可靠发射的枪之一，用火绳点燃火药。",
    originStory: "火绳枪在 15 世纪出现。它用一根燃烧的火绳来点燃火药。虽然点火慢，但比早期的火门枪可靠多了。",
    facts: [
      "火绳枪需要一根燃烧的火绳才能发射。",
      "下雨天火绳容易熄灭，所以不太好用。",
      "它在 16 世纪被欧洲军队广泛使用。"
    ],
    coolFacts: [
      "士兵打仗时要随身带很多火绳。",
      "火绳枪的射手身边总是冒着烟。"
    ],
    
  },
  {
    id: "flintlock",
    name: "燧发枪",
    nameEn: "Flintlock",
    category: "历史枪械",
    type: "timeline",
    year: 1600,
    country: "欧洲",
    inventor: "不详",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Musee-historique-lausanne-img_0086.jpg/960px-Musee-historique-lausanne-img_0086.jpg",
    imageAlt: "燧发枪照片",
    usage: "用火石撞击产生火花点燃火药，比火绳枪更可靠。",
    originStory: "燧发枪在 17 世纪流行起来。它用燧石撞击钢片产生火花，不再依赖燃烧的火绳，下雨天也能用。",
    facts: [
      "燧发枪用火石打火，而不是火绳。",
      "它让士兵在雨雪天也能射击。",
      "美国独立战争和拿破仑战争中都用到了燧发枪。"
    ],
    coolFacts: [
      "打火的时候会有漂亮的火花！",
      "海盗和牛仔时代的枪很多都是燧发枪。"
    ],
    
  },
  {
    id: "gatling",
    name: "加特林机枪",
    nameEn: "Gatling Gun",
    category: "历史枪械",
    type: "timeline",
    year: 1861,
    country: "美国",
    inventor: "理查德·加特林",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Fort_Laramie_National_Historic_Site_Gatling_gun_16-9-2014_15-26-03.jpg/960px-Fort_Laramie_National_Historic_Site_Gatling_gun_16-9-2014_15-26-03.jpg",
    imageAlt: "加特林机枪照片",
    usage: "美国内战时期出现的早期机枪，多个枪管轮流发射。",
    originStory: "加特林机枪由美国医生理查德·加特林在 1861 年发明。他希望用一台枪代替很多士兵，从而减少战争伤亡。但实际上，它让战争变得更残酷。",
    facts: [
      "加特林是一个医生发明的。",
      "它有多个枪管，用手摇动发射。",
      "它是现代机枪的前身之一。"
    ],
    coolFacts: [
      "发明它的人是想让战争死更少的人！",
      "摇动手柄就能让枪管转起来连续射击。"
    ],
    
  },
  {
    id: "maxim",
    name: "马克沁机枪",
    nameEn: "Maxim Gun",
    category: "历史枪械",
    type: "timeline",
    year: 1884,
    country: "英国/美国",
    inventor: "海勒姆·马克沁",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Maxim_gun%2C_Georgian_national_museum.JPG/960px-Maxim_gun%2C_Georgian_national_museum.JPG",
    imageAlt: "马克沁机枪照片",
    usage: "第一支利用后坐力自动连续射击的机枪，改变了战争。",
    originStory: "美国人海勒姆·马克沁在 1884 年发明了马克沁机枪。它利用子弹发射时的后坐力自动完成上膛、发射、抛壳，是人类第一支真正的自动武器。",
    facts: [
      "马克沁机枪是第一支真正的自动机枪。",
      "它利用发射子弹的后坐力自动工作。",
      "它改变了 19 世纪末和 20 世纪初的战争。"
    ],
    coolFacts: [
      "它开火时枪管会后坐，像自己推自己一样！",
      "早期版本要用水给枪管降温。"
    ],
    
  },

  // ========== 游戏枪械 ==========
  {
    id: "pubg_m416",
    name: "PUBG 里的 M416",
    nameEn: "M416 in PUBG",
    category: "游戏里的枪",
    type: "game",
    year: 2005,
    country: "德国",
    inventor: "黑克勒-科赫公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/HK416N.png/960px-HK416N.png",
    imageAlt: "HK416 步枪照片",
    usage: "游戏《绝地求生》中的常用步枪，原型是德国 HK416。",
    originStory: "HK416 是德国黑克勒-科赫公司在 2005 年推出的步枪。它把 M4 的机匣和 G36 的活塞系统结合在一起，比 M4 更可靠。",
    facts: [
      "HK416 的真实名字不是 M416，游戏里改了一个字母。",
      "美国海豹突击队用 HK416 完成了著名的任务。",
      "它可以在水里短时间浸泡后继续射击。"
    ],
    coolFacts: [
      "游戏里的 M416 后坐力很小，但真枪后坐力是真实存在的。",
      "海豹突击队真的用过这把枪！"
    ],
    gameName: "PUBG（绝地求生）",
    realWorldCounterpart: "HK416"
  },
  {
    id: "pubg_kar98k",
    name: "PUBG 里的 Kar98k",
    nameEn: "Kar98k in PUBG",
    category: "游戏里的枪",
    type: "game",
    year: 1935,
    country: "德国",
    inventor: "毛瑟公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Kar_98K_AM021488_noBG.png/960px-Kar_98K_AM021488_noBG.png",
    imageAlt: "Kar98k 步枪照片",
    usage: "游戏《绝地求生》中的栓动狙击步枪，原型是二战德国 Kar98k。",
    originStory: "Kar98k 是德国在 1935 年采用的栓动步枪，二战中德军士兵普遍使用它。它的设计来自著名的毛瑟步枪家族。",
    facts: [
      "Kar98k 是二战时德国士兵的标准步枪。",
      "它是毛瑟步枪家族的一员。",
      "游戏里它是一枪一枪的栓动步枪。"
    ],
    coolFacts: [
      "这把枪已经有 80 多年历史了！",
      "它的拉机柄有一个圆圆的球，很好认。"
    ],
    gameName: "PUBG（绝地求生）",
    realWorldCounterpart: "Kar98k"
  },
  {
    id: "pubg_awm",
    name: "PUBG 里的 AWM",
    nameEn: "AWM in PUBG",
    category: "游戏里的枪",
    type: "game",
    year: 1996,
    country: "英国",
    inventor: "精密国际公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/AWM-338-white.jpg/960px-AWM-338-white.jpg",
    imageAlt: "AWM 狙击步枪照片",
    usage: "游戏《绝地求生》中的强力狙击枪，原型是英国 AWM。",
    originStory: "AWM 是英国精密国际公司设计的 Arctic Warfare Magnum 狙击步枪，使用大威力马格南子弹，适合远距离精确射击。",
    facts: [
      "AWM 的 M 代表 Magnum，是大威力子弹的意思。",
      "它在很冷的地方也能正常工作。",
      "游戏里的 AWM 威力很大，但子弹很少。"
    ],
    coolFacts: [
      "AWM 保持着超远距离射击的世界纪录！",
      "它的枪身常常是绿色的，很好看。"
    ],
    gameName: "PUBG（绝地求生）",
    realWorldCounterpart: "AWM"
  },
  {
    id: "cs_ak47",
    name: "CS 里的 AK-47",
    nameEn: "AK-47 in CS",
    category: "游戏里的枪",
    type: "game",
    year: 1947,
    country: "苏联",
    inventor: "米哈伊尔·卡拉什尼科夫",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/AK-47_type_II_noBG.png/960px-AK-47_type_II_noBG.png",
    imageAlt: "AK-47 步枪照片",
    usage: "游戏《反恐精英》中的经典恐怖分子步枪，原型是真实的 AK-47。",
    originStory: "真实的 AK-47 由苏联士兵卡拉什尼科夫设计，是世界上产量最大的步枪之一。游戏里它威力大、后坐力也大。",
    facts: [
      "CS 里的 AK-47 和真实 AK-47 外形很像。",
      "游戏里它威力大，一枪爆头。",
      "真实 AK-47 的后坐力会让枪口跳得很高。"
    ],
    coolFacts: [
      "CS 里 AK-47 的声音和真枪有点像，但没那么响。",
      "游戏里恐怖分子用 AK，警察用 M4，这是游戏设定，不是真实世界。"
    ],
    gameName: "CS（反恐精英）",
    realWorldCounterpart: "AK-47"
  },
  {
    id: "cs_m4a4",
    name: "CS 里的 M4A4",
    nameEn: "M4A4 in CS",
    category: "游戏里的枪",
    type: "game",
    year: 1994,
    country: "美国",
    inventor: "柯尔特公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/PEO_M4_Carbine_RAS_M68_CCO.png/960px-PEO_M4_Carbine_RAS_M68_CCO.png",
    imageAlt: "M4A1 卡宾枪照片",
    usage: "游戏《反恐精英》中的警察步枪，原型是 M4A1。",
    originStory: "真实的 M4A1 是美国军队的卡宾枪。CS 里的 M4A4 是游戏里的名字，现实中没有 M4A4 这个官方型号。",
    facts: [
      "现实中没有 M4A4 这个型号，游戏做了改动。",
      "它的原型 M4A1 是美军广泛使用的卡宾枪。",
      "游戏里它射速快、稳定。"
    ],
    coolFacts: [
      "M4A4 这个名字是游戏编出来的！",
      "真实 M4A1 可以装上消音器。"
    ],
    gameName: "CS（反恐精英）",
    realWorldCounterpart: "M4A1"
  },
  {
    id: "cs_awp",
    name: "CS 里的 AWP",
    nameEn: "AWP in CS",
    category: "游戏里的枪",
    type: "game",
    year: 1982,
    country: "英国",
    inventor: "精密国际公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ef/Arctic_Warfare_Police_Model.jpg",
    imageAlt: "AWP 狙击步枪照片",
    usage: "游戏《反恐精英》中的经典狙击枪，原型是英国 AWP。",
    originStory: "真实的 AWP 是英国精密国际公司生产的狙击步枪，警察版本叫 AWP。游戏里它威力巨大，但价格很贵。",
    facts: [
      "CS 里的 AWP 一枪能打很多血。",
      "真实 AWP 是警察和特种部队使用的狙击枪。",
      "它的枪身经常是绿色的。"
    ],
    coolFacts: [
      "AWP 是「北极作战警察版」的缩写。",
      "游戏里开枪后要拉一下枪栓，这和真枪一样。"
    ],
    gameName: "CS（反恐精英）",
    realWorldCounterpart: "AWP"
  },
  {
    id: "cs_deagle",
    name: "CS 里的沙漠之鹰",
    nameEn: "Desert Eagle in CS",
    category: "游戏里的枪",
    type: "game",
    year: 1982,
    country: "美国/以色列",
    inventor: "马格南研究所",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/DesertEagle_50AE.jpg/960px-DesertEagle_50AE.jpg",
    imageAlt: "沙漠之鹰手枪照片",
    usage: "游戏《反恐精英》中的强力手枪，原型是沙漠之鹰。",
    originStory: "真实的沙漠之鹰威力很大、体积也很大。游戏里它一枪能打很多血，但后坐力也很大。",
    facts: [
      "沙漠之鹰是 CS 里威力最大的手枪之一。",
      "真实沙漠之鹰很重，后坐力很大。",
      "它更多出现在电影和游戏中，实战很少用。"
    ],
    coolFacts: [
      "CS 里它开枪的声音很响！",
      "真实沙漠之鹰一枪能把西瓜打爆。"
    ],
    gameName: "CS（反恐精英）",
    realWorldCounterpart: "Desert Eagle"
  },
  {
    id: "fortnite_scar",
    name: "Fortnite 里的 SCAR",
    nameEn: "SCAR in Fortnite",
    category: "游戏里的枪",
    type: "game",
    year: 2004,
    country: "比利时/美国",
    inventor: "FN 公司",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/29/ScarSandiaPix.JPG",
    imageAlt: "FN SCAR 步枪照片",
    usage: "游戏《堡垒之夜》中的突击步枪，原型是比利时 FN SCAR。",
    originStory: "真实的 FN SCAR 是比利时 FN 公司为美国特种部队设计的模块化步枪，可以更换枪管和部件，适应不同任务。",
    facts: [
      "SCAR 代表「特种作战部队战斗突击步枪」。",
      "真实 SCAR 可以换不同长度的枪管。",
      "游戏里它是一把常用的突击步枪。"
    ],
    coolFacts: [
      "SCAR 有两兄弟：L 轻型和 H 重型，用不同子弹。",
      "游戏里它的样子和真枪很像，但颜色更鲜艳。"
    ],
    gameName: "Fortnite（堡垒之夜）",
    realWorldCounterpart: "FN SCAR"
  }
];

// 冷知识题库：每天随机展示
const DAILY_FACTS = [
  "火药是中国古代炼丹家意外发明的，本来想炼长生不老药。",
  "AK-47 的设计师卡拉什尼科夫是一名坦克兵，受伤住院时开始设计步枪。",
  "加特林机枪是一个医生发明的，他希望减少战争中的伤亡。",
  "沙漠之鹰虽然很有名，但军队和警察其实很少用它，因为它太大太重。",
  "P90 的子弹形状像小飞镖，弹壳是塑料的。",
  "左轮手枪的弹巢会转动，像一个小风车。",
  "M1 加兰德打完最后一发子弹会发出「叮」的一声。",
  "贝雷塔公司已经 500 岁了，是世界上最古老的枪厂。",
  "马克沁机枪利用子弹的后坐力自动连续射击，是第一支真正的自动枪。",
  "狙击手的训练比枪更重要，他们要非常耐心和冷静。"
];

// 安全提醒（仅用于首页等集中场景，不重复出现在每把枪中）
const RESPONSIBILITY_TIPS = [
  "真枪很危险，只有大人能碰。",
  "看到真枪要立刻告诉身边的大人。",
  "游戏里的枪是虚拟的，真实世界完全不同。"
];

// 历史小知识
const HISTORY_TIPS = [
  "火药是中国四大发明之一。",
  "最早的枪管是用竹子做的。",
  "燧发枪让士兵不再担心火绳被雨淋湿。",
  "二战中美国士兵信任 M1 加兰德步枪。",
  "AK-47 是世界上产量最大的步枪之一。"
];

// 配置常量
const CONFIG = {
  // 收藏进度
  storageKey: "gunsMuseumProgress",
  // 玩家档案（等级、分数、徽章、每日挑战）
  playerProfileKey: "gunsMuseumPlayer",
  // 每个小游戏的闯关题目数
  gameLevelCount: 8,
  // 连对加分倍数（范围 1.2x - 2.0x）
  comboBonus: 1.5,
  // 等级称号阈值（累计分数）
  levelThresholds: [0, 100, 300, 600],
  levelTitles: ["见习探险家", "枪械学徒", "枪械小达人", "枪械大师"],
  // 徽章定义
  badgeDefinitions: [
    { id: "eyeKing", name: "眼力王", condition: "quizCorrectTotal", threshold: 5, desc: "猜枪游戏累计答对 5 题" },
    { id: "sorter", name: "分类专家", condition: "oddCorrectTotal", threshold: 5, desc: "找不同游戏累计答对 5 题" },
    { id: "historian", name: "历史通", condition: "compareCorrectTotal", threshold: 5, desc: "比一比游戏累计答对 5 题" },
    { id: "dailyHero", name: "每日勇者", condition: "dailyChallengeCompleted", threshold: 1, desc: "完成一次每日挑战" }
  ]
};

// 导出（浏览器环境直接使用全局变量）
if (typeof module !== "undefined" && module.exports) {
  module.exports = { GUNS_DATA, DAILY_FACTS, RESPONSIBILITY_TIPS, HISTORY_TIPS, CONFIG };
}
