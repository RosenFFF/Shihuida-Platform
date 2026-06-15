# 项目二：食惠达（ShiHuiDa）— 移动端外卖电商平台

> 简历用项目介绍 · 实习求职向

---

## 一句话概述

基于 **Vue 3 + Vant 4 + Pinia** 开发的移动端外卖电商应用，覆盖从浏览、搜索、下单到支付结算的完整交易链路，包括地址管理、订单追踪、收藏评价等核心功能模块。

---

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3.2（Options API + Composition API 混合开发） |
| 路由 | Vue Router 4（嵌套路由 + 懒加载 + KeepAlive 缓存） |
| 状态管理 | Pinia 3（模块化 Store，State / Getters / Actions） |
| UI 框架 | Vant 4（移动端组件库，Tabbar / NavBar / Tabs / Popup / SwipeCell 等 15+ 组件） |
| 样式方案 | SCSS + 全局变量/Mixin + postcss-pxtorem 移动端适配 |
| 构建工具 | Vue CLI 5 + Webpack |
| 移动适配 | amfe-flexible（rem 布局） + postcss-pxtorem（自动转换） |

---

## 功能模块

### 🏠 首页模块
- **地址定位**：顶部栏集成地址管理入口，显示默认收货地址
- **搜索栏**：胶囊形搜索输入框，采用相对定位 + 图标穿透（`pointer-events: none`）
- **分类导航**：二级分类菜单（大分类 + 小分类），Grid 5 列均分布局，**Emoji 零依赖图标方案**
- **内容 Feed**：Vant Tabs 实现 4 个内容频道（天天神券 / 减配送费 / 点评高分 / 会员满减），每个 Tab 下为菜品卡片列表
- **下拉刷新**：van-pull-refresh 实现首页数据刷新

### 🛒 购物车模块
- **多店铺分组**：购物车按店铺聚合展示（computed 按 `shopName` 分组），支持店铺级全选
- **单选/全选**：扩展 item 对象 `checked` 字段，computed 实时计算总价与总数量
- **左滑删除**：van-swipe-cell 实现手势滑动删除
- **数量控制**：+/- 按钮直接操作 Pinia Store，数量为 1 时减号触发移除
- **结算登录拦截**：通过 `useAuth` composable 统一鉴权，未登录跳转登录页并携带 redirect 参数

### 🏪 店铺详情模块
- **店铺头部**：背景横幅图 + 评分 + 销量 + 配送信息
- **三栏 Tab**：点菜（菜单 + 加购）/ 评价（评分概览 + 用户评价列表）/ 商家（公告 + 门店信息）
- **Sticky Tab 栏**：`offset-top` 自适应导航栏高度，滚动时吸顶
- **底部操作栏**：客服 / 购物车（badge 数量） / 加入购物车 / 立即购买，4 个区域始终可见
- **购物车弹层**：van-popup + 加减控制 + 合计 + 前往结算
- **地址选择**：结算前弹出 van-action-sheet 选地址，选后创建订单

### 📋 订单模块
- **4 状态 Tab**：全部 / 待支付 / 待评价 / 售后，通过 Pinia getter 动态过滤
- **订单卡片**：店铺头像 + 商品列表 + 汇总金额 + 时间 + 操作按钮
- **状态流转**：待支付 →（支付）→ 待评价 →（评价）→ 已完成；任意状态可申请售后
- **操作按钮**：根据状态动态渲染（去支付 / 去评价 / 申请售后），`v-if` 条件控制

### 📍 地址管理模块
- **完整 CRUD**：新增 / 编辑（复用同一弹层，`editingId` 区分模式） / 删除（showDialog 确认） / 设为默认
- **表单校验**：van-field + rules 校验姓名/手机号/地址
- **默认地址**：地址卡片标记黄色边框 + van-tag，Store getter 自动返回默认地址

### 👤 用户模块
- **登录/注册**：van-form 表单校验（手机号正则 / 密码长度 / 确认密码一致性）
- **登录回跳**：`route.query.redirect` 实现登录后自动回到来源页
- **"我的"页面**：头像昵称区（登录/未登录两套 UI）、订单快捷入口（van-grid 4 列）、功能菜单（van-cell-group）
- **收藏系统**：首页菜品卡片爱心收藏（pinia likedItems 存完整对象），收藏页展示 + 取消 + 跳转店铺

---

## 项目亮点（面试话术）

### 1. 移动端适配方案：rem + postcss 自动转换

```
设计稿 375px → 开发时写 px → 构建时 postcss-pxtorem 自动转为 rem
rootValue: 37.5 = 375 / 10
amfe-flexible 根据设备宽度动态设置根字体大小
```

**为什么这样做？** 避免了手写 rem 计算，开发者用 px 思维开发，构建工具自动处理适配。`propList: ["*", "!border*"]` 排除 border 属性，避免 1px 边框在高清屏上变成小数。

### 2. Pinia 状态管理替代 Props Drilling

**问题**：外卖业务中购物车、订单、地址、用户信息在多个页面间共享，纯 props 传递会导致 3-4 层嵌套。

**方案**：将所有跨页面数据集中到 Pinia Store，各组件通过 `useStore()` 直接读写。

```js
// ❌ 改造前：Props 链
HomePage → NavList → NavListItem
  :navList="..."     :itemContent="..."

// ✅ 改造后：Pinia 直接访问
NavListItem: const store = useHomeStore()
             store.likedItems  // 无需 props
```

### 3. 组合式函数（Composables）—— useAuth

将登录拦截逻辑从组件中抽离为可复用的组合式函数：

```js
// 任何组件需要鉴权时：
const { requireLogin } = useAuth()
if (!requireLogin("/cart")) return;  // 未登录自动跳转
```

**优势**：登录逻辑只写一次，所有页面共享；登录后自动回到来源页，用户体验连贯。

### 4. 店铺菜单映射方案

14 家店铺各有 5-6 道专属菜品 + 评价 + 店铺信息，使用模块级常量映射表而非 state：

```js
const STORE_MENUS = { 麻辣烫: [...6道菜], ... }  // 模块顶层，不参与响应式
const STORE_REVIEWS = { ... }
const STORE_INFO = { ... }

// getter 动态匹配
currentStoreMenu: (state) => STORE_MENUS[state.selectedFood.title] ?? []
```

**为什么不用 state？** 静态配置数据不需要响应式追踪，放在模块顶层减少内存占用，Pinia DevTools 也不会序列化这些大数据。

### 5. 移动端交互细节

- **胶囊形搜索栏**：`border-radius` = 高度的一半
- **图标点击穿透**：`pointer-events: none` 确保搜索图标不阻挡 input 焦点
- **点击态反馈**：`:active { background-color: #f9f9f9 }` 模拟原生按压效果
- **安全区适配**：`env(safe-area-inset-bottom)` 兼容刘海屏底部
- **事件冒泡控制**：`@click.stop` 防止收藏按钮触发卡片跳转

### 6. KeepAlive 页面缓存

4 个 Tab 页（首页/购物车/订单/我的）通过 `<keep-alive :include="[...]">` 缓存组件实例，切换 Tab 时保留滚动位置和表单状态，避免重复渲染。

---

## 与项目一（心桥）的互补关系

| 维度 | 心桥（XinBridge） | 食惠达（ShiHuiDa） |
|------|-------------------|---------------------|
| **端侧** | Desktop 桌面端（含管理后台） | **Mobile 移动端** |
| **UI 框架** | Element Plus | **Vant 4** |
| **核心业务** | AI 对话、情绪分析 | **电商交易** |
| **状态管理** | Pinia（全局主题） | **Pinia（业务数据）** |
| **特色技术** | SSE 流式输出、vue-i18n 国际化 | **rem 移动适配、购物车逻辑、订单流转** |
| **设计模式** | 组合式函数 useTheme | **组合式函数 useAuth** |
| **路由** | 三级权限守卫 | **KeepAlive 缓存 + 登录拦截** |
| **数据** | AI API 调用 | **纯前端模拟数据** |

> **互补逻辑**：项目一展示"AI + 桌面端 + 国际化"能力，项目二展示"移动端 + 电商业务 + 交互细节"能力。两个项目合起来覆盖了 Vue 3 前端开发的主流场景。

---

## 简历话术模板

### 版本 A（详细版，适合项目描述区）

**项目名称**：食惠达（ShiHuiDa）— 移动端外卖电商平台

**技术栈**：Vue 3 + Vant 4 + Pinia 3 + Vue Router 4 + SCSS

**项目描述**：基于 Vue 3 开发的移动端外卖电商应用，覆盖首页浏览、店铺点菜、购物车、订单流转、地址管理等完整交易链路。使用 Vant 4 组件库构建移动端 UI，结合 amfe-flexible + postcss-pxtorem 实现多机型自适应；使用 Pinia 统一管理购物车、订单、用户、地址等跨页面共享状态，避免深层 props 传递；封装 useAuth 组合式函数实现登录拦截与回跳逻辑；设计 4 种订单状态流转（待支付 → 待评价 → 已完成 / 售后）；通过 KeepAlive 缓存 Tab 页面优化体验。

**个人职责**：
- 设计 Pinia Store 结构，管理 6 类业务数据（菜单/购物车/订单/地址/用户/收藏），编写 14 个 getter 和 20+ 个 action
- 实现移动端 rem 自适应方案（postcss-pxtorem + amfe-flexible），开发时使用 px 编写，构建自动转换
- 封装 useAuth 组合式函数，实现登录拦截、回跳逻辑复用
- 实现店铺菜单动态匹配（14 家店 × 5-6 道菜的映射表方案），评价与商家信息模块
- 开发购物车多店铺分组展示、单选/全选、左滑删除、结算前地址选择等交互逻辑
- 实现订单 4 状态流转（通过 Pinia getter 动态过滤），状态切换自动更新视图

### 版本 B（精简版，适合技能亮点区）

食惠达（移动外卖）— Vue 3 + Vant 4 + Pinia：独立完成移动端外卖应用，包含首页 Feed、店铺点菜、购物车多店铺分组、订单状态流转、地址 CRUD 等模块；使用 Pinia 替代 props 传递实现跨组件状态共享；封装 useAuth 组合式函数统一登录拦截；通过 rem + postcss 实现移动端自适应。

---

## 项目结构

```
src/
├── main.js                    # 入口：注册 Pinia / Router / Vant / Element Plus
├── App.vue                    # 根组件：布局 + KeepAlive + Footer
├── router/
│   └── index.js               # 10 条路由（懒加载 + meta + keepAlive）
├── stores/
│   └── home.js                # 核心 Store（6 类数据 + 15 getters + 20 actions）
├── composables/
│   └── useAuth.js             # 登录鉴权组合式函数
├── styles/
│   ├── variables.scss         # 全局 SCSS 变量（主题色/字号/间距）
│   └── mixins.scss            # 全局 Mixin（flex/省略号/细线/安全区）
├── components/                # 通用组件
│   ├── Footer.vue             # 底部 Tabbar（Vant Tabbar route 模式）
│   └── StoreHeader.vue        # 店铺头部（路由参数 + Store 数据）
└── views/                     # 10 个页面视图
    ├── home/                  # 首页（下拉刷新 + 搜索 + 分类 + Tab Feed）
    │   └── components/        # NavList / NavListItem
    ├── store/                 # 店铺详情（3 Tab：点菜/评价/商家）
    ├── cart/                  # 购物车（分组/全选/左滑删除）
    ├── order/                 # 订单管理（4 Tab + OrderSection 组件）
    │   └── components/
    ├── address/               # 地址管理（CRUD + 默认地址）
    ├── favorites/             # 我的收藏
    ├── login/                 # 登录
    ├── register/              # 注册
    ├── mine/                  # 我的
    └── not-found/             # 404
```
