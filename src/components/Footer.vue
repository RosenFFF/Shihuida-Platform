<template>
  <van-tabbar
    route
    fixed
    placeholder
    active-color="#ffc200"
    inactive-color="#999"
    safe-area-inset-bottom
  >
    <van-tabbar-item replace to="/" icon="home-o">
      首页
    </van-tabbar-item>
    <van-tabbar-item replace to="/cart" icon="cart-o">
      购物车
    </van-tabbar-item>
    <van-tabbar-item replace to="/order" icon="orders-o">
      订单
    </van-tabbar-item>
    <van-tabbar-item replace to="/mine" icon="contact">
      我的
    </van-tabbar-item>
  </van-tabbar>
</template>

<script>
export default {
  name: "AppFooter",
};
</script>
