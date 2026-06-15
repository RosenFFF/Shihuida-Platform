# 食惠达（ShiHuiDa）— 技术全景分析

> 面向暑期实习面试的全项目技术拆解，每个细节都值得在面试中展开讲述。

---

## 目录

1. [项目概览](#1-项目概览)
2. [架构设计](#2-架构设计)
3. [构建与工程化配置](#3-构建与工程化配置)
4. [移动端适配方案](#4-移动端适配方案)
5. [路由设计](#5-路由设计)
6. [状态管理（Pinia）](#6-状态管理pinia)
7. [组件体系](#7-组件体系)
8. [页面模块详解](#8-页面模块详解)
9. [样式系统](#9-样式系统)
10. [数据流设计](#10-数据流设计)
11. [关键交互细节](#11-关键交互细节)
12. [项目亮点总结](#12-项目亮点总结)

---

## 1. 项目概览

### 1.1 一句话定义

基于 **Vue 3 + Vant 4 + Pinia** 的移动端外卖电商 SPA，覆盖从浏览、搜索、店铺点菜、加购、下单、支付（模拟）到订单追踪的完整交易闭环。

### 1.2 技术矩阵

| 层级 | 技术选型 | 版本 | 选型理由 |
|------|---------|------|---------|
| 框架 | Vue 3 | 3.2.13 | Composition API + `<script setup>` 现代化开发模式 |
| 构建 | Vue CLI 5 + Webpack | 5.0.0 | 开箱即用，生态成熟 |
| 路由 | Vue Router 4 | 4.x | 支持懒加载、KeepAlive、路由 meta |
| 状态管理 | Pinia | 3.0.4 | Vue 3 官方推荐，TypeScript 友好，DevTools 支持好 |
| UI 组件库 | Vant 4 | 4.9.24 | 移动端专用，组件丰富（20+ 组件被使用） |
| PC 组件库 | Element Plus | 2.14.1 | 仅注册未实际使用（预留 PC 管理后台扩展） |
| CSS 预处理器 | Sass | 1.100.0 | 变量、Mixin、嵌套，工程化样式 |
| 移动适配 | amfe-flexible + postcss-pxtorem | 2.2.1 / 5.1.1 | rem 方案，px 写入自动转 rem |
| JS 兼容 | core-js + Babel | 3.8.3 / 7.x | Polyfill，覆盖 >1% 浏览器 |

### 1.3 页面拓扑

```
                    ┌─────────────────────────────────┐
                    │           App.vue                │
                    │  ┌──────────────────────────┐   │
                    │  │  <keep-alive>             │   │
                    │  │  Home / Cart / Order / Mine│   │
                    │  │  (4 个 Tab 页面缓存)        │   │
                    │  └──────────────────────────┘   │
                    │  ┌──────────────────────────┐   │
                    │  │  AppFooter (Vant Tabbar)   │   │
                    │  └──────────────────────────┘   │
                    └─────────────────────────────────┘

HomePage ──点击菜品──→ StorePage ──结算──→ OrderPage
   │                      │
   │                      ├── 点菜 Tab（菜单列表 + 加购）
   │                      ├── 评价 Tab（评分概览 + 用户评价）
   │                      └── 商家 Tab（公告 + 门店信息）
   │
   ├── 地址栏 ──────────→ AddressPage (CRUD)
   ├── 收藏按钮 ────────→ FavoritesPage
   │
CartPage ──结算──→ 登录拦截 → LoginPage → RegisterPage
   │
OrderPage ──支付/评价/售后──→ 状态流转
   │
MinePage ──用户卡片──→ LoginPage
         ──功能菜单──→ AddressPage / FavoritesPage / OrderPage
```

---

## 2. 架构设计

### 2.1 分层架构

```
┌──────────────────────────────────────────────────┐
│                    视图层 (Views)                  │
│  HomePage  CartPage  OrderPage  StorePage         │
│  MinePage  LoginPage  RegisterPage  AddressPage   │
│  FavoritesPage  NotFoundPage                      │
├──────────────────────────────────────────────────┤
│                  组件层 (Components)               │
│  AppFooter  StoreHeader  NavList  NavListItem     │
│  OrderSection                                     │
├──────────────────────────────────────────────────┤
│              逻辑层 (Composables)                  │
│  useAuth  ──→  登录鉴权 + 回跳                    │
├──────────────────────────────────────────────────┤
│              状态层 (Pinia Store)                  │
│  useHomeStore: 全部业务状态                        │
│  ├── 菜单数据 (centent_nav_list)                  │
│  ├── 购物车 (cart)                                │
│  ├── 订单 (orders)                                │
│  ├── 用户 (user)                                  │
│  ├── 地址 (addresses)                             │
│  └── 收藏 (likedItems)                            │
├──────────────────────────────────────────────────┤
│               路由层 (Vue Router 4)                │
│  10 条路由 · 懒加载 · KeepAlive · 404 通配        │
├──────────────────────────────────────────────────┤
│               基础设施层                           │
│  postcss-pxtorem · amfe-flexible · SCSS 全局变量  │
│  Babel · ESLint · Vue CLI                         │
└──────────────────────────────────────────────────┘
```

### 2.2 核心设计决策

| 决策 | 选择 | 原因 |
|------|------|------|
| 单 Store vs 多 Store | **单 Store** (`home.js`) | 项目规模适中，单 Store 减少文件跳转；Pinia 支持按需拆分 |
| Options API + `<script setup>` | **混合模式** | `<script setup>` 写逻辑简洁，Options API 定义 `name` 字段（DevTools 调试 / KeepAlive 匹配） |
| 组件通信方式 | **Pinia 直接读写** | 避免 3-4 层 props 传递；购物车、订单、地址全 store 管理 |
| 图片方案 | **Picsum Photos** | 免费、无需 API Key、固定 seed 保证一致性；替代已停服的 Unsplash Source API |
| 模块级常量 vs State | **模块级常量**（STORE_MENUS 等） | 静态配置数据不参与响应式追踪，减少内存和 DevTools 序列化开销 |

---

## 3. 构建与工程化配置

### 3.1 `vue.config.js` — 三大核心配置

```js
// vue.config.js
const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  transpileDependencies: true,  // ① 转译所有 node_modules 依赖（兼容性）

  css: {
    loaderOptions: {

      // ② SCSS 全局注入
      scss: {
        additionalData: `
          @use "@/styles/variables.scss" as *;
          @use "@/styles/mixins.scss" as *;
        `,
      },

      // ③ PostCSS px→rem 自动转换
      postcss: {
        postcssOptions: {
          plugins: [
            require("postcss-pxtorem")({
              rootValue: 37.5,              // 375 设计稿 / 10
              propList: ["*", "!border*"],   // 转换所有 px，但排除 border
              selectorBlackList: [".norem"], // .norem 类不转换
            }),
          ],
        },
      },
    },
  },
});
```

#### 深度解析：`additionalData` 机制

- **`@use` 不是 `@import`**：`@use` 是 Sass 新模块系统，只加载一次（避免重复编译），默认带命名空间
- **`as *`**：展开命名空间，所有组件内可直接用 `$primary-color` 而非 `variables.$primary-color`
- **注入时机**：Webpack 在编译每个 `<style lang="scss">` 块时，在开头自动拼接这段代码
- **性能**：全局变量/mixin 不会产生额外 CSS 输出（变量是值的引用，mixin 只在 `@include` 时才展开）

#### 深度解析：`postcss-pxtorem` 参数

| 参数 | 值 | 含义 |
|------|------|------|
| `rootValue` | `37.5` | 375px 设计稿下 1rem = 37.5px，写 `37.5px` → `1rem` |
| `propList` | `["*", "!border*"]` | 所有属性都转，但排除 border（避免 1px 边框转成 0.026rem） |
| `selectorBlackList` | `[".norem"]` | 加 `.norem` 类名的元素不转换（逃生舱） |

### 3.2 `jsconfig.json` — 路径别名

```json
{
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] },
    "moduleResolution": "bundler"
  }
}
```

- `@/` → `src/` 的路径别名，IDE 跳转、自动补全、导入路径都生效
- `moduleResolution: "bundler"` 告诉 VS Code 按 Webpack 的解析规则理解模块

### 3.3 `babel.config.js`

```js
module.exports = {
  presets: ['@vue/cli-plugin-babel/preset']
};
```

使用 Vue CLI 预设，内部包含 `@babel/preset-env`（根据 browserslist 自动 polyfill）+ JSX 支持等。

### 3.4 `package.json` browserslist

```json
"browserslist": [
  "> 1%",        // 全球使用率 >1% 的浏览器
  "last 2 versions",  // 各浏览器最新 2 个版本
  "not dead",     // 排除已停止更新的浏览器
  "not ie 11"     // 明确排除 IE11
]
```

---

## 4. 移动端适配方案

### 4.1 双引擎协作

```
amfe-flexible                    postcss-pxtorem
     │                                  │
     ▼                                  ▼
运行时设置根字体大小            构建时 px → rem 转换
document.documentElement        源码 px ──Webpack──→ 输出 rem
.style.fontSize =                .header { padding: 12px }
clientWidth / 10                 .header { padding: 0.32rem }
     │                                  │
     └──────────┬───────────────────────┘
                ▼
          浏览器渲染时
    0.32rem × 根字体(如37.5px) = 12px
    完美适配不同屏幕宽度
```

### 4.2 amfe-flexible 源码原理

```js
// 核心逻辑（简化）
function setRemUnit() {
  const docEl = document.documentElement;
  const width = docEl.clientWidth;  // 设备屏幕宽度（如 iPhone 6 = 375px）
  const rem = width / 10;           // 375 / 10 = 37.5
  docEl.style.fontSize = rem + 'px';
}
setRemUnit();
window.addEventListener('resize', setRemUnit);
```

- iPhone 6 (375px) → 1rem = 37.5px → 写 `37.5px` → `1rem`
- iPhone 12 (390px) → 1rem = 39px → 写 `37.5px` → `0.962rem`（自动等比例缩放）

### 4.3 为什么 rootValue 是 37.5 而不是 16 或 75

| rootValue | 设计稿基准 | 换算 | 适用场景 |
|-----------|----------|------|---------|
| 16 | 浏览器默认 | 1rem = 16px | 桌面端 |
| **37.5** | **375px 设计稿** | **375 / 10 = 37.5** | **移动端（本项目）** |
| 75 | 750px 设计稿 | 750 / 10 = 75 | 移动端 2x 设计稿 |

选择 37.5 因为本项目按 375px 宽度设计，开发时直接按设计稿标注写 px，构建后自动适配。

---

## 5. 路由设计

### 5.1 完整路由表

```js
const routes = [
  // ─── 4 个主 Tab（KeepAlive 缓存）───
  { path: "/",         name: "home",       component: () => import("@/views/home"),       meta: { title: "首页",     keepAlive: true } },
  { path: "/cart",     name: "cart",       component: () => import("@/views/cart"),       meta: { title: "购物车",   keepAlive: true } },
  { path: "/order",    name: "order",      component: () => import("@/views/order"),      meta: { title: "订单",     keepAlive: true } },
  { path: "/mine",     name: "mine",       component: () => import("@/views/mine"),       meta: { title: "我的",     keepAlive: true } },

  // ─── 6 个子页面（不缓存）───
  { path: "/address",  name: "address",    component: () => import("@/views/address"),    meta: { title: "管理收货地址" } },
  { path: "/login",    name: "login",      component: () => import("@/views/login"),      meta: { title: "登录" } },
  { path: "/register", name: "register",   component: () => import("@/views/register"),   meta: { title: "注册" } },
  { path: "/favorites",name: "favorites",  component: () => import("@/views/favorites"),  meta: { title: "我的收藏" } },
  { path: "/store",    name: "store",      component: () => import("@/views/store"),      meta: { title: "店铺" } },

  // ─── 404 通配 ───
  { path: "/:pathMatch(.*)*", name: "notFound", component: () => import("@/views/not-found"), meta: { title: "页面不存在" } },
];
```

### 5.2 设计要点

| 要点 | 实现 | 说明 |
|------|------|------|
| **懒加载** | `() => import(...)` | 所有路由组件异步加载，Webpack 自动代码分割，首屏只加载首页代码 |
| **KeepAlive** | `meta.keepAlive: true` + `:include` 动态数组 | 4 个 Tab 页缓存（保留滚动位置、表单状态），子页面每次新建 |
| **路由 name** | 全小写 | 统一约定，`router.push({ name: 'home' })` |
| **404 通配** | `:pathMatch(.*)*` | Vue Router 4 语法，匹配所有未定义路径 |
| **History 模式** | `createWebHistory()` | URL 无 `#`，干净美观；需服务端配置 fallback |

### 5.3 KeepAlive 匹配机制

```html
<!-- App.vue -->
<router-view v-slot="{ Component }">
  <keep-alive :include="['HomePage', 'CartPage', 'OrderPage', 'MinePage']">
    <component :is="Component" />
  </keep-alive>
</router-view>
```

**关键点**：
- `:include` 的值是**组件的 `name` 属性**（不是路由 name），必须完全匹配
- 这就是为什么每个组件都显式声明 `export default { name: "HomePage" }`
- `router-view` 的 `v-slot` 是 Vue Router 4 新语法，用于获取当前路由对应的组件实例

---

## 6. 状态管理（Pinia）

### 6.1 Store 全景图

```
useHomeStore ("home")
│
├── State（6 大类、10+ 字段）
│   ├── big_sort: Array<{name, emoji}>         // 大分类（5 项）
│   ├── small_sort: Array<{name, emoji}>       // 小分类（10 项）
│   ├── centent_nav_list: Array<{tab, data[]}> // 4 个 Tab 的菜品数据（14 家店遍布其中）
│   ├── likedItems: Array<FoodItem>            // 收藏列表（存完整菜品对象）
│   ├── activeTab: Number                      // 首页当前选中的 Tab 索引
│   ├── selectedFood: FoodItem | null          // 当前查看的菜品（店铺页数据源）
│   ├── cart: Array<CartItem>                  // 购物车
│   ├── user: {phone, nickname, avatar} | null // 用户信息
│   ├── addresses: Array<Address>              // 收货地址列表
│   └── orders: Array<Order>                   // 订单列表
│
├── Getters（14 个派生计算）
│   ├── totalFoodCount         → 全部菜品总数
│   ├── currentTabName         → 当前 Tab 名称
│   ├── currentTabData         → 当前 Tab 下的菜品
│   ├── likedInCurrentTab      → 当前 Tab 中已收藏的菜品
│   ├── likedCount             → 收藏总数
│   ├── cartTotalCount         → 购物车总件数
│   ├── cartTotalPrice         → 购物车总价
│   ├── currentStoreMenu       → 当前店铺专属菜单（查 STORE_MENUS 映射表）
│   ├── currentStoreReviews    → 当前店铺评价（查 STORE_REVIEWS 映射表）
│   ├── currentStoreInfo       → 当前店铺信息（查 STORE_INFO 映射表）
│   ├── pendingOrders          → 待支付订单（filter pending）
│   ├── reviewOrders           → 待评价订单（filter paid）
│   ├── refundOrders           → 售后订单（filter refund）
│   ├── defaultAddress         → 默认收货地址
│   └── isLoggedIn             → 是否已登录
│
└── Actions（20 个写操作）
    ├── 首页：setActiveTab, toggleLike, selectFood, fetchFoodList
    ├── 购物车：addToCart, removeFromCart, clearCart
    ├── 订单：createOrder, updateOrderStatus
    ├── 地址：addAddress, deleteAddress, setDefaultAddress
    └── 用户：login, register, logout
```

### 6.2 Pinia 三要素深入理解

#### State（状态存储）

```js
state: () => ({
  cart: [],
  orders: [],
  // ... 必须用函数返回（类似 Vue 2 data），确保每个请求独立实例
})
```

- **为什么是函数？** Pinia 在 SSR 场景下会为每个请求创建独立 Store 实例，函数确保状态隔离
- **响应式原理**：内部用 `reactive()` 包裹，所有嵌套对象都被深度代理

#### Getters（只读派生）

```js
getters: {
  // 基础用法
  cartTotalCount(state) {
    return state.cart.reduce((sum, item) => sum + item.count, 0);
  },

  // 调用其他 getter（用 this）
  likedInCurrentTab(state) {
    const likedTitles = state.likedItems.map(i => i.title);
    return this.currentTabData.filter(item => likedTitles.includes(item.title));
    //   ^^^^ 通过 this 访问其他 getter
  },
}
```

- **缓存机制**：类似 Vue `computed`，依赖不变不重新计算
- **不能用箭头函数**（如果要用 `this` 访问其他 getter）
- **不能异步**：getter 必须是同步纯函数

#### Actions（写操作 + 副作用）

```js
actions: {
  // 同步操作
  toggleLike(item) {
    const idx = this.likedItems.findIndex(i => i.title === item.title);
    idx > -1 ? this.likedItems.splice(idx, 1) : this.likedItems.push({ ...item });
    //          ^^^^ 通过 this 直接访问 state
  },

  // 异步操作（示例）
  async fetchFoodList() {
    const res = await fakeApi();  // 模拟网络请求
    this.centent_nav_list[0].data.push(...res);
  },
}
```

### 6.3 购物车 addToCart 的防引用污染

```js
addToCart(item) {
  const exist = this.cart.find(i => i.title === item.title);
  if (exist) {
    exist.count++;           // 已存在 → 只加数量
  } else {
    this.cart.push({
      ...item,               // ★ 浅拷贝：防止外部修改污染 cart
      count: 1,
      shopName: this.selectedFood?.title ?? "",
      shopPic: this.selectedFood?.pic ?? "",
    });
  }
}
```

### 6.4 createOrder 的深拷贝

```js
createOrder() {
  const order = {
    id: Date.now().toString(36),  // 时间戳转 36 进制 → 短 ID（如 "mj8x2k"）
    items: [...this.cart.map(i => ({ ...i }))], // ★ 深拷贝 cart items
    totalPrice: this.cartTotalPrice,
    // ...
  };
  this.orders.unshift(order);  // 新订单插最前面
  this.clearCart();            // ★ 清空购物车（深拷贝保证了 order 不受影响）
}
```

**为什么用 `toString(36)`？** 生成短字符串 ID，`Date.now()` 约 13 位十进制 → 转 36 进制变成约 8 位，紧凑且唯一。

### 6.5 模块级常量设计

```js
// 放在 defineStore 外面，模块顶层
const STORE_MENUS = {
  麻辣烫: [{ title: "招牌麻辣烫", price: "28", ... }, ...],
  黄焖鸡米饭: [...],
  // ... 14 家店
};

const STORE_REVIEWS = { /* 同上 14 家店 */ };
const STORE_INFO = { /* 同上 14 家店 */ };
```

**为什么放外面而不是 state 里？**

| 维度 | 放 state 内 | 放模块顶层 |
|------|-----------|----------|
| 响应式追踪 | ✅ 有（开销大） | ❌ 无（零开销） |
| Pinia DevTools | 序列化展示（数据量大时卡顿） | 不展示 |
| 内存占用 | 高（Proxy 代理） | 低（普通对象） |
| 能否运行时修改 | 能 | 能（但没有途径改） |
| 适用场景 | 用户数据、购物车、订单 | 静态配置数据 |

---

## 7. 组件体系

### 7.1 组件层级树

```
App.vue
├── <router-view> (KeepAlive)
│   ├── HomePage
│   │   └── NavList (:tabIndex)
│   │       └── NavListItem (:itemContent) × N
│   ├── CartPage
│   ├── OrderPage
│   │   └── OrderSection (:list) × 4 tabs
│   ├── StorePage
│   │   └── StoreHeader (无 props，读 Store)
│   ├── MinePage
│   ├── LoginPage
│   ├── RegisterPage
│   ├── AddressPage
│   ├── FavoritesPage
│   └── NotFoundPage
└── AppFooter (无 props)
```

### 7.2 各组件详解

#### App.vue（根组件）

- **职责**：整体布局（Flex Column）+ KeepAlive 缓存管理 + 全局 CSS Reset
- **全局样式重置**：`* { margin:0; padding:0; box-sizing:border-box }` + `html,body { overflow:hidden }`
- **布局方案**：`height: 100vh` → `<main>` 占满剩余空间（`overflow-y: auto`）→ Footer 固定底部

#### Footer.vue（底部导航栏）

```html
<van-tabbar route fixed placeholder
  active-color="#ffc200" inactive-color="#999"
  safe-area-inset-bottom>
  <van-tabbar-item replace to="/" icon="home-o">首页</van-tabbar-item>
  <!-- 4 个 Tab -->
</van-tabbar>
```

- **`route` 模式**：自动根据当前路由路径高亮对应 Tab（无需手动 `v-model`）
- **`fixed + placeholder`**：脱离文档流固定在底部 + 自动生成同高占位元素（`1.3rem`）
- **`replace`**：Tab 切换用 `router.replace`，不产生历史记录，避免回退时在 Tab 间跳转
- **`safe-area-inset-bottom`**：自动适配刘海屏底部安全区

#### StoreHeader.vue（店铺头部）

- **无 props**：数据完全从 Pinia Store 读取（`store.selectedFood`）
- **van-nav-bar `placeholder`**：占位元素高度 = 导航栏高度，防止遮挡下方内容
- **渐变背景**：`linear-gradient(180deg, #ffc400 0%, #ffc400 40%, #fff 100%)` — 黄色渐变到白色
- **评价展示**：`van-rate` 只读模式，绑定常量 `rate = ref(5)`

#### NavList.vue（首页 Tab 内容列表）

- **props**：只接收 `tabIndex`（Number），通过 tabIndex 从 store 读取对应 tab 的数据
- **computed**：`listData = store.centent_nav_list[props.tabIndex]?.data ?? []`

#### NavListItem.vue（首页菜品卡片）

- **核心交互**：
  1. 点击卡片 → `store.selectFood(item)` + `router.push("/store")`
  2. 点击收藏按钮 → `@click.stop` 阻止冒泡 + `store.toggleLike(item)`
- **isLiked**：computed 从 store.likedItems 判断当前菜品是否已收藏
- **`:active` 伪类**：点击时背景变 `#f9f9f9`，模拟原生按压反馈

#### OrderSection.vue（订单列表组件）

- **高复用**：被 OrderPage 4 个 Tab 分别调用，传入不同 list（全部/待支付/待评价/售后）
- **事件通信**：`$emit('pay', orderId)` / `$emit('review', orderId)` / `$emit('refund', orderId)`
- **状态→文案映射**：`{ pending: "待支付", paid: "待评价", done: "已完成", refund: "售后中" }`
- **条件按钮渲染**：4 种状态各自渲染不同按钮组合（`v-if` 控制）

---

## 8. 页面模块详解

### 8.1 首页（HomePage）

```
┌────────────────────────────┐
│  头部渐变区                  │
│  ┌──────────┬─────────────┐│
│  │ "外卖"    │ 📍 地址栏   ││
│  └──────────┴─────────────┘│
│  ┌────────────────────────┐│
│  │ 🔍 请输入商品名称       ││  ← 胶囊搜索栏
│  └────────────────────────┘│
├────────────────────────────┤
│  大分类 Grid 5列            │
│  🍜美食 🧋甜点 🏪超市 🥬生鲜 💊买药 │
│  小分类 Grid 5列            │
│  🍱午餐 🍺买酒 🍎水果 ...  │
├────────────────────────────┤
│  van-tabs（4 个频道）       │
│  天天神券 │ 减配送费 │ 点评高分 │ 会员满减 │
│  ┌────────────────────────┐│
│  │ [图] 麻辣烫  ¥28       ││
│  │      月售3256  [🤍]    ││  ← NavListItem
│  │ [图] 黄焖鸡  ¥22       ││
│  │      ...               ││
│  └────────────────────────┘│
└────────────────────────────┘
```

**搜索栏 CSS 细节**：
```scss
.search-icon {
  position: absolute;
  pointer-events: none;  // ★ 点击穿透到 input
}
input {
  border-radius: 0.48rem;  // = height(0.96rem) / 2 → 胶囊形
}
```

### 8.2 购物车（CartPage）

**核心难点：多店铺分组 + 全选 + 单店全选**

```js
// 第一步：按 shopName 分组
const groupedCart = computed(() => {
  const groups = {};
  store.cart.forEach(item => {
    const key = item.shopName || "未知店铺";
    if (!groups[key]) groups[key] = { items: [], checked: false };
    groups[key].items.push(item);
  });
  // 同步店铺级全选状态
  Object.keys(groups).forEach(key => {
    groups[key].checked = groups[key].items.every(i => i.checked);
  });
  return groups;
});

// 第二步：全局全选
const allChecked = computed({
  get: () => store.cart.length > 0 && store.cart.every(i => i.checked),
  set: () => {},  // setter 空实现（通过 toggleAll 手动控制）
});

function toggleAll(val) {
  store.cart.forEach(i => (i.checked = val));
}

function toggleShop(shopName, val) {
  store.cart
    .filter(i => (i.shopName || "未知店铺") === shopName)
    .forEach(i => (i.checked = val));
}
```

**`checked` 字段扩展技巧**：用 `watch` 监听 `cart.length` 变化，给新加入的 item 自动设 `checked = true`。

**左滑删除**：`van-swipe-cell` 包裹每行商品，`#right` 插槽放删除按钮。

**结算登录拦截**：
```js
function goCheckout() {
  if (!requireLogin("/cart")) return;  // 未登录 → 跳转登录，登录后回 /cart
  // ... 继续结算
}

// useAuth.js 中：
function requireLogin(redirectPath) {
  if (store.isLoggedIn) return true;
  router.push({ path: "/login", query: { redirect } });
  return false;  // 调用方检查返回值决定是否继续
}
```

### 8.3 店铺详情（StorePage）

```
┌────────────────────────────┐
│  van-nav-bar "麻辣烫"  ←返回 │
├────────────────────────────┤
│  [      横幅大图        ]  │
│  [小店标] 麻辣烫  ⭐4.8     │
│          月售3256           │
│          免配送费 · 约30分钟 │
├────────────────────────────┤
│  van-tabs (sticky 吸顶)    │
│  点菜  │  评价  │  商家    │
│  ┌────────────────────────┐│
│  │ 招牌麻辣烫  ¥28  [±]  ││
│  │ 番茄麻辣烫  ¥26  [±]  ││
│  │ ...                    ││
│  └────────────────────────┘│
├────────────────────────────┤  ← sticky offset-top = 1.2rem
│     (导航栏高度占位)        │
│  ┌────────────────────────┐│
│  │ 🎧客服 │ 🛒(3) │ 加购 │ 结算│ │  ← position: fixed
│  └────────────────────────┘│
└────────────────────────────┘
```

**Sticky Tab 栏的精确定位**：
- Vant Tabs `sticky` 属性：滚动时吸顶
- `offset-top="1.2rem"`：吸顶时距顶部 1.2rem（= `$nav-bar-height`），让导航栏不被遮挡
- 但 Store 页面还有 StoreHeader（图片+信息卡片），所以 sticky Tab 滚动到导航栏下方时固定

**底部操作栏布局**：
```
[🎧 客服] [🛒(3)] [ 加入购物车 ] [ 立即购买 ]
 flex:0      flex:0     flex:1        flex:1
```
- `position: fixed; bottom: 1.3rem`：浮在 Tabbar 上方
- `gap: 0.16rem`：flexbox gap 控制间距，不需要 margin

**购买流程**：
```
点击"立即购买" / 购物车弹层"前往结算"
    │
    ▼
requireLogin() → 未登录跳转 /login?redirect=...
    │
    ▼
van-action-sheet 地址选择器（数据从 store.addresses 动态生成）
    │
    ▼
选地址 → setDefaultAddress(id) → createOrder() → 跳转 /order 或 Toast
```

### 8.4 订单管理（OrderPage）

**4 个 Tab，数据源从 getter 动态获取**：

| Tab | 数据源 | getter 实现 |
|-----|--------|-----------|
| 全部 | `store.orders` | 直接取 state |
| 待支付 | `store.pendingOrders` | `orders.filter(o => o.status === 'pending')` |
| 待评价 | `store.reviewOrders` | `orders.filter(o => o.status === 'paid')` |
| 售后 | `store.refundOrders` | `orders.filter(o => o.status === 'refund')` |

**状态流转图**：
```
                创建订单
                   │
                   ▼
              ┌─────────┐
              │ pending │  待支付
              └────┬────┘
                   │
        ┌──────────┼──────────┐
        │ 去支付    │          │ 申请售后
        ▼          │          ▼
   ┌─────────┐    │     ┌─────────┐
   │  paid   │    │     │ refund  │  售后中
   │ 待评价   │    │     └─────────┘
   └────┬────┘    │
        │         │
   ┌────┼─────────┘
   │    │ 申请售后
   │    ▼
   │ ┌─────────┐
   │ │ refund  │
   │ └─────────┘
   │ 去评价
   ▼
┌─────────┐
│  done   │  已完成
└─────────┘
```

**handlePay 为什么把 status 改为 'paid'（待评价）？**
因为我们没有真实的支付系统，支付后自动进入"待评价"状态，模拟"已付款但未确认收货/未评价"的中间态。

### 8.5 地址管理（AddressPage）

**同一弹层处理新增和编辑（表单复用模式）**：

```js
const editingId = ref(null);  // null=新增, 有值=编辑

function openEditor(addr) {
  if (addr) {
    editingId.value = addr.id;   // 编辑模式
    form.name = addr.name;       // 回填表单
    form.phone = addr.phone;
    form.address = addr.address;
    form.isDefault = addr.isDefault;
  } else {
    editingId.value = null;      // 新增模式
    // 清空表单
  }
  showEditor.value = true;
}

function saveAddress() {
  if (editingId.value) {
    // 编辑：找到旧地址覆盖
    const addr = store.addresses.find(a => a.id === editingId.value);
    Object.assign(addr, { ...form });
  } else {
    // 新增：push 新地址
    store.addAddress({ ...form });
  }
}
```

**设为默认的逻辑**：
```js
setDefaultAddress(id) {
  this.addresses.forEach(a => (a.isDefault = a.id === id));
  // 遍历所有地址，只有 id 匹配的 isDefault = true，其余 false
}
```

### 8.6 登录 / 注册

**登录表单校验**：
```html
<van-field
  name="phone"
  :rules="[
    { required: true, message: '请输入手机号' },
    { pattern: /^1\d{10}$/, message: '手机号格式不正确' }
  ]"
/>
```

**登录后回跳**：
```js
function handleLogin() {
  setTimeout(() => {
    store.login(phone.value);
    const redirect = route.query.redirect || "/mine";
    router.replace(redirect);  // 用 replace 清掉登录页历史
  }, 800);
}
```

- `route.query.redirect` 来自 `useAuth.requireLogin()` 跳转时传入
- 用 `replace` 而非 `push`，防止回退时又回到登录页

**注册表单的确认密码校验**：
```js
function checkPwd(val) {
  return val === password.value;
}
// 作为 validator 传入 van-field rules
```

### 8.7 我的收藏（FavoritesPage）

- 数据源：`store.likedItems`（存完整菜品对象）
- 点击 → `store.selectFood(item)` + 跳转店铺
- 删除按钮 → `store.toggleLike(item)`（和首页收藏是同一个 action，收藏/取消二合一）
- `@click.stop` 防止触发整行跳转

### 8.8 "我的"页面（MinePage）

- **登录/未登录两套 UI**：`v-if="!store.isLoggedIn"` vs `v-else`
- **订单快捷入口**：`van-grid` 4 列，全部 to="/order"
- **功能菜单**：`van-cell-group inset`，收货地址/收藏/优惠券/会员中心/设置/关于

---

## 9. 样式系统

### 9.1 SCSS 全局变量体系

```scss
// === 主题色系 ===
$primary-color: #ffc200;        // 主色（美团黄）
$primary-light: #ffe066;        // 浅黄
$primary-dark: #e6a800;         // 深黄

// === 功能色 ===
$success-color: #07c160;        // 成功绿
$warning-color: #ff976a;        // 警告橙
$danger-color: #ee0a24;         // 危险红
$info-color: #1989fa;           // 信息蓝

// === 字号阶梯 ===
$font-size-xs: 0.24rem;   // 辅助文字
$font-size-sm: 0.28rem;   // 次要文字
$font-size-md: 0.32rem;   // 正文
$font-size-lg: 0.36rem;   // 小标题
$font-size-xl: 0.4rem;    // 价格数字
$font-size-xxl: 0.48rem;  // 大标题

// === 间距阶梯 ===
$padding-xs: 0.08rem; ... $padding-xl: 0.48rem;

// === 圆角阶梯 ===
$border-radius-sm: 0.08rem; ... $border-radius-round: 50%;

// === 布局常量 ===
$tab-bar-height: 1.3rem;   // 底部导航栏高度
$nav-bar-height: 1.2rem;   // 顶部导航栏高度
```

### 9.2 SCSS Mixin 工具箱

```scss
// 单行省略
@mixin text-ellipsis {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

// 多行省略（WebKit）
@mixin text-ellipsis-multi($lines: 2) {
  display: -webkit-box;
  -webkit-line-clamp: $lines;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

// 高清屏 0.5px 细线
@mixin hairline($position: bottom, $color: $border-color) {
  position: relative;
  &::after {
    content: "";
    position: absolute;
    #{$position}: 0; left: 0;
    width: 100%; height: 1px;
    background-color: $color;
    transform: scaleY(0.5);     // ★ 关键：Y 轴缩放到一半
    transform-origin: 0 0;
  }
}

// 安全区域适配
@mixin safe-area-bottom($property: padding-bottom) {
  #{$property}: env(safe-area-inset-bottom, 0);
}
```

**hairline 原理**：移动端 1px 边框在 Retina 屏上实际显示为 2 物理像素，`transform: scaleY(0.5)` 把它压缩回 1 物理像素。

### 9.3 样式单位策略

| 属性 | 写什么 | 为什么 |
|------|-------|--------|
| 宽高、间距、字号、圆角 | `px` | 构建时 postcss-pxtorem 自动转 rem |
| border | `px` | `propList` 排除 border，不转换（避免细线变小数） |
| 颜色 | 十六进制 / `rgba` | 不需要转换 |
| z-index | 纯数字 | 不需要单位 |

---

## 10. 数据流设计

### 10.1 三大数据交互模式

#### 模式一：Pinia 直读直写（主流）

```
组件 A                         组件 B
  │                              │
  ├── store.addToCart(item)      ├── const c = store.cartTotalCount
  │                              │
  └──────────┬───────────────────┘
             ▼
       Pinia Store
       (cart 被 A 修改 → B 的 computed 自动重算 → B 自动重渲染)
```

**应用场景**：购物车操作、收藏切换、订单管理、地址 CRUD、用户登录/登出

#### 模式二：Props + Events（局部组件）

```
OrderPage
  │  :list="store.pendingOrders"
  │  @pay="handlePay"
  ▼
OrderSection
  │  $emit('pay', orderId)
  │
  ▼
OrderPage → store.updateOrderStatus(id, 'paid')
```

**应用场景**：OrderSection 作为通用组件被复用 4 次，props 传入不同数据源

#### 模式三：Composable 封装（跨组件复用逻辑）

```
useAuth()
  │
  ├── CartPage:  requireLogin("/cart")
  ├── StorePage: requireLogin()
  └── MinePage:   logout()
```

**应用场景**：登录鉴权逻辑，所有需要登录拦截的页面

### 10.2 完整业务流程数据流

```
用户打开 App
  │
  ▼
HomePage（首页）
  │ 浏览菜单 (centent_nav_list)
  │ 点击菜品卡片
  │   ├── store.selectFood(item)   → 记录 selectedFood
  │   └── router.push("/store")    → 跳转店铺
  │
  ▼
StorePage（店铺详情）
  │ currentStoreMenu getter → 根据 selectedFood.title 查 STORE_MENUS
  │ 点击 "+" 按钮
  │   └── store.addToCart(item)    → 写入 cart
  │ 点击底部"立即购买" / 弹层"前往结算"
  │   └── requireLogin()           → 登录拦截
  │   └── van-action-sheet         → 选地址
  │   └── store.createOrder()      → cart → order, 清空 cart
  │
  ▼
OrderPage（订单页）
  │ pendingOrders getter           → 看到刚生成的订单
  │ 点击"去支付"
  │   └── store.updateOrderStatus(id, "paid")  → 从待支付 Tab 消失，出现在待评价 Tab
  │ 点击"去评价"
  │   └── showDialog 确认后       → store.updateOrderStatus(id, "done")
  │
  ▼
订单完成（数据流转结束）
```

---

## 11. 关键交互细节

### 11.1 事件冒泡控制

```html
<!-- NavListItem.vue -->
<div class="food-item" @click="goToStore">    <!-- 整行点击 → 跳转店铺 -->
  <button @click.stop="store.toggleLike(item)">  <!-- ★ stop 阻止冒泡 -->
    <van-icon ... />
  </button>
</div>
```

### 11.2 点击穿透

```scss
.search-icon {
  position: absolute;
  pointer-events: none;  // ★ 鼠标/触摸事件穿透到下层 input
  z-index: 1;
}
```

### 11.3 移动端点击态

```scss
.food-item {
  -webkit-tap-highlight-color: transparent;  // ★ 消除移动端默认高亮
  &:active {
    background-color: #f9f9f9;  // ★ 自定义按压反馈
  }
}
```

### 11.4 安全区适配

```scss
.cart-bottom {
  position: fixed;
  bottom: 1.3rem;  // Tabbar 上方
  padding-bottom: calc(0.2rem + env(safe-area-inset-bottom, 0));
  //                                    ★ iPhone X+ 底部安全区
}
```

### 11.5 computed 可写（全选 Checkbox）

```js
const allChecked = computed({
  get: () => store.cart.length > 0 && store.cart.every(i => i.checked),
  set: () => {},  // setter 空实现，通过 toggleAll 手动控制
});
```

- `van-checkbox` 的 `v-model` 会触发 get 和 set，这里 set 是空实现
- 实际的全选逻辑在 `@change="toggleAll"` 事件中手动控制

---

## 12. 项目亮点总结

### 面试可重点展开的 10 个技术点

| # | 亮点 | 面试价值 |
|---|------|---------|
| 1 | **rem 移动适配**：amfe-flexible + postcss-pxtorem 双引擎 | 展示对移动端适配原理的理解（viewport/rem/vw 三种方案对比） |
| 2 | **Pinia 统一状态管理**：替代深层 props 传递 | 展示对状态管理方案选型的理解（Pinia vs Vuex vs props vs provide/inject） |
| 3 | **useAuth 组合式函数**：登录鉴权逻辑复用 | 展示 Composables 设计模式的理解 |
| 4 | **KeepAlive 页面缓存**：Tab 切换保活 | 展示对 Vue 组件生命周期和缓存的掌握 |
| 5 | **购物车分组 + 全选**：按店铺聚合 + 多层级勾选 | 展示复杂 computed 逻辑的组织能力 |
| 6 | **订单状态流转**：4 状态 + getter 动态过滤 | 展示状态机设计思维 |
| 7 | **模块级常量 vs State**：静态数据不参与响应式 | 展示对性能优化的意识 |
| 8 | **SCSS 工程化**：全局变量 + Mixin + @use 模块系统 | 展示 CSS 工程化能力 |
| 9 | **表单复用模式**：新增/编辑同一弹层 | 展示 DRY 原则和代码复用意识 |
| 10 | **移动端交互细节**：穿透/冒泡/安全区/点击态 | 展示移动端开发经验 |

---

> 本文档与 `interview-qa.md` 配套使用：本文档是"知识储备"，面试 QA 文档是"战场演练"。
