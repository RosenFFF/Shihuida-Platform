<template>
  <div class="store-page">
    <!-- 店铺头部 -->
    <StoreHeader />

    <!-- Tab 栏：点菜 / 评价 / 商家 -->
    <van-tabs v-model:active="activeTab" sticky offset-top="1.2rem" color="#ffc200">
      <!-- ======== Tab 1：点菜 ======== -->
      <van-tab title="点菜">
        <div class="menu-section">
          <div
            v-for="(item, index) in store.currentStoreMenu"
            :key="index"
            class="menu-row"
          >
            <div class="menu-info">
              <div class="menu-name">{{ item.title }}</div>
              <div class="menu-meta">
                <span class="menu-sales">月售 {{ item.sales }}</span>
                <span
                  v-for="(label, i) in item.label"
                  :key="i"
                  class="menu-label"
                >
                  {{ label }}
                </span>
              </div>
              <div class="menu-price">¥{{ item.price }}</div>
            </div>
            <div class="menu-action">
              <van-icon
                v-if="getCartCount(item.title) > 0"
                name="minus"
                class="cart-btn"
                @click="store.removeFromCart(item.title)"
              />
              <span v-if="getCartCount(item.title) > 0" class="cart-count">
                {{ getCartCount(item.title) }}
              </span>
              <van-icon
                name="plus"
                class="cart-btn cart-btn--add"
                @click="store.addToCart(item)"
              />
            </div>
          </div>
        </div>
      </van-tab>

      <!-- ======== Tab 2：评价 ======== -->
      <van-tab title="评价">
        <div class="review-section">
          <!-- 评分概览 -->
          <div class="review-summary">
            <span class="review-score">4.8</span>
            <van-rate v-model="reviewScore" :size="14" color="#ffc200" void-color="#eee" readonly />
            <span class="review-count">共 {{ store.currentStoreReviews.length }} 条评价</span>
          </div>

          <!-- 评价列表 -->
          <div
            v-for="(review, index) in store.currentStoreReviews"
            :key="index"
            class="review-item"
          >
            <div class="review-header">
              <div class="review-user">
                <van-icon name="contact" size="20" color="#ccc" />
                <span>{{ review.user }}</span>
              </div>
              <span class="review-date">{{ review.date }}</span>
            </div>
            <div class="review-rating">
              <van-rate v-model="review.rating" :size="12" color="#ffc200" void-color="#eee" readonly />
            </div>
            <div class="review-content">{{ review.content }}</div>
          </div>

          <!-- 空评价兜底 -->
          <van-empty v-if="store.currentStoreReviews.length === 0" description="暂无评价" />
        </div>
      </van-tab>

      <!-- ======== Tab 3：商家 ======== -->
      <van-tab title="商家">
        <div class="info-section">
          <div class="info-card">
            <div class="info-title">商家公告</div>
            <div class="info-desc">{{ store.currentStoreInfo.desc ?? '暂无介绍' }}</div>
          </div>

          <div class="info-card">
            <div class="info-title">商家信息</div>
            <div class="info-row">
              <van-icon name="location-o" />
              <span>{{ store.currentStoreInfo.address ?? '暂无' }}</span>
            </div>
            <div class="info-row">
              <van-icon name="clock-o" />
              <span>营业时间：{{ store.currentStoreInfo.hours ?? '暂无' }}</span>
            </div>
            <div class="info-row">
              <van-icon name="phone-o" />
              <span>电话：{{ store.currentStoreInfo.phone ?? '暂无' }}</span>
            </div>
          </div>
        </div>
      </van-tab>
    </van-tabs>

    <!-- 底部占位 -->
    <div class="bottom-placeholder" />

    <!-- 底部操作栏（始终显示） -->
    <div class="bottom-bar">
      <!-- 客服 -->
      <div class="bottom-service" @click="contactService">
        <van-icon name="service-o" size="24" />
        <span>客服</span>
      </div>

      <!-- 购物车 -->
      <div class="bottom-cart" @click="showCartPopup = true">
        <van-icon name="cart-o" :badge="store.cartTotalCount || ''" size="26" />
        <span>购物车</span>
      </div>

      <!-- 加入购物车 -->
      <van-button type="warning" class="btn-add" @click="addCurrentToCart">
        加入购物车
      </van-button>

      <!-- 立即购买 -->
      <van-button type="danger" class="btn-buy" @click="buyNow">
        立即购买
      </van-button>
    </div>

    <!-- 地址选择弹层（结算前） -->
    <van-action-sheet
      v-model:show="showAddressSheet"
      title="选择收货地址"
      :actions="addressActions"
      cancel-text="取消"
      @select="onAddressSelect"
    />

    <!-- 购物车弹层 -->
    <van-popup v-model:show="showCartPopup" position="bottom" round :style="{ maxHeight: '50%' }">
      <div class="popup-cart">
        <div class="popup-title">
          购物车
          <span class="popup-clear" @click="store.clearCart()">清空</span>
        </div>
        <div v-if="store.cart.length === 0" class="popup-empty">
          <van-empty description="购物车是空的" />
        </div>
        <div v-else class="popup-list">
          <div v-for="(item, index) in store.cart" :key="index" class="popup-row">
            <span class="popup-name">{{ item.title }}</span>
            <span class="popup-price">¥{{ item.price }}</span>
            <div class="popup-action">
              <van-icon name="minus" @click="store.removeFromCart(item.title)" />
              <span>{{ item.count }}</span>
              <van-icon name="plus" @click="store.addToCart(item)" />
            </div>
          </div>

          <!-- 结算区 -->
          <div class="popup-checkout">
            <span class="popup-total">合计 ¥{{ store.cartTotalPrice }}</span>
            <van-button type="danger" round @click="goCheckout">
              前往结算
            </van-button>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script>
export default {
  name: "StorePage",
};
</script>
<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { showToast } from "vant";
import StoreHeader from "@/components/StoreHeader.vue";
import { useHomeStore } from "@/stores/home";
import { useAuth } from "@/composables/useAuth";

const store = useHomeStore();
const router = useRouter();
const { requireLogin } = useAuth();
const activeTab = ref(0);
const reviewScore = ref(5);
const showCartPopup = ref(false);
const showAddressSheet = ref(false);
const pendingAction = ref(null);   // 'checkout' | 'buynow'

const addressActions = computed(() =>
  store.addresses.map((a) => ({
    name: `${a.name}  ${a.phone}\n${a.address}`,
    id: a.id,
  }))
);

function getCartCount(title) {
  const item = store.cart.find((i) => i.title === title);
  return item ? item.count : 0;
}

function addCurrentToCart() {
  // 把当前店铺第一道菜加入购物车（快速加购入口）
  if (store.currentStoreMenu.length > 0) {
    store.addToCart(store.currentStoreMenu[0]);
    showToast("已加入购物车");
  }
}

function buyNow() {
  if (store.cart.length === 0) {
    showToast("请先添加商品");
    return;
  }
  if (!requireLogin()) return;
  pendingAction.value = "buynow";
  showAddressSheet.value = true;
}

function contactService() {
  showToast("客服功能开发中");
}

function goCheckout() {
  showCartPopup.value = false;
  if (!requireLogin()) return;
  pendingAction.value = "checkout";
  showAddressSheet.value = true;
}

function onAddressSelect(action) {
  store.setDefaultAddress(action.id);
  showAddressSheet.value = false;

  if (pendingAction.value === "buynow") {
    store.createOrder();
    router.push("/order");
  } else {
    const order = store.createOrder();
    if (order) {
      showToast(`下单成功！订单号 ${order.id}`);
    }
  }
  pendingAction.value = null;
}
</script>

<style lang="scss" scoped>
.store-page {
  min-height: 100%;
  padding-bottom: 1.6rem;
}

/* ========== 点菜：菜单列表 ========== */
.menu-section {
  padding: 0.4rem;
}

.menu-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.32rem 0;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }
}

.menu-info {
  flex: 1;
  min-width: 0;
}

.menu-name {
  font-size: 0.38rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.12rem;
}

.menu-meta {
  display: flex;
  align-items: center;
  gap: 0.16rem;
  margin-bottom: 0.12rem;
}

.menu-sales {
  font-size: 0.26rem;
  color: #999;
}

.menu-label {
  font-size: 0.22rem;
  color: #e8a400;
  background: #fff8e8;
  padding: 0.04rem 0.12rem;
  border-radius: 0.06rem;
}

.menu-price {
  font-size: 0.36rem;
  font-weight: 700;
  color: #ff4d4f;
}

/* ========== 加减按钮 ========== */
.menu-action {
  display: flex;
  align-items: center;
  gap: 0.16rem;
  flex-shrink: 0;
}

.cart-btn {
  font-size: 0.48rem;
  color: #ffc200;

  &--add {
    color: #ffc200;
  }
}

.cart-count {
  font-size: 0.32rem;
  font-weight: 600;
  color: #333;
  min-width: 0.4rem;
  text-align: center;
}

/* ========== 评价 ========== */
.review-section {
  padding: 0.4rem;
}

.review-summary {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  padding: 0.4rem;
  margin-bottom: 0.32rem;
  background: linear-gradient(135deg, #fff8e1, #fff);
  border-radius: 0.2rem;
}

.review-score {
  font-size: 0.8rem;
  font-weight: 700;
  color: #ffc200;
}

.review-count {
  font-size: 0.28rem;
  color: #999;
  margin-left: auto;
}

.review-item {
  padding: 0.32rem 0;
  border-bottom: 1px solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.16rem;
}

.review-user {
  display: flex;
  align-items: center;
  gap: 0.12rem;
  font-size: 0.32rem;
  font-weight: 600;
  color: #333;
}

.review-date {
  font-size: 0.26rem;
  color: #bbb;
}

.review-rating {
  margin-bottom: 0.16rem;
}

.review-content {
  font-size: 0.32rem;
  color: #555;
  line-height: 1.6;
}

/* ========== 商家信息 ========== */
.info-section {
  padding: 0.4rem;
}

.info-card {
  background: #fff;
  border-radius: 0.2rem;
  padding: 0.4rem;
  margin-bottom: 0.32rem;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
}

.info-title {
  font-size: 0.38rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 0.24rem;
  padding-left: 0.16rem;
  border-left: 3px solid #ffc200;
}

.info-desc {
  font-size: 0.32rem;
  color: #555;
  line-height: 1.8;
}

.info-row {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  padding: 0.2rem 0;
  font-size: 0.32rem;
  color: #555;
  border-bottom: 1px solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }

  .van-icon {
    color: #ffc200;
    flex-shrink: 0;
  }
}

/* ========== 底部操作栏 ========== */
.bottom-placeholder {
  height: 1.6rem;
}

.bottom-bar {
  position: fixed;
  bottom: 1.3rem;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 0.16rem;
  padding: 0.16rem 0.32rem;
  background-color: #fff;
  box-shadow: 0 -1px 6px rgba(0, 0, 0, 0.06);
  z-index: 10;
  padding-bottom: calc(0.16rem + env(safe-area-inset-bottom, 0));
}

.bottom-service,
.bottom-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.04rem;
  font-size: 0.24rem;
  color: #666;
  flex-shrink: 0;
  padding: 0 0.08rem;
  cursor: pointer;

  .van-icon {
    color: #666;
  }
}

.btn-add,
.btn-buy {
  flex: 1;
  height: 0.96rem;
  font-size: 0.36rem;
  font-weight: 600;
  border-radius: 0.48rem;
  border: none;
}

/* ========== 购物车弹层 ========== */
.popup-cart {
  padding: 0.4rem;
}

.popup-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.4rem;
  font-weight: 700;
  margin-bottom: 0.32rem;
}

.popup-clear {
  font-size: 0.3rem;
  font-weight: 400;
  color: #999;
  cursor: pointer;
}

.popup-empty {
  padding: 0.8rem 0;
}

.popup-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.24rem 0;
  border-bottom: 1px solid #f5f5f5;
}

.popup-name {
  font-size: 0.34rem;
  color: #333;
  flex: 1;
}

.popup-price {
  font-size: 0.34rem;
  font-weight: 600;
  color: #ff4d4f;
  margin: 0 0.32rem;
}

.popup-action {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  font-size: 0.34rem;
  font-weight: 600;

  .van-icon {
    color: #ffc200;
    font-size: 0.44rem;
  }
}

.popup-checkout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 0.32rem;
  margin-top: 0.32rem;
  border-top: 1px solid #eee;
}

.popup-total {
  font-size: 0.38rem;
  font-weight: 700;
  color: #333;
}
</style>
