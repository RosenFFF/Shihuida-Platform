# 食惠达（ShiHuiDa）— 面试问答手册

> 以面试官视角设计的问题清单 + 高分开场白 + 话术建议。配合 `technical-analysis.md` 使用效果更佳。

---

## 目录

- [A. 项目概述话术（1-3 分钟版本）](#a-项目概述话术)
- [B. 移动端适配](#b-移动端适配)
- [C. 状态管理（Pinia）](#c-状态管理pinia)
- [D. Vue Router 与 KeepAlive](#d-vue-router-与-keepalive)
- [E. 组件设计与通信](#e-组件设计与通信)
- [F. 购物车逻辑](#f-购物车逻辑)
- [G. 订单系统](#g-订单系统)
- [H. 鉴权与登录](#h-鉴权与登录)
- [I. SCSS 工程化](#i-scss-工程化)
- [J. Vue 3 基础](#j-vue-3-基础)
- [K. 性能优化](#k-性能优化)
- [L. 开放性问题](#l-开放性问题)
- [M. 反问面试官](#m-反问面试官)

---

## A. 项目概述话术

### 版本一：30 秒电梯演讲

> "我做了一个移动端外卖电商应用叫**食惠达**，基于 **Vue 3 + Vant 4 + Pinia** 开发。覆盖了首页浏览、店铺点菜、购物车、订单流转、地址管理等完整交易链路。用了 **amfe-flexible + postcss-pxtorem** 做移动端自适应，Pinia 统一管理跨页面共享状态，封装了 **useAuth** 组合式函数做登录鉴权。项目包含 10 个页面、5 个通用组件，完整实现了一个外卖 App 的核心功能。"

### 版本二：2 分钟详细介绍

> "我做的是一个移动端外卖 App。技术栈是 **Vue 3.2 + Vant 4 + Pinia 3 + Vue Router 4 + SCSS**。
>
> **架构层面**，我用 Pinia 管理了 6 大类业务状态——菜单数据、购物车、订单、用户、地址、收藏——写了 14 个 getter 和 20 个 action。所有跨页面共享的数据都走 Store，避免了深层 props 传递。
>
> **移动端适配**用的是 amfe-flexible + postcss-pxtorem 方案，设计稿 375px，rootValue 设 37.5，开发时直接写 px，构建时自动转 rem。还做了安全区适配、0.5px 细线、点击态反馈这些移动端细节。
>
> **业务逻辑**上，购物车实现了多店铺分组展示、单选/全选联动、左滑删除。订单系统设计了一个 4 状态流转——待支付 → 待评价 → 已完成，中间状态用 Pinia getter 动态过滤展示在不同 Tab 里。
>
> **代码复用方面**，我封装了 useAuth 组合式函数，把登录拦截和回跳逻辑集中管理，购物车和店铺两个页面都复用同一套逻辑。地址新增/编辑也复用了同一个弹层组件，用 editingId 来区分模式。
>
> **性能方面**，4 个主 Tab 页用了 KeepAlive 缓存，路由组件全部懒加载，静态配置数据（像 14 家店的菜单映射表）放在模块顶层而不是 state 里，不参与响应式追踪，避免不必要的性能开销。"

### 回答框架建议

面试官问"介绍一下你的项目"时，用 **STAR-L 框架**：

| 要素 | 内容 |
|------|------|
| **S**ituation | 独立开发一个移动端外卖电商应用 |
| **T**ask | 实现完整交易链路，移动端适配，状态管理 |
| **A**ction | Vue 3 + Vant 4 + Pinia；rem 适配；Composables 封装；KeepAlive |
| **R**esult | 10 页面 + 5 组件，完整外卖核心功能 |
| **L**earning | 移动端适配原理、状态管理最佳实践、Composables 设计模式 |

---

## B. 移动端适配

### B1. "你这个项目是怎么做移动端适配的？"

**面试官想听**：是否理解 rem 原理，是否知道其他方案，为什么选这个方案。

**参考答案**：

> "我用的是 **amfe-flexible + postcss-pxtorem** 的组合方案。
>
> 原理分两层：
> - **运行时层**：amfe-flexible 在页面加载时，把屏幕宽度等分为 10 份，设置 `document.documentElement.style.fontSize = clientWidth / 10`。比如 iPhone 6 宽度 375px，1rem 就等于 37.5px。
> - **构建时层**：postcss-pxtorem 在 Webpack 编译阶段，自动把 CSS 中的 px 值按 `rootValue: 37.5` 的比例转为 rem。
>
> 这样开发时我按 375px 设计稿直接写 px，构建后自动变成 rem，在不同宽度设备上等比例缩放。
>
> 配置上我还做了两个细节：
> - `propList: ["*", "!border*"]` —— 排除 border 属性不转换，防止 1px 边框在高清屏上变成小数
> - `selectorBlackList: [".norem"]` —— 给一个逃生舱，加了 `.norem` 类名的元素不转换"

### B2. "除了 rem，你还了解其他移动端适配方案吗？"

**参考答案**：

> "还有两种主流方案：
>
> **1. vw/vh 方案**：直接用视口单位，`postcss-px-to-viewport` 插件把 px 转成 vw。优点是不需要 JS 介入设置根字体大小，缺点是 vw 和 rem 混用时容易出问题，而且 vw 转出来的值可能很长的小数。
>
> **2. 媒体查询 + 固定断点**：给几个主流屏幕宽度写不同的样式。优点是兼容性好，缺点是维护成本高，做不到无缝适配。
>
> **3. scale 缩放方案**：用 CSS transform scale 整体缩放页面。适合大屏可视化项目，但不适合移动端，因为会影响事件坐标和文字渲染。
>
> 我选 rem 方案的原因是：社区成熟、Vant 官方推荐、开发体验好（写 px 不用换算）。"

### B3. "rootValue 为什么是 37.5？如果设计稿是 750 呢？"

**参考答案**：

> "因为我的设计稿基准是 375px 宽度。amfe-flexible 把屏幕宽度等分 10 份，375 / 10 = 37.5。
>
> 如果设计稿是 750px（2x 图），rootValue 就设 75。判断依据是：`rootValue = 设计稿宽度 / 10`。
>
> 注意 rootValue 的值要和 amfe-flexible 的 `1rem = 屏幕宽度 / 10` 这个公式保持一致，否则实际显示的尺寸就不对了。"

### B4. "为什么要排除 border 属性？"

**参考答案**：

> "border 通常是 1px，如果被转成 rem，在 iPhone 6 上就是 1/37.5 = 0.0267rem = 约 1px，看起来没问题。但在其他宽度的设备上，比如 iPhone 12 Pro Max（428px 宽），1rem = 42.8px，0.0267 × 42.8 ≈ 1.14px，边框就变粗了。
>
> 而且 1px 边框在移动端还有一个独立的问题：Retina 屏上 1 CSS px 对应 2-3 个物理像素，1px 边框看起来会比设计稿粗。这通常用 `transform: scaleY(0.5)` 的 hairline 方案解决，而不是通过 rem 转换。"

---

## C. 状态管理（Pinia）

### C1. "为什么选 Pinia 而不是 Vuex？"

**面试官想听**：是否了解 Pinia 的优势，是否做过技术调研。

**参考答案**：

> "几个原因：
>
> 1. **Vue 官方推荐**：Vue 3 生态下 Pinia 是官方推荐的状态管理库，Vuex 5 实际上就是 Pinia。
>
> 2. **API 更简洁**：Pinia 没有 mutations，直接在 actions 里改 state。写一个功能少写一个 mutations 对象，代码量少很多。
>
> 3. **TypeScript 友好**：不需要声明复杂的类型包装，Pinia 自动推断所有类型。
>
> 4. **DevTools 体验更好**：Pinia DevTools 面板可以看到每个 store 的完整状态树、时间旅行、action 日志。
>
> 5. **模块化更自然**：Pinia 的每个 store 就是一个独立的 `defineStore` 调用，不需要像 Vuex 那样嵌套 modules。
>
> 不过我的项目比较小，没有用多个 store，把所有状态放在一个 store 里也够用，但 Pinia 本身支持按需拆分。"

### C2. "你的 Store 里 getter 和 action 分别承担什么角色？"

**参考答案**：

> "简单记法：**getter 回答'是什么'，action 回答'做什么'**。
>
> 举个例子：
> - `cartTotalPrice` 是 getter：购物车总价是多少？这是一个计算结果，依赖 cart 里的数据，cart 变了它自动重算。
> - `addToCart` 是 action：把商品加入购物车。这是一个操作，会修改 state。
>
> getter 的特点：
> - 只读、有缓存（类似 computed），依赖不变就不重新算
> - 必须是同步纯函数
> - 可以通过 `this` 访问其他 getter
>
> action 的特点：
> - 能改 state、能异步（调接口）、能有副作用
> - 通过 `this` 直接访问 state 和其他 action
> - 不限于只改一个字段，可以串行多个操作"

### C3. "STORE_MENUS、STORE_REVIEWS、STORE_INFO 为什么放在 defineStore 外面而不是 state 里？"

**面试官想听**：是否有性能意识，是否理解 Vue 响应式系统的代价。

**参考答案**：

> "这是我有意做的优化。这三个对象是 14 家店各 5-6 道菜的静态配置数据，总共大概 100+ 条数据，它们在运行时永远不会被修改。
>
> 如果放在 state 里，Pinia 内部会用 `reactive()` 包裹，每个属性都会被 Proxy 代理，所有嵌套对象都被深度响应式化。这会带来三个问题：
> 1. **内存开销**：每个属性都需要额外的 Proxy 和依赖收集
> 2. **DevTools 负担**：序列化展示大量静态数据导致面板卡顿
> 3. **语义不清**：state 暗示"会变化的数据"，静态配置放 state 里造成混淆
>
> 放在模块顶层作为普通常量，getter 直接引用，既不参与响应式追踪，又保留了按需查询的能力。"

### C4. "如果购物车数据要持久化，你怎么做？"

**参考答案**：

> "几种方案：
>
> 1. **pinia-plugin-persistedstate**：最省事的方案，一个插件搞定。配置 `persist: true`，自动同步到 localStorage。
>
> 2. **手动 watch + localStorage**：在 Store 里 watch cart 和 user 的变化，写 localStorage；初始化时从 localStorage 读回来。
>    ```js
>    state: () => ({
>      cart: JSON.parse(localStorage.getItem('cart') || '[]'),
>    }),
>    ```
>
> 3. **结合后端 API**：登录后从服务器拉购物车数据，操作时同步到后端。适合多端同步场景。
>
> 如果我要做的话，会选方案 1，因为省代码且稳定。但要注意防抖——频繁操作购物车时不宜每次都写 localStorage。"

---

## D. Vue Router 与 KeepAlive

### D1. "KeepAlive 在你的项目里怎么用的？为什么这么设计？"

**参考答案**：

> "我在 App.vue 里用 `<keep-alive :include="['HomePage', 'CartPage', 'OrderPage', 'MinePage']">` 包裹 router-view。
>
> **为什么缓存这 4 个页面？** 因为它们是底部 Tabbar 的 4 个主页面，用户在它们之间频繁切换。如果不缓存：
> - 每次切换 Tab 都重新创建组件实例、重新渲染
> - 滚动位置丢失（首页翻了 3 屏，切到购物车再切回来，又回到顶部）
> - 表单状态丢失（购物车里刚选好的商品，切换一下全没了）
>
> **为什么子页面不缓存？** 像登录、注册、地址管理这些页面，每次进入都应该是全新状态。比如登录页不能保留上次输入的密码。
>
> **实现细节**：`:include` 的值是组件的 `name` 属性，不是路由 name。所以每个组件都显式声明了 `export default { name: "HomePage" }`。用 `<script setup>` 时没有 `name` 选项，所以我采用混合模式：`<script>` 定义 name，`<script setup>` 写逻辑。"

### D2. "路由懒加载是怎么做的？好处是什么？"

**参考答案**：

> "所有 10 条路由都用动态 import：`component: () => import('@/views/home')`。
>
> Webpack 遇到 `import()` 会把它单独打包成一个 chunk。用户访问 `/` 时只加载首页的 JS，访问 `/cart` 时才加载购物车的 JS。
>
> 好处：
> 1. **首屏加载快**：不用一次下载所有页面的代码
> 2. **按需加载**：用户可能只用首页和购物车，永远不会访问收藏页，那收藏页的代码就不会被下载
>
> 不过要注意，如果 chunk 切太细（比如每个小组件都懒加载），反而会增加 HTTP 请求数。我这个项目按页面维度切分，10 个 chunk 是比较合理的粒度。"

### D3. "`router.replace` 和 `router.push` 你在什么场景用哪个？"

**参考答案**：

> "项目里用 replace 的场景：
> 1. **底部 Tab 切换**：`<van-tabbar-item replace to="/">`。如果用 push，用户在 4 个 Tab 之间切换会产生一堆历史记录，点返回会在 Tab 间跳来跳去，体验很差。
> 2. **登录成功后**：`router.replace(redirect)`。登录页不应该留在历史记录里，登录成功后用户点返回应该回到登录前的页面，而不是又回到登录页。
>
> 用 push 的场景：
> 1. **从首页进入店铺**：`router.push('/store')`。用户点返回应该回到首页，所以需要一条新的历史记录。
> 2. **从"我的"进入地址管理**：`router.push('/address')`。同理，需要保留返回路径。"

### D4. "404 路由 `/:pathMatch(.*)*` 是什么含义？"

**参考答案**：

> "这是 Vue Router 4 的通配语法。拆开来看：
> - `:pathMatch` — 一个动态参数
> - `(.*)` — 正则，匹配任意字符
> - `*` — 可重复 0 次或多次（匹配 `/a/b/c` 这样的多级路径）
>
> 任何没有被前面路由匹配到的路径都会命中这条规则，显示 404 页面。
>
> Vue Router 3 的写法是 `*`，Vue Router 4 必须用这个正则语法，因为 Vue Router 4 不再支持简单的 `*` 通配符。"

---

## E. 组件设计与通信

### E1. "你的项目里组件之间怎么通信？"

**参考答案**：

> "三种方式，各有用武之地：
>
> **1. Pinia Store（最主要）**：跨页面、跨组件的共享数据都走 Store。购物车数据在 A 页面修改，B 页面自动更新。不需要在组件树里层层传递。
>
> **2. Props + Events（局部组件）**：像 OrderSection 这种被同一个父组件复用多次的子组件，用 props 传入不同数据源，用 emit 向父组件报告事件。这样组件和 Store 解耦，更通用。
>
> **3. Composable（逻辑复用）**：useAuth 把登录拦截逻辑从组件中抽离，多个组件都可以调用 `requireLogin()`。它不传递数据，传递的是**行为**。
>
> 我特意避免了 provide/inject，因为那会让数据流变得不透明，调试时不好追踪数据来源。"

### E2. "NavListItem 里的收藏按钮，为什么用 `@click.stop`？"

**参考答案**：

> "这是一个典型的事件冒泡问题。NavListItem 整行点击会跳转店铺（`@click="goToStore"`），而收藏按钮在整行内部。如果不加 `.stop`：
> - 用户点收藏 → 触发 `toggleLike` → 事件冒泡到外层 → 触发 `goToStore` → 跳转页面
> - 用户只是想收藏，却被强制跳转了
>
> 加了 `.stop` 后，点击收藏按钮事件不会冒泡，`goToStore` 不会被触发。
>
> 类似的问题在收藏页也有：删除按钮用 `@click.stop` 防止触发整行跳转。"

### E3. "地址页的新增/编辑是怎么复用的？"

**参考答案**：

> "用了一个状态标记 `editingId` 来区分模式：
> - `editingId = null` → 新增模式，打开弹层时清空表单
> - `editingId = 有值` → 编辑模式，打开弹层时回填表单数据
>
> 保存时也根据 `editingId` 判断：
> - 新增 → `store.addAddress({ ...form })`
> - 编辑 → 找到旧地址，`Object.assign(addr, { ...form })` 覆盖
>
> 这种方式的好处是：
> 1. 一个弹层组件处理两种场景，没有重复代码
> 2. 表单校验逻辑只需要写一次
> 3. 如果要加新字段，只需要改一个地方"

---

## F. 购物车逻辑

### F1. "购物车的多店铺分组是怎么实现的？"

**面试官想听**：computed 的复杂用法，数据聚合能力。

**参考答案**：

> "核心是一个 computed 属性 `groupedCart`，把平铺的商品列表按 `shopName` 聚合成店铺分组：
>
> ```js
> const groupedCart = computed(() => {
>   const groups = {};
>   store.cart.forEach(item => {
>     const key = item.shopName || "未知店铺";
>     if (!groups[key]) groups[key] = { items: [], checked: false };
>     groups[key].items.push(item);
>   });
>   // 同步店铺级全选状态
>   Object.keys(groups).forEach(key => {
>     groups[key].checked = groups[key].items.every(i => i.checked);
>   });
>   return groups;
> });
> ```
>
> 关键点：
> 1. `shopName` 是在 `addToCart` 时从 `selectedFood.title` 带过来的，确保每个商品知道自己属于哪个店铺
> 2. 店铺级的 `checked` 是派生状态——当该店铺下所有商品都勾选时才为 true
> 3. 模板里用 `v-for="(group, shopName) in groupedCart"` 直接遍历分组结果
>
> 这个 computed 依赖 cart 的变化，cart 里任何商品数量或勾选状态变了，分组结果自动更新。"

### F2. "全选和单店全选之间的联动是怎么处理的？"

**参考答案**：

> "有三层勾选逻辑：
>
> **第一层：单个商品勾选**。每个 cart item 在加入购物车时自动设 `checked = true`，用户点击 checkbox 切换。
>
> **第二层：店铺全选**。店铺 checkbox 的 `v-model` 绑定 `group.checked`（这个值是 computed 派生出来的，实时反映该店铺下所有商品是否都勾选）。`@change` 事件触发 `toggleShop(shopName, val)`，把该店铺下所有商品的 checked 同步设置。
>
> **第三层：全局全选**。全选 checkbox 用一个可写 computed：
> ```js
> const allChecked = computed({
>   get: () => store.cart.every(i => i.checked),
>   set: () => {},  // 不通过 v-model setter，而是用 @change 手动控制
> });
> ```
> 点击全选 → 触发 `@change="toggleAll"` → 遍历所有 item 设置 checked。
>
> 这三层是联动关系：
> - 单个商品取消 → 店铺全选自动取消 → 全局全选自动取消
> - 全局全选 → 所有店铺全选 → 所有商品勾选"

### F3. "addToCart 里做了什么特殊处理？"

**参考答案**：

> "做了两件事：
>
> 1. **去重**：先查 cart 里有没有同 title 的商品。有就 count++，没有就 push 新对象。
>
> 2. **防止引用污染**：push 时用 `{ ...item, count: 1 }` 浅拷贝，而不是直接 push item。因为 item 来自 store 的菜单数据，如果直接引用，后续在 cart 里修改 count 等字段，可能污染原始菜单数据。同理，创建订单时也用 `this.cart.map(i => ({ ...i }))` 做了深拷贝，确保清空购物车不影响已生成的订单。"

---

## G. 订单系统

### G1. "订单状态是怎么流转的？"

**参考答案**：

> "4 种状态：**pending**（待支付）→ **paid**（待评价）→ **done**（已完成），以及可以从 pending 或 paid 进入的 **refund**（售后中）。
>
> 流转通过一个 action 控制：
> ```js
> updateOrderStatus(orderId, status) {
>   const order = this.orders.find(o => o.id === orderId);
>   if (order) order.status = status;
> }
> ```
>
> 页面用 getter 自动过滤：
> ```js
> pendingOrders: state.orders.filter(o => o.status === 'pending'),
> reviewOrders:  state.orders.filter(o => o.status === 'paid'),
> refundOrders:  state.orders.filter(o => o.status === 'refund'),
> ```
>
> 用户点"去支付"后，status 从 pending 变成 paid，这个订单自动从"待支付" Tab 消失，出现在"待评价" Tab。完全不需要手动切换视图——getter 的响应式特性自动处理了。"

### G2. "createOrder 里为什么要深拷贝购物车数据？"

**参考答案**：

> "createOrder 的最后一步是 `this.clearCart()` 清空购物车。如果订单的 items 直接引用 cart 的 item 对象，清空 cart 数组会导致订单的 items 里的数据也丢失（虽然数组本身不会被 GC，但 `splice` 等操作可能出问题，而且语义上也不应该共享引用）。
>
> 更深层的原因是：订单一旦生成就是**不可变快照**——下单时商品是什么价格、什么数量，应该永远不变。如果购物车里的同款商品后来改了价格，不应该影响已生成的订单。
>
> 所以用 `this.cart.map(i => ({ ...i }))` 做了浅拷贝——每个 item 对象都是新的，和 cart 彻底解耦。"

### G3. "订单 ID 用 `Date.now().toString(36)` 是怎么考虑的？"

**参考答案**：

> "`Date.now()` 返回当前时间戳的毫秒数，是一个 13 位的十进制数字。`.toString(36)` 把它转成 36 进制，得到大约 8 位的字符串。
>
> 选这个方案的原因：
> 1. **唯一性**：同一毫秒内不太可能创建两个订单（前端单用户场景），加上 36 进制转换，碰撞概率极低
> 2. **简洁**：生成的 ID 像 `mj8x2k` 这样，比 UUID 短得多，适合展示
> 3. **无依赖**：不需要引入 nanoid 或 uuid 库
>
> 但在真实项目中会用后端生成的订单号，因为前端时间戳不可靠（用户可能改系统时间），且多用户场景下碰撞概率不可忽略。"

---

## H. 鉴权与登录

### H1. "你的 useAuth 组合式函数是怎么设计的？"

**参考答案**：

> "useAuth 把登录相关的逻辑集中管理，提供 5 个能力：
>
> ```js
> export function useAuth() {
>   const store = useHomeStore();
>   const router = useRouter();
>
>   // 1. 只读状态
>   const isLoggedIn = computed(() => store.isLoggedIn);
>   const user = computed(() => store.user);
>
>   // 2. 登录拦截（核心方法）
>   function requireLogin(redirectPath) {
>     if (store.isLoggedIn) return true;
>     const redirect = redirectPath || router.currentRoute.value.fullPath;
>     router.push({ path: "/login", query: { redirect } });
>     return false;  // ★ 返回 false 让调用方知道已跳转
>   }
>
>   // 3-5. 登录/注册/登出
>   function login(phone) { store.login(phone); }
>   function register(phone, nickname) { store.register(phone, nickname); }
>   function logout() { store.logout(); }
>
>   return { isLoggedIn, user, requireLogin, login, register, logout };
> }
> ```
>
> 设计要点：
> - **返回值设计**：`requireLogin` 返回 boolean，调用方可以 `if (!requireLogin()) return;` 简洁地中断后续逻辑
> - **redirect 参数**：让登录页知道登录成功后跳回哪里，实现无缝体验
> - **默认取当前路由**：不传 redirectPath 时自动取当前页面路径"

### H2. "登录回跳是怎么实现的？"

**参考答案**：

> "分三步：
>
> **第一步**：调用 `requireLogin('/cart')`，它检测到未登录，执行 `router.push({ path: '/login', query: { redirect: '/cart' } })`。
>
> **第二步**：用户在登录页填写手机号密码，提交后触发 `handleLogin`：
> ```js
> function handleLogin() {
>   store.login(phone.value);
>   const redirect = route.query.redirect || "/mine";
>   router.replace(redirect);
> }
> ```
>
> **第三步**：用 `router.replace` 跳回原页面。用 replace 而不是 push 是关键——这样登录页不会留在浏览器历史里，用户点返回不会又回到登录页。
>
> 这个模式我在购物车结算和店铺购买两个地方都复用了，只需要传入不同的 redirectPath。"

---

## I. SCSS 工程化

### I1. "你的 SCSS 全局变量和 Mixin 是怎么注入的？"

**参考答案**：

> "通过 `vue.config.js` 的 `css.loaderOptions.scss.additionalData`：
>
> ```js
> scss: {
>   additionalData: `
>     @use "@/styles/variables.scss" as *;
>     @use "@/styles/mixins.scss" as *;
>   `,
> },
> ```
>
> 这段配置会在每个 `<style lang="scss">` 块编译前自动拼接在开头。
>
> 为什么用 `@use` 而不是 `@import`？
> - `@import` 已被 Sass 官方废弃，重复 import 会导致多次编译
> - `@use` 只加载一次，默认带命名空间（防止变量名冲突）
> - `as *` 展开命名空间，所有组件内可以直接用 `$primary-color` 而不是 `variables.$primary-color`
>
> 这个方案的好处是：**零配置使用**。组件里不用 import 任何东西，直接用变量和 mixin。"

### I2. "你的 hairline mixin 是怎么实现 0.5px 细线的？"

**参考答案**：

> "利用了 CSS transform 的缩放：
>
> ```scss
> @mixin hairline($position: bottom, $color: $border-color) {
>   position: relative;
>   &::after {
>     content: "";
>     position: absolute;
>     #{$position}: 0;  // Sass 插值，支持 top/bottom/left/right
>     left: 0;
>     width: 100%;
>     height: 1px;
>     background-color: $color;
>     transform: scaleY(0.5);      // Y 轴缩到 50%
>     transform-origin: 0 0;
>   }
> }
> ```
>
> 原理：先画一条 1px 高的伪元素线，然后用 `transform: scaleY(0.5)` 把它的视觉高度压缩到 0.5 CSS px。在 2x Retina 屏上，0.5 CSS px = 1 物理像素，刚好是最细的线。
>
> 在 3x 屏上理论上是 1.5 物理像素，但视觉效果已经足够细，肉眼几乎分辨不出来。"

---

## J. Vue 3 基础

### J1. "你项目里同时用了 `<script>` 和 `<script setup>`，为什么？"

**参考答案**：

> "这是 Options API 和 Composition API 的混合使用。
>
> `<script>` 用 Options API 定义 `name` 属性——因为 `<script setup>` 没有直接的 `name` 选项。我需要 `name` 有两个用途：
> 1. **KeepAlive 匹配**：`:include="['HomePage']"` 是按组件的 name 属性匹配的
> 2. **Vue DevTools 调试**：DevTools 组件树里显示的是组件的 name
>
> `<script setup>` 用 Composition API 写逻辑——ref、computed、watch、调用 store，代码更简洁，不用写 `setup()` 函数和 return。
>
> 也可以在 `<script setup>` 里用 `defineOptions({ name: '...' })` 来定义 name（Vue 3.3+），但当前项目用的是 3.2，所以用了混合写法。"

### J2. "ref 和 reactive 你怎么选？"

**参考答案**：

> "我在项目里**几乎全用 ref**，reactive 只在地址编辑表单用了一次（`reactive({ name, phone, address, isDefault })`）。
>
> 选 ref 的原因：
> 1. **解构不丢失响应式**：reactive 对象解构后基本类型会丢失响应式，需要 `toRefs` 包装
> 2. **可以整体替换**：`ref.value = newValue` 是合法的，reactive 不能整体替换
> 3. **心智负担小**：所有响应式变量都用 `.value` 访问，不用区分哪些是 reactive 哪些不是
>
> reactive 适合的场景：一个对象的多个属性在模板里频繁使用，不需要解构，比如表单数据。"

### J3. "`computed` 和 `watch` 你分别用在什么场景？"

**参考答案**：

> "**computed**：从现有数据派生新数据。比如购物车总价、当前 Tab 数据、是否已登录。特点是只读、有缓存、声明式。
>
> **watch**：数据变化后执行副作用。比如监听 `cart.length` 变化，给新加入的商品自动设 `checked = true`。
>
> 一个判断原则：如果结果要显示在模板里，用 computed；如果变化后要做某事（调 API、写 localStorage、操作 DOM），用 watch。"

---

## K. 性能优化

### K1. "你做了哪些性能优化？"

**参考答案**：

> "主要有 5 个优化点：
>
> 1. **路由懒加载**：10 个路由全部动态 import，Webpack 自动代码分割
> 2. **KeepAlive 页面缓存**：4 个 Tab 页缓存，避免重复渲染和状态丢失
> 3. **静态数据不参与响应式**：STORE_MENUS 等放在模块顶层，不用 reactive 包裹
> 4. **computed 替代 methods**：需要计算的值用 computed（有缓存），不用 methods（每次渲染都重新算）
> 5. **v-if 条件渲染**：订单操作按钮用 `v-if` 而不是 `v-show`——每个订单只会显示 1-2 个按钮，不需要的按钮不渲染 DOM
>
> 如果进一步优化，还可以做：
> - 图片懒加载（vant 的 van-image 支持 lazy-load）
> - 虚拟列表（首页菜品多时用 virtual-scroller）
> - 打包分析（webpack-bundle-analyzer 看哪个 chunk 大）"

### K2. "KeepAlive 有什么坑吗？"

**参考答案**：

> "主要有两个注意点：
>
> 1. **内存占用**：被缓存的组件实例不会销毁，如果缓存太多大页面，内存会持续增长。我这只缓存 4 个 Tab 页，数量可控。
>
> 2. **`activated` / `deactivated` 生命周期**：被缓存的组件不会触发 `mounted` / `unmounted`，而是触发 `activated`（切回来时）和 `deactivated`（切走时）。如果组件里有需要在每次进入时刷新的逻辑（比如从服务器拉最新数据），要写在 `activated` 里。
>
> 3. **`:include` 用的是组件 name**：如果组件没设 name 或拼写错误，就不会被缓存。而且 name 是字符串匹配，重构时改了 name 要同步更新 include 数组。"

---

## L. 开放性问题

### L1. "如果这个项目要上线，你觉得还有哪些地方需要完善？"

**参考答案**：

> "从几个维度来看：
>
> **功能层面**：
> - 接真实的支付 SDK（微信/支付宝），目前是模拟支付
> - 接入真实后端 API，替换前端硬编码的模拟数据
> - 加上图片懒加载（第一屏以外的菜品图片延迟加载）
> - 搜索功能目前只是 UI，需要实现搜索逻辑
>
> **技术层面**：
> - 加上 TypeScript，特别是 Store 和 API 接口的类型定义
> - 错误处理：网络请求失败、登录超时等边界情况
> - 单元测试：至少覆盖购物车逻辑和订单状态流转的单元测试
>
> **用户体验**：
> - 骨架屏（替换目前的空白 loading）
> - 下拉刷新接入真实数据
> - 加入动画过渡（页面切换、弹层出现）
> - token 过期自动刷新"
>
> **工程化**：
> - CI/CD 流水线
> - 代码规范 + pre-commit hooks（husky + lint-staged）
> - 打包体积监控

### L2. "如果让你重新设计这个项目，你会怎么做？"

**参考答案**：

> "有几个改进方向：
>
> 1. **上 TypeScript**：从一开始就用 TS，Store 的类型、API 的返回类型、组件的 props 类型都会更安全。
>
> 2. **多 Store 拆分**：目前所有状态挤在一个 home store 里，虽然项目小够用，但按领域拆分会更清晰——`useCartStore`、`useOrderStore`、`useUserStore`、`useAddressStore`。
>
> 3. **API 层抽象**：把模拟数据封装成统一的 API 接口（`getStoreMenu(id)`、`submitOrder(data)` 等），未来接真实后端时只需要改 API 实现，组件代码不用动。
>
> 4. **使用 Vite 替代 Vue CLI**：开发服务器启动更快，HMR 体验更好，而且 Webpack 已经被 Vite 取代成为 Vue 生态的主流构建工具。
>
> 5. **状态持久化**：购物车和用户登录态用 pinia-plugin-persistedstate 持久化到 localStorage，刷新页面不丢失。"

### L3. "你觉得这个项目最大的技术难点是什么？"

**参考答案**：

> "如果一定要挑一个最有挑战的点，我觉得是**购物车的多层级联动勾选**。
>
> 它涉及三层状态（商品级、店铺级、全局级），而且有联动关系。我的做法是：
> - 商品级 checked 是原始数据（存在 cart item 上）
> - 店铺级 checked 是 computed 派生出来的（该店所有商品都勾选才为 true）
> - 全局全选是可写 computed（get 看所有商品是否都勾选，set 空实现，通过 @change 手动控制）
>
> 这里有一个容易踩的坑：全选 computed 的 setter。如果 setter 里直接改所有 item 的 checked，会触发 computed 重新计算，可能导致响应式更新循环。所以我把 setter 设为空函数，在 `@change` 事件里手动调用 `toggleAll` 来避免这个问题。
>
> 另外，checked 字段不是 item 原有的属性，是通过 watch `cart.length` 变化动态扩展上去的。这个设计也保证了新加入的商品默认就是勾选状态。"

### L4. "你是如何处理异步操作的？比如模拟网络请求？"

**参考答案**：

> "项目里的异步操作主要用 `setTimeout` 模拟：
>
> ```js
> // 登录模拟
> setTimeout(() => {
>   store.login(phone.value);
>   loading.value = false;
>   showToast("登录成功");
>   router.replace(redirect);
> }, 800);
>
> // 下拉刷新模拟
> function onRefresh() {
>   setTimeout(() => {
>     refreshing.value = false;
>     showToast("刷新成功");
>   }, 1000);
> }
> ```
>
> Pinia action 里也有一个异步示例 `fetchFoodList`，用 `async/await` + `new Promise` 模拟了从服务器拉数据。
>
> 在实际项目中，这些 `setTimeout` 会替换成 axios 或 fetch 调用。但关键模式是一样的：**loading 状态管理 + 异步完成后更新 Store**。这个模式在真实项目中完全适用。"

---

## M. 反问面试官

面试最后，面试官通常会问"你有什么想问我的吗？"。这里准备几个有深度的问题：

### 技术方向

1. "团队目前前端项目用的是 Vue 还是 React？移动端适配方案是 rem 还是 vw？"
2. "团队在状态管理上有什么偏好吗？Pinia、Vuex 还是别的方案？"
3. "团队的代码评审流程是怎样的？对实习生的代码质量有什么要求？"
4. "团队有在做 TypeScript 迁移吗？对类型的严格程度是怎样的？"

### 业务方向

5. "实习生入职后大概会负责什么样的工作？是独立项目还是参与现有项目？"
6. "团队目前主要在做 toC 还是 toB 的业务？"
7. "前端和设计师的协作流程是怎样的？"

### 成长方向

8. "团队对实习生的培养计划是怎样的？有没有 mentor 带？"
9. "实习期间有机会接触后端或全栈的工作吗？"

---

## 附：高频追问速查表

| 你说... | 面试官可能追问... | 准备好在技术分析文档的位置 |
|---------|-----------------|------------------------|
| "用了 Pinia 状态管理" | Pinia 和 Vuex 有什么区别？ | §6 状态管理 |
| "做了移动端适配" | rootValue 为什么是 37.5？ | §4 移动端适配 |
| "keep-alive 缓存页面" | include 匹配的是什么？ | §5 路由设计 |
| "购物车分组展示" | 怎么处理全选联动的？ | §8.2 购物车 |
| "订单状态流转" | 4 种状态之间怎么转？ | §8.4 订单管理 |
| "useAuth 组合式函数" | 登录后怎么回到之前的页面？ | §H 鉴权 |
| "SCSS 全局变量" | @use 和 @import 有什么区别？ | §9 样式系统 |
| "路由懒加载" | Webpack 怎么代码分割的？ | §5 路由设计 |

---

> **使用建议**：先把每个问题的答案用自己的话复述一遍，不要死记硬背。面试时讲自己真正理解的东西，语气会自然很多。遇到答不上来的真诚说"这个我不太确定，但我推测是..."比硬编强。
