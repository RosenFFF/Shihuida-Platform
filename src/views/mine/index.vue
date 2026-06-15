<template>
  <div class="mine-page">
    <!-- 用户信息区 -->
    <div class="user-card" @click="goToAuth">
      <!-- 未登录 -->
      <template v-if="!store.isLoggedIn">
        <div class="user-avatar">👤</div>
        <div class="user-info">
          <div class="user-name">点击登录</div>
          <div class="user-desc">登录后可享受更多服务</div>
        </div>
      </template>
      <!-- 已登录 -->
      <template v-else>
        <div class="user-avatar">{{ store.user?.avatar || '😊' }}</div>
        <div class="user-info">
          <div class="user-name">{{ store.user?.nickname }}</div>
          <div class="user-desc">{{ store.user?.phone }}</div>
        </div>
      </template>
      <van-icon name="arrow" color="#999" />
    </div>

    <!-- 订单入口 -->
    <div class="section-title">我的订单</div>
    <van-grid :column-num="4" clickable>
      <van-grid-item icon="orders-o" text="全部订单" to="/order" />
      <van-grid-item icon="clock-o" text="待支付" to="/order" />
      <van-grid-item icon="star-o" text="待评价" to="/order" />
      <van-grid-item icon="after-sale" text="售后" to="/order" />
    </van-grid>

    <!-- 功能菜单 -->
    <div class="section-title">常用功能</div>
    <van-cell-group inset>
      <van-cell title="收货地址" icon="location-o" is-link to="/address" />
      <van-cell title="我的收藏" icon="like-o" is-link to="/favorites" :value="store.likedCount || ''" />
      <van-cell title="优惠券" icon="coupon-o" is-link @click="showToast('功能开发中')" />
      <van-cell title="会员中心" icon="vip-card-o" is-link @click="showToast('功能开发中')" />
    </van-cell-group>

    <!-- 设置 -->
    <div class="section-title">其他</div>
    <van-cell-group inset>
      <van-cell title="设置" icon="setting-o" is-link @click="showToast('功能开发中')" />
      <van-cell title="关于我们" icon="info-o" is-link @click="showToast('v1.0.0')" />
      <van-cell
        v-if="store.isLoggedIn"
        title="退出登录"
        icon="revoke"
        is-link
        @click="handleLogout"
      />
    </van-cell-group>
  </div>
</template>

<script>
export default {
  name: "MinePage",
};
</script>
<script setup>
import { useRouter } from "vue-router";
import { showToast, showDialog } from "vant";
import { useHomeStore } from "@/stores/home";

const store = useHomeStore();
const router = useRouter();

function goToAuth() {
  if (!store.isLoggedIn) {
    router.push("/login");
  }
}

function handleLogout() {
  showDialog({ title: "提示", message: "确定要退出登录吗？" }).then(() => {
    store.logout();
    showToast("已退出登录");
  });
}
</script>

<style lang="scss" scoped>
.mine-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 0.32rem;
}

/* ========== 用户卡片 ========== */
.user-card {
  display: flex;
  align-items: center;
  gap: 0.28rem;
  padding: 0.6rem 0.4rem;
  background-image: linear-gradient(135deg, #ffc200 0%, #ffe066 100%);
  margin-bottom: 0.32rem;
  cursor: pointer;
}

.user-avatar {
  width: 1.4rem;
  height: 1.4rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  flex-shrink: 0;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 0.44rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 0.12rem;
}

.user-desc {
  font-size: 0.28rem;
  color: #8b6914;
}

/* ========== 分区标题 ========== */
.section-title {
  font-size: 0.3rem;
  color: #999;
  padding: 0.32rem 0.4rem 0.2rem;
}
</style>
