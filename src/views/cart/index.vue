<template>
  <div class="cart-page">
    <van-nav-bar title="购物车" fixed placeholder />

    <!-- 空状态 -->
    <van-empty v-if="store.cart.length === 0" description="购物车还是空的">
      <van-button type="warning" round to="/" class="go-home-btn">去首页逛逛</van-button>
    </van-empty>

    <!-- 购物车列表 -->
    <template v-else>
      <!-- 按店铺分组 -->
      <div v-for="(group, shopName) in groupedCart" :key="shopName" class="cart-group">
        <!-- 店铺头 -->
        <div class="group-header">
          <van-checkbox
            v-model="group.checked"
            @change="toggleShop(shopName, $event)"
            icon-size="18"
          />
          <img class="group-pic" :src="group.items[0].shopPic" />
          <span class="group-name">{{ shopName }}</span>
        </div>

        <!-- 商品列表 -->
        <van-swipe-cell v-for="item in group.items" :key="item.title">
          <div class="cart-item">
            <van-checkbox
              v-model="item.checked"
              icon-size="18"
              @change="calcTotal"
            />
            <img class="item-pic" :src="group.items[0].shopPic" />
            <div class="item-info">
              <div class="item-title">{{ item.title }}</div>
              <div class="item-price">¥{{ item.price }}</div>
            </div>
            <div class="item-qty">
              <van-icon name="minus" class="qty-btn" @click="changeCount(item, -1)" />
              <span class="qty-num">{{ item.count }}</span>
              <van-icon name="plus" class="qty-btn" @click="changeCount(item, 1)" />
            </div>
          </div>
          <template #right>
            <van-button type="danger" class="swipe-del" @click="removeItem(item)" square text="删除" />
          </template>
        </van-swipe-cell>
      </div>

      <!-- 底部结算栏 -->
      <div class="bottom-placeholder" />
      <div class="cart-bottom">
        <div class="bottom-left">
          <van-checkbox v-model="allChecked" icon-size="20" @change="toggleAll">
            全选
          </van-checkbox>
        </div>
        <div class="bottom-right">
          <span class="bottom-total">
            合计 <span class="total-price">¥{{ totalPrice }}</span>
          </span>
          <van-button
            type="warning"
            round
            :disabled="totalCount === 0"
            @click="goCheckout"
          >
            结算 ({{ totalCount }})
          </van-button>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
export default {
  name: "CartPage",
};
</script>
<script setup>
import { computed, watch } from "vue";
import { showToast } from "vant";
import { useHomeStore } from "@/stores/home";
import { useAuth } from "@/composables/useAuth";

const store = useHomeStore();
const { requireLogin } = useAuth();

// 每个 item 扩展 checked 字段
watch(
  () => store.cart.length,
  () => {
    store.cart.forEach((item) => {
      if (item.checked === undefined) item.checked = true;
    });
  },
  { immediate: true, deep: true }
);

// 按店铺名分组
const groupedCart = computed(() => {
  const groups = {};
  store.cart.forEach((item) => {
    const key = item.shopName || "未知店铺";
    if (!groups[key]) groups[key] = { items: [], checked: false };
    groups[key].items.push(item);
  });
  // 同步店铺勾选状态
  Object.keys(groups).forEach((key) => {
    groups[key].checked = groups[key].items.every((i) => i.checked);
  });
  return groups;
});

// 全选
const allChecked = computed({
  get: () => store.cart.length > 0 && store.cart.every((i) => i.checked),
  set: () => {},
});

function toggleAll(val) {
  store.cart.forEach((i) => (i.checked = val));
}

function toggleShop(shopName, val) {
  store.cart
    .filter((i) => (i.shopName || "未知店铺") === shopName)
    .forEach((i) => (i.checked = val));
}

// 已选总价 & 总数
const totalPrice = computed(() =>
  store.cart
    .filter((i) => i.checked)
    .reduce((s, i) => s + i.price * i.count, 0)
);

const totalCount = computed(() =>
  store.cart
    .filter((i) => i.checked)
    .reduce((s, i) => s + i.count, 0)
);

// 数量加减
function changeCount(item, delta) {
  if (delta < 0) {
    store.removeFromCart(item.title);
  } else {
    store.addToCart(item);
  }
}

// 删除
function removeItem(item) {
  const idx = store.cart.findIndex((i) => i.title === item.title);
  if (idx > -1) store.cart.splice(idx, 1);
}

// 结算
function goCheckout() {
  if (!requireLogin("/cart")) return;
  if (totalCount.value === 0) {
    showToast("请选择商品");
    return;
  }
  showToast(`正在结算 ${totalCount.value} 件商品，共 ¥${totalPrice.value}`);
}
</script>

<style lang="scss" scoped>
.cart-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 1.6rem;
}

.go-home-btn {
  margin-top: 0.32rem;
}

/* ========== 店铺分组 ========== */
.cart-group {
  margin: 0.32rem;
  background: #fff;
  border-radius: 0.24rem;
  overflow: hidden;
}

.group-header {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  padding: 0.28rem 0.32rem;
  border-bottom: 1px solid #f5f5f5;
}

.group-pic {
  width: 0.64rem;
  height: 0.64rem;
  border-radius: 0.12rem;
  object-fit: cover;
}

.group-name {
  font-size: 0.34rem;
  font-weight: 600;
  color: #333;
}

/* ========== 商品行 ========== */
.cart-item {
  display: flex;
  align-items: center;
  gap: 0.24rem;
  padding: 0.28rem 0.32rem;

  .van-checkbox {
    flex-shrink: 0;
  }
}

.item-pic {
  width: 1.6rem;
  height: 1.2rem;
  border-radius: 0.12rem;
  object-fit: cover;
  flex-shrink: 0;
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-title {
  font-size: 0.32rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.12rem;
  @include text-ellipsis;
}

.item-price {
  font-size: 0.34rem;
  font-weight: 700;
  color: #ff4d4f;
}

/* ========== 数量控制 ========== */
.item-qty {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  flex-shrink: 0;
}

.qty-btn {
  color: #ffc200;
  font-size: 0.4rem;
}

.qty-num {
  font-size: 0.32rem;
  font-weight: 600;
  min-width: 0.5rem;
  text-align: center;
}

/* ========== 滑动删除 ========== */
.swipe-del {
  height: 100%;
}

/* ========== 底部结算 ========== */
.bottom-placeholder {
  height: 1.4rem;
}

.cart-bottom {
  position: fixed;
  bottom: 1.3rem;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.2rem 0.32rem;
  background: #fff;
  box-shadow: 0 -1px 6px rgba(0, 0, 0, 0.06);
  z-index: 10;
  padding-bottom: calc(0.2rem + env(safe-area-inset-bottom, 0));
}

.bottom-left {
  font-size: 0.32rem;
  color: #333;
}

.bottom-right {
  display: flex;
  align-items: center;
  gap: 0.24rem;
}

.bottom-total {
  font-size: 0.3rem;
  color: #333;
}

.total-price {
  font-size: 0.4rem;
  font-weight: 700;
  color: #ff4d4f;
}
</style>
