# 食惠达 Shihuida — 移动端外卖平台

基于 Vue 3 + Vant 构建的移动端外卖应用，支持商家浏览、商品选购、购物车、下单、收藏等功能。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3 (Composition API) |
| 构建 | Vue CLI 5 + Webpack |
| UI 库 | Vant 4.x（移动端） |
| 状态管理 | Pinia 3.x |
| 路由 | Vue Router 4.x |
| CSS | SCSS + PostCSS (pxtorem) |
| 适配 | amfe-flexible（Rem 布局） |

## 功能模块

- **首页** — 商家分类导航、推荐列表
- **商家详情** — 菜品浏览、规格选择
- **购物车** — 多商家商品管理
- **下单** — 地址选择、订单提交
- **订单管理** — 订单列表与状态追踪
- **收藏** — 商家/商品收藏
- **个人中心** — 用户信息管理
- **登录/注册** — 手机号认证

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run serve

# 构建生产版本
npm run build
```

## 项目结构

```
src/
├── assets/           # 静态资源（图标、图片）
├── components/       # 公共组件
│   ├── Footer.vue           # 底部导航栏
│   ├── StoreHeader.vue      # 店铺页头
│   └── HelloWorld.vue       # 示例组件
├── composables/      # 组合式函数
│   └── useAuth.js           # 认证逻辑
├── router/           # 路由配置
├── stores/           # Pinia 状态管理
│   └── home.js              # 首页数据
├── styles/           # SCSS 变量与混入
├── views/            # 页面视图
│   ├── home/                # 首页
│   ├── store/               # 商家详情
│   ├── cart/                # 购物车
│   ├── order/               # 订单
│   ├── favorites/           # 收藏
│   ├── address/             # 地址管理
│   ├── mine/                # 个人中心
│   ├── login/               # 登录
│   ├── register/            # 注册
│   └── not-found/           # 404
├── App.vue           # 根组件
└── main.js           # 入口文件
```

## 移动端适配

- 设计稿基准：375px
- Rem 适配：`amfe-flexible` 设置根字体大小
- PostCSS 插件：`postcss-pxtorem` 自动转换 px → rem
- 禁止缩放：`user-scalable=no`

## 许可

Private — 个人学习项目
