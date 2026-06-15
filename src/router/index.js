import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/home"),
    meta: { title: "首页", keepAlive: true },
  },
  {
    path: "/cart",
    name: "cart",
    component: () => import("@/views/cart"),
    meta: { title: "购物车", keepAlive: true },
  },
  {
    path: "/order",
    name: "order",
    component: () => import("@/views/order"),
    meta: { title: "订单", keepAlive: true },
  },
  {
    path: "/mine",
    name: "mine",
    component: () => import("@/views/mine"),
    meta: { title: "我的", keepAlive: true },
  },
  {
    path: "/address",
    name: "address",
    component: () => import("@/views/address"),
    meta: { title: "管理收货地址" },
  },
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/login"),
    meta: { title: "登录" },
  },
  {
    path: "/register",
    name: "register",
    component: () => import("@/views/register"),
    meta: { title: "注册" },
  },
  {
    path: "/favorites",
    name: "favorites",
    component: () => import("@/views/favorites"),
    meta: { title: "我的收藏" },
  },
  {
    path: "/store",
    name: "store",
    component: () => import("@/views/store"),
    meta: { title: "店铺" },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "notFound",
    component: () => import("@/views/not-found"),
    meta: { title: "页面不存在" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
