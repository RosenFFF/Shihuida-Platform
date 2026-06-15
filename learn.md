# 外卖项目 — 学习笔记

> 每次 Q&A 会话结束后自动追加，按日期倒序排列。

---

## 2026-06-09 | 地址管理系统

### 功能模块

```
首页地址栏（点击）
    │
    ▼
地址管理页（/address）
├── 地址列表卡片（姓名/电话/地址/默认标签）
├── 新增地址（van-popup 弹层 + van-field 表单）
├── 编辑地址（复用新增弹层，回填数据）
├── 删除地址（showDialog 确认）
└── 设为默认（一键切换）

结算流程（店铺页）
├── "前往结算" / "立即购买"
│       │
│       ▼
│   van-action-sheet 地址选择器
│       │
│       ▼
│   选地址 → 设为默认 → 创建订单 → 跳转/Toast
```

### Store 中地址数据结构

```js
state: {
  addresses: [
    { id: "a1", name: "张三", phone: "138****8888",
      address: "大学城美食街A区102号", isDefault: true },
  ],
},

getters: {
  defaultAddress: s => s.addresses.find(a => a.isDefault) ?? s.addresses[0],
},

actions: {
  addAddress(addr) { ... },
  deleteAddress(id) { ... },
  setDefaultAddress(id) { ... },
}
```

### 编辑弹层复用技巧

同一个 `van-popup` 同时处理新增和编辑：

```js
function openEditor(addr) {
  if (addr) {
    editingId.value = addr.id;      // 有值 → 编辑模式
    form.name = addr.name;           // 回填表单
    // ...
  } else {
    editingId.value = null;          // 空 → 新增模式
    // 清空表单
  }
  showEditor.value = true;
}

function saveAddress() {
  if (editingId.value) {
    // 编辑：找到旧地址，Object.assign 更新
    const addr = store.addresses.find(a => a.id === editingId.value);
    Object.assign(addr, { ...form });
  } else {
    // 新增：Push 新地址
    store.addAddress({ ...form });
  }
}
```

### 结算地址弹层方案

使用 Vant `van-action-sheet`，数据从 store 动态生成：

```js
const addressActions = computed(() =>
  store.addresses.map(a => ({
    name: `${a.name}  ${a.phone}\n${a.address}`,
    id: a.id,
  }))
);
```

选择流程：
```
pendingAction = 'checkout' | 'buynow'  // 记录是哪个操作触发了选地址
  ↓
选地址 → setDefaultAddress(id)
  ↓
根据 pendingAction 执行对应逻辑（下单+跳转 或 下单+Toast）
```

---

## 2026-06-09 | 订单系统实现

### 订单状态流转

```
创建订单 → pending（待支付）
    │
    ├── 支付 → paid（待评价）
    │           │
    │           ├── 评价 → done（已完成）
    │           └── 申请售后 → refund（售后中）
    │
    └── 申请售后 → refund（售后中）
```

### Store 中的订单数据结构

```js
// state
orders: [],

// 订单对象
{
  id: "mj8x2k",              // Date.now().toString(36) 生成短 ID
  shopName: "麻辣烫",
  shopPic: "...",
  items: [{ title, price, count }],
  totalPrice: 70,
  totalCount: 4,
  status: "pending",         // pending | paid | done | refund
  time: "2026/6/9 10:30:00",
}

// getters
pendingOrders: state.orders.filter(o => o.status === "pending")
reviewOrders:  state.orders.filter(o => o.status === "paid")
refundOrders:  state.orders.filter(o => o.status === "refund")

// actions
createOrder()              // 从 cart 生成订单 → unshift 到 orders → 清空 cart
updateOrderStatus(id, s)   // 更新订单状态
```

### createOrder 关键实现

```js
createOrder() {
  if (this.cart.length === 0) return null;
  const order = {
    id: Date.now().toString(36),
    items: [...this.cart.map(i => ({ ...i }))],  // ★ 深拷贝，防止引用污染
    totalPrice: this.cartTotalPrice,
    // ...
  };
  this.orders.unshift(order);  // 新订单放最前面
  this.clearCart();
  return order;
}
```

### 订单页面结构

```
OrderPage (views/order/index.vue)
├── van-tabs（全部 | 待支付 | 待评价 | 售后）
│   ├── 全部 → OrderSection :list="store.orders"
│   ├── 待支付 → OrderSection :list="store.pendingOrders"
│   ├── 待评价 → OrderSection :list="store.reviewOrders"
│   └── 售后 → OrderSection :list="store.refundOrders"
│
└── OrderSection (components/OrderSection.vue)
    ├── 订单卡片（店铺头像/名称/状态）
    ├── 商品列表（名称 ×数量 ¥单价）
    ├── 底部（共N件 · 时间 · 合计 ¥XX）
    └── 操作按钮（去支付/去评价/申请售后）
```

### 状态 → 按钮映射

| 状态 | 按钮 |
|------|------|
| `pending` 待支付 | [去支付] [申请售后] |
| `paid` 待评价 | [去评价] [申请售后] |
| `done` 已完成 | 无操作按钮 |
| `refund` 售后中 | 无操作按钮 |

### 事件流

```
OrderSection $emit('pay', orderId)
    → OrderPage handlePay()
    → store.updateOrderStatus(id, 'paid')
    → getter reviewOrders 自动更新
    → 订单从"待支付"tab 移到"待评价"tab
```

---

## 2026-06-09 | 店铺 Tab 栏（点菜 / 评价 / 商家）

### van-tabs 三栏结构

```html
<van-tabs v-model:active="activeTab" sticky offset-top="1.2rem" color="#ffc200">
  <van-tab title="点菜">   <!-- 菜单列表 + 购物车 --> </van-tab>
  <van-tab title="评价">   <!-- 评分概览 + 评价列表 --> </van-tab>
  <van-tab title="商家">   <!-- 公告 + 地址/时间/电话 --> </van-tab>
</van-tabs>
```

关键属性：
- `sticky`：Tab 栏吸顶，滚动时固定在顶部
- `offset-top="1.2rem"`：吸顶偏移量 = van-nav-bar 高度，防止遮挡
- `v-model:active`：双向绑定当前激活的 tab 索引

### 评价数据结构

```js
const STORE_REVIEWS = {
  麻辣烫: [
    { user: "吃货小王", rating: 5, date: "2026-06-08",
      content: "汤底浓郁，麻辣味十足！..." },
    // 每店 2-3 条
  ],
  // 14 家店各有专属评价
};
```

van-rate 评分组件：`v-model` 绑定数字（readonly 模式下只展示）

### 商家信息结构

```js
const STORE_INFO = {
  麻辣烫: {
    address: "大学城美食街A区102号",
    hours: "10:00-22:00",
    phone: "138****6789",
    desc: "5年老店，专注川味麻辣烫...",
  },
};
```

### 模块级常量 vs state 的选择

`STORE_MENUS`、`STORE_REVIEWS`、`STORE_INFO` 放在模块顶层（非 state 内）：
- **优点**：不会被 Pinia DevTools 序列化，省内存，不参与响应式追踪
- **访问**：getter 中直接引用（`STORE_MENUS[state.selectedFood.title]`）
- **适用场景**：不会在运行时被修改的静态配置数据

---

## 2026-06-09 | 店铺页面 + 购物车实现

### 点击菜品跳转店铺

```js
// NavListItem.vue — 点击整个卡片跳转
function goToStore() {
  store.selectFood(props.itemContent);  // 1. 把选中菜品存入 Pinia
  router.push("/store");                // 2. 编程式导航到店铺页
}

// 阻止事件冒泡（收藏按钮不触发卡片点击）
<button @click.stop="store.toggleLike(...)">
```

### 购物车逻辑（Pinia Store 中）

```js
state: () => ({
  cart: [],              // [{ title, price, count }]
}),

getters: {
  cartTotalCount: (s) => s.cart.reduce((sum, i) => sum + i.count, 0),
  cartTotalPrice: (s) => s.cart.reduce((sum, i) => sum + i.price * i.count, 0),
},

actions: {
  addToCart(item) {
    const exist = this.cart.find(i => i.title === item.title);
    exist ? exist.count++ : this.cart.push({ ...item, count: 1 });
  },
  removeFromCart(title) {
    const item = this.cart.find(i => i.title === title);
    if (item.count > 1) item.count--;
    else this.cart.splice(idx, 1);     // 数量为 1 → 从购物车删除
  },
  clearCart() { this.cart = []; },
},
```

### 页面布局结构

```
App.vue
├── <router-view />  ← StorePage
│   ├── StoreHeader（店铺信息卡片）
│   │   ├── van-nav-bar（返回按钮）
│   │   └── 店铺图片 + 评分 + 销量
│   ├── 菜单列表（v-for + 加减按钮）
│   └── 购物车栏（position: fixed; bottom: 1.3rem）
│       ↑ 浮在 Tabbar 上方
└── AppFooter（Vant Tabbar）
```

### 关键 CSS 技巧

```css
/* 购物车栏浮在 Tabbar 上方，不遮挡 */
.cart-bar {
  position: fixed;
  bottom: 1.3rem;  /* = Tabbar 高度，让它刚好在 Tabbar 上面 */
  left: 0;
  right: 0;
  z-index: 10;
}

/* 点击态反馈 */
.food-item:active {
  background-color: #f9f9f9;
}
```

### StoreHeader 组件化

把店铺头部抽取为独立组件 `StoreHeader.vue`：
- 接收数据通过 Pinia store（`useHomeStore().selectedFood`）
- 不依赖 props，任何页面都能复用
- van-nav-bar 用 `placeholder` 属性自动占位，防止遮挡内容

---

## 2026-06-09 | CLAUDE.md vs learn.md 分工

| 文件 | 受众 | 内容 |
|------|------|------|
| `CLAUDE.md` | Claude（AI） | 项目规则、技术栈、约定、触发指令 |
| `learn.md` | 开发者（人） | 知识点、代码示例、踩坑记录 |

CLAUDE.md 里的规则告诉 Claude "每次 Q&A 结束后把新知识追加到 learn.md"。

---

## 2026-06-09 | Pinia 状态管理

### Pinia 三要素：State / Getters / Actions

| 角色 | 能改数据？ | 能调接口？ | 用法 | Vue 类比 |
|------|-----------|-----------|------|---------|
| **state** | - | - | 存数据 | `data` / `reactive` |
| **getters** | ❌ 不能 | ❌ 不能 | `store.xxx` 读 | `computed` |
| **actions** | ✅ 能 | ✅ 能 | `store.xxx()` 调用 | `methods` |

**getters 记法**：回答"是什么"（共多少菜？当前 tab 叫什么？）
**actions 记法**：回答"做什么"（收藏！切换 tab！拉数据！）

### Pinia vs Props 对比

| 能力 | Props/Emits | Pinia |
|------|-------------|-------|
| 跨组件拿数据 | 父传子，每层都要声明 | `useStore()` 一行搞定 |
| 跨组件改数据 | emit 层层冒泡 | `store.xxx()` 直接调 |
| 找数据在哪 | 翻好几个文件 | 打开 store 文件就看见 |
| DevTools 调试 | 分散在组件里 | 集中面板，全局可视 |

### 安装步骤
```bash
npm install pinia
```

```js
// main.js
import { createPinia } from "pinia";
const pinia = createPinia();
app.use(pinia);

// stores/home.js
import { defineStore } from "pinia";
export const useHomeStore = defineStore("home", {
  state: () => ({ ... }),
  getters: { ... },
  actions: { ... },
});

// 组件中使用
import { useHomeStore } from "@/stores/home";
const store = useHomeStore();
```

### `<script setup>` 编译器宏
`defineProps`、`defineEmits` 是 Vue 编译器内置宏，无需 import。ESLint 报 `no-undef` 时，在 `package.json` 加：
```json
"env": { "vue/setup-compiler-macros": true }
```

### `<script setup>` 中 defineProps 的返回值
```js
// ❌ 错误：defineProps 的返回值没有存
defineProps({ item: Object });
console.log(item); // 拿不到

// ✅ 正确：用变量接收
const props = defineProps({ item: Object });
console.log(props.item); // 可以拿到
```

---

## 2026-06-09 | 图片 CDN 踩坑

### Unsplash Source API 已停止服务
`https://source.unsplash.com/300x225/?food` → 返回 503，不可用。

### Picsum Photos（推荐替代方案）
```js
// 格式：固定尺寸 + 固定随机种子（同一 URL 永远返回同一张图）
pic: "https://picsum.photos/300/225?random=101"
//                                         ↑ 数字种子，不是文字
```
- 免费、无需 API Key、全球 CDN
- `?random=N` 参数必须是数字，不同数字 → 不同图片，相同数字 → 相同图片

---

## 2026-06-08 | 移动端适配（amfe-flexible + postcss-pxtorem）

### 原理
- `amfe-flexible`：把屏幕宽度等分为 10rem（375px 设计稿 → 1rem = 37.5px）
- `postcss-pxtorem`：构建时自动把 px 转为 rem

### 配置（vue.config.js）
```js
css: {
  loaderOptions: {
    postcss: {
      postcssOptions: {
        plugins: [
          require("postcss-pxtorem")({
            rootValue: 37.5,           // 375 设计稿 / 10
            propList: ["*", "!border*"], // 转换所有 px，排除 border
            selectorBlackList: [".norem"],
          }),
        ],
      },
    },
  },
},
```

---

## 2026-06-08 | SCSS 全局配置

### vue.config.js 注入全局变量
```js
scss: {
  additionalData: `
    @use "@/styles/variables.scss" as *;
    @use "@/styles/mixins.scss" as *;
  `,
},
```
- `@use`（替代已废弃的 `@import`）：只加载一次，避免重复编译
- `as *`：展开命名空间，直接用 `$primary-color` 而非 `variables.$primary-color`
- `additionalData` 会在每个 `<style lang="scss">` 块前自动注入

### SCSS Nesting 中 & 的用法
```scss
.tab-item {
  color: #999;
  &--active { color: #ffc200; }  // 编译为 .tab-item--active
}
.menu-icon {
  font-size: 0.72rem;
  &--small { font-size: 0.56rem; }  // 编译为 .menu-icon--small
}
```

---

## 2026-06-08 | Vue Router 4 路由配置

### 统一路由命名
路由 `name` 字段建议全小写或全 PascalCase，混用容易导致 `router.push({ name })` 失败。

### 404 通配路由
```js
{ path: "/:pathMatch(.*)*", name: "notFound", component: ... }
```

### 路由 meta 字段
```js
{ path: "/", meta: { title: "首页" } }  // 方便动态设置页面标题
```

---

## 2026-06-08 | Vant 4 Tabbar 组件

### route 模式（自动匹配路由高亮）
```html
<van-tabbar route fixed placeholder
  active-color="#ffc200" inactive-color="#999"
  safe-area-inset-bottom>
  <van-tabbar-item replace to="/" icon="home-o">首页</van-tabbar-item>
</van-tabbar>
```

### 关键属性
| 属性 | 作用 |
|------|------|
| `route` | 自动匹配路由路径高亮（不需 v-model） |
| `fixed` | 固定在底部（脱离文档流） |
| `placeholder` | 在文档流中生成等高占位元素，防止遮挡内容 |
| `replace` | Tab 切换用 router.replace（不产生历史记录） |
| `safe-area-inset-bottom` | 刘海屏底部安全区适配 |

---

## 2026-06-08 | 常用 CSS 技巧

### 搜索栏图标穿透
```css
.search-icon {
  pointer-events: none;  /* 点击穿透到 input，不阻挡输入 */
}
```

### 胶囊形搜索栏
```css
input {
  border-radius: 0.48rem;  /* = height / 2 → 胶囊形 */
}
```

### 0.5px 细线（高清屏）
```scss
@mixin hairline($position: bottom, $color: #eee) {
  position: relative;
  &::after {
    content: "";
    position: absolute;
    #{$position}: 0;
    left: 0;
    width: 100%;
    height: 1px;
    background-color: $color;
    transform: scaleY(0.5);  // 关键：Y轴缩放到一半
    transform-origin: 0 0;
  }
}
```

---

## 2026-06-08 | 零依赖图标方案

| 方案 | 适用场景 | 零配置？ |
|------|---------|----------|
| `van-icon` | UI 图标（搜索/箭头/定位） | ✅ Vant 已安装 |
| Emoji | 分类图标（🍜美食/🏪超市） | ✅ 系统自带 |
| CSS 绘制 | 简单形状（圆点/线条） | ✅ 无依赖 |

Emoji 用 `font-size` 控制大小，数据即图标：
```js
{ name: "美食", emoji: "🍜" }  // 改图标 = 改一个字符
```

---

## 2026-06-08 | 组件抽取原则

- **布局容器**（App.vue）：只负责 flex 排列，不持有业务逻辑
- **功能组件**（Footer.vue）：纯展示 + 路由跳转，不持有业务状态
- 后续按需隐藏（如用 `v-if` + `route.meta` 控制某些页面不显示 Footer）
