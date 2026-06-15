# 🍔 食惠达 Shihuida — 移动端外卖平台

基于 **Vue 3 + Vant 4** 构建的移动端外卖应用，涵盖完整的点餐流程：商家浏览、菜品选购、购物车管理、地址选择、下单支付及订单追踪。

<p align="center">
  <img src="https://img.shields.io/badge/Vue-3.2-blue?logo=vuedotjs" alt="Vue 3">
  <img src="https://img.shields.io/badge/Vant-4.9-green?logo=vant" alt="Vant 4">
  <img src="https://img.shields.io/badge/Pinia-3.0-yellow?logo=pinia" alt="Pinia 3">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="License">
</p>

---

## ✨ 功能模块

| 模块 | 说明 |
|------|------|
| 🏠 **首页** | 商家分类导航、推荐商家列表 |
| 🏪 **商家详情** | 菜品浏览、规格选择、加入购物车 |
| 🛒 **购物车** | 多商家商品管理、数量调整、批量结算 |
| 📍 **地址管理** | 收货地址增删改查、默认地址设置 |
| 📋 **下单** | 订单确认、地址选择、提交下单 |
| 📦 **订单管理** | 订单列表、状态追踪（待付款/配送中/已完成） |
| ❤️ **收藏** | 商家/商品收藏管理 |
| 👤 **个人中心** | 用户信息展示与管理 |
| 🔐 **登录/注册** | 手机号验证码登录 |

---

## 🛠 技术栈

| 类别 | 技术 | 说明 |
|------|------|------|
| 框架 | Vue 3 (Composition API) | 响应式 UI 框架 |
| 构建工具 | Vue CLI 5 + Webpack | 工程化构建 |
| UI 组件库 | Vant 4.x | 移动端轻量组件库 |
| 后台组件 | Element Plus | 后台管理组件 |
| 状态管理 | Pinia 3.x | Vue 官方状态管理 |
| 路由 | Vue Router 4.x | SPA 路由管理 |
| CSS 预处理 | SCSS (Sass) | 变量、Mixin、嵌套 |
| 移动端适配 | amfe-flexible + postcss-pxtorem | Rem 自适应布局 |
| 代码规范 | ESLint | Vue 3 推荐规则 |

---

## 🚀 快速开始

```bash
# 克隆项目
git clone git@github.com:RosenFFF/Shihuida-Platform.git

# 进入目录
cd Shihuida-Platform

# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:8080）
npm run serve

# 构建生产版本
npm run build

# 代码检查
npm run lint
```

---

## 📁 项目结构

```
vue-waimai/
├── public/
│   ├── favicon.ico          # 网站图标
│   └── index.html           # HTML 模板
├── src/
│   ├── assets/              # 静态资源（图标、样式）
│   │   ├── logo.png
│   │   └── reset.css        # 全局重置样式
│   ├── components/          # 公共组件
│   │   ├── Footer.vue       # 底部导航栏（Tabbar）
│   │   ├── StoreHeader.vue  # 店铺页头
│   │   └── HelloWorld.vue   # 示例组件
│   ├── composables/         # 组合式函数（Composables）
│   │   └── useAuth.js       # 登录认证逻辑
│   ├── router/              # 路由配置
│   │   └── index.js         # 路由表
│   ├── stores/              # Pinia 状态管理
│   │   └── home.js          # 首页数据 Store
│   ├── styles/              # 全局样式
│   │   ├── variables.scss   # SCSS 变量
│   │   └── mixins.scss      # SCSS Mixin
│   ├── views/               # 页面视图
│   │   ├── home/            # 首页
│   │   ├── store/           # 商家详情
│   │   ├── cart/            # 购物车
│   │   ├── order/           # 订单
│   │   ├── favorites/       # 收藏
│   │   ├── address/         # 地址管理
│   │   ├── mine/            # 个人中心
│   │   ├── login/           # 登录
│   │   ├── register/        # 注册
│   │   └── not-found/       # 404
│   ├── App.vue              # 根组件
│   └── main.js              # 入口文件
├── babel.config.js          # Babel 配置
├── jsconfig.json            # JS 路径别名配置
└── vue.config.js            # Vue CLI + PostCSS 配置（pxtorem）
```

---

## 📱 移动端适配

- **设计稿基准**：375px（iPhone 6/7/8）
- **方案**：`amfe-flexible` 动态设置根字体大小 + `postcss-pxtorem` 自动转换 px → rem
- **根字号**：`rootValue: 37.5`（375 / 10）
- **禁止缩放**：`<meta user-scalable=no>`

开发时直接写 px，构建后自动转为 rem：

```scss
// 编写
.header { height: 40px; font-size: 16px; }

// 编译后
.header { height: 1.0667rem; font-size: 0.42667rem; }
```

---

## 📄 许可

[MIT License](LICENSE)
