import { defineStore } from "pinia";

// 各店铺专属菜单（key = 首页菜品 title）
const STORE_MENUS = {
  麻辣烫: [
    { title: "招牌麻辣烫", price: "28", sales: "3256", label: ["超人气"] },
    { title: "番茄麻辣烫", price: "26", sales: "2103", label: ["新品"] },
    { title: "酸辣粉", price: "15", sales: "1876", label: ["酸辣开胃"] },
    { title: "红油抄手", price: "18", sales: "1234", label: ["店家推荐"] },
    { title: "冰粉", price: "8", sales: "4567", label: ["解辣必备"] },
    { title: "酸梅汤", price: "6", sales: "8901", label: ["解辣必备"] },
  ],
  黄焖鸡米饭: [
    { title: "招牌黄焖鸡", price: "22", sales: "4102", label: ["招牌必点"] },
    { title: "微辣黄焖鸡", price: "24", sales: "1890", label: ["微辣鲜香"] },
    { title: "黄焖排骨", price: "28", sales: "1567", label: ["新品"] },
    { title: "黄焖豆腐", price: "15", sales: "2345", label: ["素菜必点"] },
    { title: "米饭", price: "2", sales: "9999", label: ["主食"] },
    { title: "紫菜蛋花汤", price: "5", sales: "6543", label: ["汤品"] },
  ],
  兰州牛肉面: [
    { title: "招牌牛肉面", price: "16", sales: "5631", label: ["老字号"] },
    { title: "加肉牛肉面", price: "25", sales: "3210", label: ["肉食者爱"] },
    { title: "凉皮", price: "10", sales: "4321", label: ["夏日爽口"] },
    { title: "肉夹馍", price: "12", sales: "5678", label: ["黄金搭档"] },
    { title: "羊肉串×5", price: "15", sales: "2345", label: ["烧烤"] },
    { title: "自制酸奶", price: "6", sales: "3456", label: ["解腻"] },
  ],
  麻辣香锅: [
    { title: "自选麻辣香锅", price: "35", sales: "1987", label: ["自由搭配"] },
    { title: "午餐肉", price: "8", sales: "3456", label: ["荤菜"] },
    { title: "牛肉卷", price: "15", sales: "2345", label: ["荤菜"] },
    { title: "金针菇", price: "6", sales: "4567", label: ["素菜"] },
    { title: "土豆片", price: "5", sales: "5678", label: ["素菜"] },
    { title: "冰可乐", price: "5", sales: "7890", label: ["饮品"] },
  ],
  寿司拼盘: [
    { title: "三文鱼刺身", price: "42", sales: "876", label: ["精致日料"] },
    { title: "金枪鱼寿司", price: "35", sales: "654", label: ["人气单品"] },
    { title: "鳗鱼饭", price: "38", sales: "432", label: ["主食"] },
    { title: "味噌汤", price: "12", sales: "543", label: ["汤品"] },
    { title: "枝豆", price: "8", sales: "321", label: ["小菜"] },
  ],
  螺蛳粉: [
    { title: "原味螺蛳粉", price: "15", sales: "7234", label: ["灵魂酸笋"] },
    { title: "加臭加辣螺蛳粉", price: "18", sales: "4567", label: ["重口味"] },
    { title: "螺蛳粉+鸭脚", price: "22", sales: "3210", label: ["豪华版"] },
    { title: "炸腐竹", price: "5", sales: "5678", label: ["加料"] },
    { title: "酸笋", price: "4", sales: "6789", label: ["加料"] },
  ],
  韩式炸鸡: [
    { title: "原味炸鸡", price: "39", sales: "1532", label: ["外酥里嫩"] },
    { title: "甜辣炸鸡", price: "42", sales: "2103", label: ["人气之选"] },
    { title: "蜂蜜芥末炸鸡", price: "45", sales: "987", label: ["新品"] },
    { title: "炒年糕", price: "15", sales: "1234", label: ["韩式经典"] },
    { title: "可乐", price: "6", sales: "5678", label: ["饮品"] },
  ],
  手工水饺: [
    { title: "猪肉白菜水饺", price: "18", sales: "8921", label: ["皮薄馅大"] },
    { title: "韭菜鸡蛋水饺", price: "16", sales: "5678", label: ["素馅首选"] },
    { title: "三鲜水饺", price: "22", sales: "3456", label: ["鲜美"] },
    { title: "酸辣汤", price: "8", sales: "2345", label: ["汤品"] },
    { title: "小菜拼盘", price: "10", sales: "1234", label: ["凉菜"] },
  ],
  意式披萨套餐: [
    { title: "玛格丽特披萨", price: "48", sales: "2341", label: ["芝士拉丝"] },
    { title: "意式肉酱面", price: "32", sales: "1876", label: ["经典主食"] },
    { title: "凯撒沙拉", price: "18", sales: "987", label: ["轻食"] },
    { title: "提拉米苏", price: "22", sales: "1567", label: ["甜品"] },
  ],
  腊味煲仔饭: [
    { title: "腊味煲仔饭", price: "25", sales: "3678", label: ["锅巴焦香"] },
    { title: "排骨煲仔饭", price: "28", sales: "2345", label: ["人气之选"] },
    { title: "窝蛋牛肉饭", price: "30", sales: "1876", label: ["新品"] },
    { title: "老火靓汤", price: "12", sales: "3210", label: ["汤品"] },
    { title: "白灼青菜", price: "6", sales: "4567", label: ["素菜"] },
  ],
  重庆酸辣粉: [
    { title: "经典酸辣粉", price: "12", sales: "9876", label: ["酸辣开胃"] },
    { title: "牛肉酸辣粉", price: "18", sales: "3456", label: ["加肉版"] },
    { title: "肥肠酸辣粉", price: "20", sales: "2345", label: ["重口味"] },
    { title: "凉面", price: "8", sales: "5678", label: ["夏日爽口"] },
    { title: "冰汤圆", price: "6", sales: "4321", label: ["甜品"] },
  ],
  香辣烤鱼: [
    { title: "香辣烤鱼", price: "68", sales: "1123", label: ["活鱼现烤"] },
    { title: "蒜香烤鱼", price: "68", sales: "987", label: ["蒜香四溢"] },
    { title: "配菜拼盘", price: "22", sales: "765", label: ["荤素搭配"] },
    { title: "宽粉", price: "12", sales: "654", label: ["加料"] },
    { title: "金针菇", price: "8", sales: "876", label: ["加料"] },
    { title: "冰饮料", price: "6", sales: "432", label: ["饮品"] },
  ],
  火锅双人餐: [
    { title: "火锅双人餐", price: "128", sales: "4567", label: ["配菜齐全"] },
    { title: "精品肥牛", price: "32", sales: "3456", label: ["必点荤菜"] },
    { title: "虾滑", price: "28", sales: "2345", label: ["人气单品"] },
    { title: "鲜毛肚", price: "25", sales: "1987", label: ["火锅必备"] },
    { title: "蔬菜拼盘", price: "18", sales: "3210", label: ["素菜"] },
    { title: "酸梅汤", price: "12", sales: "5678", label: ["解辣饮品"] },
  ],
  麻辣小龙虾: [
    { title: "麻辣小龙虾", price: "58", sales: "2891", label: ["蒜香麻辣可选"] },
    { title: "蒜香小龙虾", price: "62", sales: "2103", label: ["不辣之选"] },
    { title: "十三香小龙虾", price: "65", sales: "1876", label: ["经典口味"] },
    { title: "冰啤酒", price: "10", sales: "3456", label: ["绝配"] },
    { title: "凉拌黄瓜", price: "8", sales: "2345", label: ["凉菜"] },
    { title: "馒头片", price: "5", sales: "4567", label: ["主食"] },
  ],
};

// 各店铺评价（key = 首页菜品 title）
const STORE_REVIEWS = {
  麻辣烫: [
    { user: "吃货小王", rating: 5, date: "2026-06-08", content: "汤底浓郁，麻辣味十足！配菜新鲜，分量也够，一个人吃得很饱。" },
    { user: "外卖达人", rating: 4, date: "2026-06-06", content: "味道不错，就是送过来有点凉了，建议趁热吃。包装很严实没有洒。" },
    { user: "小李小李", rating: 5, date: "2026-06-03", content: "已经是第三次点了，每次水准都很稳定。酸辣粉也是一绝！" },
  ],
  黄焖鸡米饭: [
    { user: "午饭选手", rating: 5, date: "2026-06-07", content: "黄焖鸡米饭天花板！汤汁拌饭绝了，鸡肉嫩滑入味，分量足。" },
    { user: "加班人", rating: 4, date: "2026-06-05", content: "工作日午餐首选，出餐快味道好。微辣刚刚好，不会太刺激。" },
    { user: "美食侦探", rating: 5, date: "2026-06-01", content: "招牌黄焖鸡确实好吃，黄焖排骨也很惊喜，会回购！" },
  ],
  兰州牛肉面: [
    { user: "西北胃", rating: 5, date: "2026-06-08", content: "正宗！汤清味浓，面条筋道，牛肉片给得不少，和我在兰州吃的很像。" },
    { user: "面食爱好者", rating: 4, date: "2026-06-04", content: "加肉版很过瘾，凉皮夏天吃太爽了。就是配送时间长了一点。" },
  ],
  麻辣香锅: [
    { user: "辣不怕", rating: 5, date: "2026-06-07", content: "自选模式太棒了，想吃什么加什么。牛肉卷和午餐肉必点，香辣入味！" },
    { user: "干饭人", rating: 4, date: "2026-06-05", content: "两个人吃了不到100块很划算，金针菇和土豆片吸满汤汁超级下饭。" },
  ],
  寿司拼盘: [
    { user: "日料控", rating: 5, date: "2026-06-06", content: "三文鱼新鲜肥美，切得很厚实。金枪鱼寿司的醋饭比例刚好，很正宗。" },
    { user: "小清新", rating: 4, date: "2026-06-03", content: "摆盘精致，味道在线。味噌汤稍微咸了一点点，其他都很好。" },
  ],
  螺蛳粉: [
    { user: "臭味相投", rating: 5, date: "2026-06-08", content: "灵魂酸笋！就是这个味！加臭加辣版真的太过瘾了，腐竹吸满汤汁绝了。" },
    { user: "新手上路", rating: 4, date: "2026-06-05", content: "第一次吃螺蛳粉，比想象中好吃！鸭脚软烂入味，就是吃完房间臭了半天哈哈。" },
  ],
  韩式炸鸡: [
    { user: "炸鸡星人", rating: 5, date: "2026-06-07", content: "蜂蜜芥末味太上头了！外皮酥脆里面多汁，年糕也软糯，追剧必备。" },
    { user: "甜辣党", rating: 5, date: "2026-06-04", content: "甜辣口味是永远的神，分量很足一份够两个人吃。下次试试原味的。" },
  ],
  手工水饺: [
    { user: "饺子大王", rating: 5, date: "2026-06-08", content: "皮薄馅大是真的，猪肉白菜的最经典。蘸醋吃绝配，一份18个够饱。" },
    { user: "东北人", rating: 4, date: "2026-06-06", content: "有妈妈包的味道！三鲜的虾仁很大颗，韭菜鸡蛋的也很鲜美。" },
    { user: "小吃货", rating: 5, date: "2026-06-02", content: "酸辣汤和饺子是绝配，小菜拼盘也意外好吃。这家店已经成为我的食堂了。" },
  ],
  意式披萨套餐: [
    { user: "西餐胃", rating: 5, date: "2026-06-07", content: "玛格丽特披萨芝士可以拉丝！意面酱汁浓郁，凯撒沙拉清爽解腻。" },
    { user: "甜品控", rating: 5, date: "2026-06-05", content: "提拉米苏是亮点！咖啡味浓郁不甜腻。披萨饼底薄脆，上面料很足。" },
  ],
  腊味煲仔饭: [
    { user: "广式爱好者", rating: 5, date: "2026-06-06", content: "锅巴焦香脆，腊味油润咸香。送的酱油淋上去拌一拌，香到舔碗！" },
    { user: "米饭星人", rating: 4, date: "2026-06-03", content: "排骨煲仔饭的排骨软烂脱骨，就是等的时间有点久，不过现做值得。" },
  ],
  重庆酸辣粉: [
    { user: "酸辣上瘾", rating: 5, date: "2026-06-08", content: "酸辣开胃四个字不是吹的，粉条Q弹爽滑，花生碎和榨菜增加了口感。" },
    { user: "粉面双修", rating: 4, date: "2026-06-04", content: "牛肉版的肉量很足，凉面夏天吃正合适。冰汤圆甜甜的解辣刚好。" },
  ],
  香辣烤鱼: [
    { user: "烤鱼达人", rating: 5, date: "2026-06-07", content: "活鱼现烤就是不一样！鱼肉鲜嫩入味，配菜拼盘分量大，两个人吃撑了。" },
    { user: "蒜香迷", rating: 5, date: "2026-06-05", content: "蒜香烤鱼太香了，宽粉吸满汤汁是灵魂！金针菇也超好吃，强烈推荐。" },
  ],
  火锅双人餐: [
    { user: "火锅狂魔", rating: 5, date: "2026-06-08", content: "配菜真的很齐全，两个人吃得超级饱。肥牛品质好，毛肚新鲜爽脆！" },
    { user: "冬天必备", rating: 4, date: "2026-06-06", content: "虾滑Q弹，蔬菜拼盘新鲜。酸梅汤配火锅是永远的神。会再点的！" },
  ],
  麻辣小龙虾: [
    { user: "小龙虾杀手", rating: 5, date: "2026-06-07", content: "个头大肉质紧实，麻辣味太正了！冰啤酒一配，夏天的快乐就这么简单。" },
    { user: "夜宵冠军", rating: 5, date: "2026-06-05", content: "蒜香的不辣但也很香，十三香的口味层次丰富。馒头片蘸汤汁绝了。" },
    { user: "剥虾高手", rating: 4, date: "2026-06-01", content: "分量比想象中多，两个人吃了半天。凉拌黄瓜爽口解腻，下次还来！" },
  ],
};

// 各店铺信息（key = 首页菜品 title）
const STORE_INFO = {
  麻辣烫: { address: "大学城美食街A区102号", hours: "10:00-22:00", phone: "138****6789", desc: "5年老店，专注川味麻辣烫，每日现熬骨汤，食材新鲜看得见。支持自选称重和套餐两种点餐方式。" },
  黄焖鸡米饭: { address: "科技园南路18号", hours: "09:30-21:00", phone: "159****2345", desc: "连锁品牌，全国200+门店。选用鲜嫩鸡腿肉，配以秘制酱料焖制，汤汁浓郁超下饭。" },
  兰州牛肉面: { address: "中山路步行街88号", hours: "06:00-20:00", phone: "135****8901", desc: "正宗兰州拉面师傅主理，面条纯手工拉制，牛骨清汤熬足8小时。一清二白三红四绿五黄，地道兰州味。" },
  麻辣香锅: { address: "万达广场负一楼美食区", hours: "10:30-22:30", phone: "186****3456", desc: "自由搭配，按重量计费。60+种新鲜食材任选，秘制香锅底料麻辣鲜香，人均30元吃到撑。" },
  寿司拼盘: { address: "CBD中心区国际大厦1楼", hours: "11:00-21:00", phone: "177****5678", desc: "主厨曾在日本研修5年，选用挪威进口三文鱼，每日新鲜到货。坚持传统手握寿司工艺。" },
  螺蛳粉: { address: "老街巷子口23号", hours: "09:00-23:00", phone: "133****7890", desc: "柳州人在本地开的正宗螺蛳粉店，酸笋自家腌制，汤底石螺+猪骨熬制6小时。加臭加辣才是灵魂！" },
  韩式炸鸡: { address: "大学城北门商业街56号", hours: "10:30-23:30", phone: "188****0123", desc: "韩式炸鸡专门店，选用冰鲜鸡肉，裹粉现炸。招牌甜辣、蜂蜜芥末、原味三种口味任选。" },
  手工水饺: { address: "老城区人民路112号", hours: "08:00-20:30", phone: "150****4567", desc: "20年手工水饺老店，每天现擀皮现包。猪肉白菜、韭菜鸡蛋、三鲜三种经典口味，皮薄馅大。" },
  意式披萨套餐: { address: "购物公园C区3楼", hours: "11:00-22:00", phone: "139****8901", desc: "意式手工薄底披萨，进口马苏里拉芝士，柴火窑炉烤制。意面、沙拉、甜品一应俱全。" },
  腊味煲仔饭: { address: "城南美食城2楼", hours: "10:00-21:00", phone: "158****2345", desc: "广式煲仔饭专门店，明火现煲，锅巴焦香。腊味选用皇上皇品牌，酱油是秘制配方。" },
  重庆酸辣粉: { address: "步行街小吃巷5号", hours: "09:00-22:00", phone: "176****6789", desc: "重庆师傅掌勺，红薯粉条纯手工制作。酸辣汤底用陈醋+辣椒油+花椒面调配，正宗山城味道。" },
  香辣烤鱼: { address: "滨江路美食街18号", hours: "11:00-23:00", phone: "199****0123", desc: "活鱼现杀现烤，保证新鲜。香辣、蒜香两种口味可选，配菜丰富，是聚餐首选。" },
  火锅双人餐: { address: "商业中心5楼", hours: "10:30-23:30", phone: "187****4567", desc: "正宗川味火锅，牛油锅底香气四溢。双人餐含10+种配菜，荤素搭配齐全，超值之选。" },
  麻辣小龙虾: { address: "夜市一条街12号", hours: "16:00-02:00", phone: "155****8901", desc: "盱眙龙虾产地直供，只只鲜活。麻辣、蒜香、十三香三种经典口味，配冰啤酒，完美夏夜。" },
};

export const useHomeStore = defineStore("home", {
  state: () => ({
    // 大分类
    big_sort: [
      { name: "美食", emoji: "🍜" },
      { name: "甜点饮品", emoji: "🧋" },
      { name: "超市便利", emoji: "🏪" },
      { name: "生鲜果蔬", emoji: "🥬" },
      { name: "买药", emoji: "💊" },
    ],
    // 小分类
    small_sort: [
      { name: "午餐", emoji: "🍱" },
      { name: "买酒", emoji: "🍺" },
      { name: "新鲜水果", emoji: "🍎" },
      { name: "汉堡披萨", emoji: "🍔" },
      { name: "休闲饮品", emoji: "☕" },
      { name: "夜宵", emoji: "🌙" },
      { name: "吐司", emoji: "🍞" },
      { name: "跑腿", emoji: "🏃" },
      { name: "美人佳丽", emoji: "💄" },
      { name: "全部分类", emoji: "📋" },
    ],
    // 收藏列表（存完整菜品对象）
    likedItems: [],
    // 当前选中的 tab 索引
    activeTab: 0,
    // 当前点击进入的菜品（店铺页用）
    selectedFood: null,
    // 购物车
    cart: [],
    // 用户信息
    user: null,  // null = 未登录，{ phone, nickname, avatar } = 已登录
    // 收货地址
    addresses: [
      { id: "a1", name: "张三", phone: "138****8888", address: "大学城美食街A区102号", isDefault: true },
      { id: "a2", name: "李四", phone: "159****6666", address: "科技园南路18号创新大厦B座", isDefault: false },
    ],
    // 订单列表（status: 'pending'=待支付 | 'paid'=待评价 | 'done'=已完成 | 'refund'=售后）
    orders: [],
    // 各店铺专属菜单（key = 菜品 title，value = 该店铺的菜单）
    // 放在 state 外面作为模块常量也可以，放 state 里方便 DevTools 查看
    // Tab 栏内容
    // 图片说明：使用 Unsplash Source API，按食物类型自动匹配图片
    // 每次访问同一 URL 返回相同的图片（sig 参数固定随机种子）
    centent_nav_list: [
      {
        tab: "天天神券",
        data: [
          {
            pic: "https://picsum.photos/300/225?random=101",
            banner: "https://picsum.photos/375/200?random=5001",
            title: "麻辣烫",
            sales: "3256",
            price: "28",
            label: ["超人气", "麻辣鲜香"],
          },
          {
            pic: "https://picsum.photos/300/225?random=102",
            banner: "https://picsum.photos/375/200?random=5002",
            title: "黄焖鸡米饭",
            sales: "4102",
            price: "22",
            label: ["招牌必点", "超下饭"],
          },
          {
            pic: "https://picsum.photos/300/225?random=103",
            banner: "https://picsum.photos/375/200?random=5003",
            title: "兰州牛肉面",
            sales: "5631",
            price: "16",
            label: ["老字号", "汤浓面筋道"],
          },
          {
            pic: "https://picsum.photos/300/225?random=104",
            banner: "https://picsum.photos/375/200?random=5004",
            title: "麻辣香锅",
            sales: "1987",
            price: "35",
            label: ["新店特惠", "自选食材"],
          },
        ],
      },
      {
        tab: "减配送费",
        data: [
          {
            pic: "https://picsum.photos/300/225?random=201",
            banner: "https://picsum.photos/375/200?random=5005",
            title: "寿司拼盘",
            sales: "876",
            price: "42",
            label: ["精致日料", "免配送费"],
          },
          {
            pic: "https://picsum.photos/300/225?random=202",
            banner: "https://picsum.photos/375/200?random=5006",
            title: "螺蛳粉",
            sales: "7234",
            price: "15",
            label: ["灵魂酸笋", "配送费立减"],
          },
          {
            pic: "https://picsum.photos/300/225?random=203",
            banner: "https://picsum.photos/375/200?random=5007",
            title: "韩式炸鸡",
            sales: "1532",
            price: "39",
            label: ["外酥里嫩", "满减叠加"],
          },
        ],
      },
      {
        tab: "点评高分",
        data: [
          {
            pic: "https://picsum.photos/300/225?random=301",
            banner: "https://picsum.photos/375/200?random=5008",
            title: "手工水饺",
            sales: "8921",
            price: "18",
            label: ["4.9分", "皮薄馅大"],
          },
          {
            pic: "https://picsum.photos/300/225?random=302",
            banner: "https://picsum.photos/375/200?random=5009",
            title: "意式披萨套餐",
            sales: "2341",
            price: "48",
            label: ["4.8分", "芝士拉丝"],
          },
          {
            pic: "https://picsum.photos/300/225?random=303",
            banner: "https://picsum.photos/375/200?random=5010",
            title: "腊味煲仔饭",
            sales: "3678",
            price: "25",
            label: ["4.7分", "锅巴焦香"],
          },
          {
            pic: "https://picsum.photos/300/225?random=304",
            banner: "https://picsum.photos/375/200?random=5011",
            title: "重庆酸辣粉",
            sales: "9876",
            price: "12",
            label: ["4.9分", "酸辣开胃"],
          },
        ],
      },
      {
        tab: "会员满减",
        data: [
          {
            pic: "https://picsum.photos/300/225?random=401",
            banner: "https://picsum.photos/375/200?random=5012",
            title: "香辣烤鱼",
            sales: "1123",
            price: "68",
            label: ["会员88折", "活鱼现烤"],
          },
          {
            pic: "https://picsum.photos/300/225?random=402",
            banner: "https://picsum.photos/375/200?random=5013",
            title: "火锅双人餐",
            sales: "4567",
            price: "128",
            label: ["满100减20", "配菜齐全"],
          },
          {
            pic: "https://picsum.photos/300/225?random=403",
            banner: "https://picsum.photos/375/200?random=5014",
            title: "麻辣小龙虾",
            sales: "2891",
            price: "58",
            label: ["会员专享", "蒜香麻辣可选"],
          },
        ],
      },
    ],
  }),

  // ═══════════════════════════════════════════
  // getters：计算属性，从 state 派生新数据
  // 特点：只读不写，有缓存，依赖变了自动重算
  // ═══════════════════════════════════════════
  getters: {
    // ① 所有 tab 里一共有多少道菜
    totalFoodCount(state) {
      let count = 0;
      state.centent_nav_list.forEach((tab) => {
        count += tab.data.length;
      });
      return count;
    },

    // ② 当前选中的 tab 叫什么名字
    currentTabName(state) {
      return state.centent_nav_list[state.activeTab]?.tab ?? "";
    },

    // ③ 当前 tab 下的所有菜品数据
    currentTabData(state) {
      return state.centent_nav_list[state.activeTab]?.data ?? [];
    },

    // ④ 当前 tab 里收藏了哪些菜
    likedInCurrentTab(state) {
      const likedTitles = state.likedItems.map((i) => i.title);
      return this.currentTabData.filter((item) =>
        likedTitles.includes(item.title)
      );
    },

    // ④+1 收藏总数
    likedCount(state) {
      return state.likedItems.length;
    },

    // ⑤ 购物车总数量
    cartTotalCount(state) {
      return state.cart.reduce((sum, item) => sum + item.count, 0);
    },

    // ⑥ 购物车总价
    cartTotalPrice(state) {
      return state.cart.reduce((sum, item) => sum + item.price * item.count, 0);
    },

    // ⑦ 当前店铺的专属菜单
    currentStoreMenu(state) {
      if (!state.selectedFood) return [];
      return STORE_MENUS[state.selectedFood.title] ?? [];
    },

    // ⑧ 当前店铺的评价列表
    currentStoreReviews(state) {
      if (!state.selectedFood) return [];
      return STORE_REVIEWS[state.selectedFood.title] ?? [];
    },

    // ⑨ 当前店铺信息
    currentStoreInfo(state) {
      if (!state.selectedFood) return {};
      return STORE_INFO[state.selectedFood.title] ?? {};
    },

    // ⑩ 待支付订单
    pendingOrders(state) {
      return state.orders.filter((o) => o.status === "pending");
    },

    // ⑪ 待评价订单
    reviewOrders(state) {
      return state.orders.filter((o) => o.status === "paid");
    },

    // ⑫ 售后订单
    refundOrders(state) {
      return state.orders.filter((o) => o.status === "refund");
    },

    // ⑬ 默认地址
    defaultAddress(state) {
      return state.addresses.find((a) => a.isDefault) ?? state.addresses[0] ?? null;
    },

    // ⑭ 是否已登录
    isLoggedIn(state) {
      return state.user !== null;
    },
  },

  // ═══════════════════════════════════════════
  // actions：修改 state 的方法（可以有副作用）
  // 特点：能改数据，能 async，能调接口
  // ═══════════════════════════════════════════
  actions: {
    // ① 切换 tab
    setActiveTab(index) {
      this.activeTab = index;
    },

    // ② 收藏或取消收藏（传入完整菜品对象）
    toggleLike(item) {
      const idx = this.likedItems.findIndex((i) => i.title === item.title);
      if (idx > -1) {
        this.likedItems.splice(idx, 1); // 已收藏 → 取消
      } else {
        this.likedItems.push({ ...item }); // 未收藏 → 添加（浅拷贝）
      }
    },

    // ③ 点击菜品 → 记录并跳转店铺
    selectFood(item) {
      this.selectedFood = item;
    },

    // ④ 加入购物车
    addToCart(item) {
      const exist = this.cart.find((i) => i.title === item.title);
      if (exist) {
        exist.count++;
      } else {
        this.cart.push({
          ...item,
          count: 1,
          shopName: this.selectedFood?.title ?? "",
          shopPic: this.selectedFood?.pic ?? "",
        });
      }
    },

    // ⑤ 从购物车移除
    removeFromCart(title) {
      const idx = this.cart.findIndex((i) => i.title === title);
      if (idx > -1) {
        if (this.cart[idx].count > 1) {
          this.cart[idx].count--;
        } else {
          this.cart.splice(idx, 1);
        }
      }
    },

    // ⑥ 清空购物车
    clearCart() {
      this.cart = [];
    },

    // ⑦ 创建订单（结算时调用）
    createOrder() {
      if (this.cart.length === 0) return null;
      const order = {
        id: Date.now().toString(36),              // 简易订单号
        shopName: this.selectedFood?.title ?? "店铺",
        shopPic: this.selectedFood?.pic ?? "",
        items: [...this.cart.map((i) => ({ ...i }))], // 深拷贝购物车
        totalPrice: this.cartTotalPrice,
        totalCount: this.cartTotalCount,
        status: "pending",                        // 待支付
        time: new Date().toLocaleString("zh-CN"),
      };
      this.orders.unshift(order);  // 新订单插入最前面
      this.clearCart();            // 清空购物车
      return order;
    },

    // ⑧ 修改订单状态
    updateOrderStatus(orderId, status) {
      const order = this.orders.find((o) => o.id === orderId);
      if (order) order.status = status;
    },

    // ═══ 地址管理 ═══
    // ⑨ 新增地址
    addAddress(addr) {
      const newAddr = { ...addr, id: Date.now().toString(36) };
      if (newAddr.isDefault) {
        this.addresses.forEach((a) => (a.isDefault = false));
      }
      this.addresses.push(newAddr);
    },

    // ⑩ 删除地址
    deleteAddress(id) {
      const idx = this.addresses.findIndex((a) => a.id === id);
      if (idx > -1) this.addresses.splice(idx, 1);
    },

    // ⑪ 设为默认地址
    setDefaultAddress(id) {
      this.addresses.forEach((a) => (a.isDefault = a.id === id));
    },

    // ═══ 用户认证 ═══
    // ⑫ 登录
    login(phone) {
      this.user = {
        phone,
        nickname: `用户${phone.slice(-4)}`,
        avatar: "",
      };
    },

    // ⑬ 注册
    register(phone, nickname) {
      this.user = {
        phone,
        nickname: nickname || `用户${phone.slice(-4)}`,
        avatar: "",
      };
    },

    // ⑭ 登出
    logout() {
      this.user = null;
    },

    // ⑦ 模拟从服务器获取菜品数据（async 示例）
    async fetchFoodList() {
      // 假装调接口
      const res = await new Promise((resolve) => {
        setTimeout(() => {
          resolve([{ title: "网络来的菜", price: "99", sales: "0", label: ["新品"] }]);
        }, 1000);
      });
      // 把数据追加到"天天神券"这个 tab 里
      this.centent_nav_list[0].data.push(...res);
    },
  },
});
