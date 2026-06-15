<template>
  <div class="order-section">
    <van-empty v-if="list.length === 0" description="暂无订单" />

    <div v-for="order in list" :key="order.id" class="order-card">
      <!-- 店铺信息 -->
      <div class="order-header">
        <img class="order-shop-pic" :src="order.shopPic" />
        <span class="order-shop-name">{{ order.shopName }}</span>
        <span class="order-status">{{ statusText(order.status) }}</span>
      </div>

      <!-- 商品列表 -->
      <div class="order-items">
        <div v-for="(item, i) in order.items" :key="i" class="order-item">
          <span class="order-item-name">{{ item.title }}</span>
          <span class="order-item-count">×{{ item.count }}</span>
          <span class="order-item-price">¥{{ item.price }}</span>
        </div>
      </div>

      <!-- 底部统计 + 操作 -->
      <div class="order-footer">
        <div class="order-meta">
          <span>共 {{ order.totalCount }} 件</span>
          <span class="order-time">{{ order.time }}</span>
        </div>
        <div class="order-total">
          合计 <span class="order-total-price">¥{{ order.totalPrice }}</span>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="order-actions" v-if="order.status !== 'done'">
        <van-button
          v-if="order.status === 'pending'"
          size="small"
          type="danger"
          round
          @click="$emit('pay', order.id)"
        >
          去支付
        </van-button>
        <van-button
          v-if="order.status === 'paid'"
          size="small"
          type="warning"
          round
          @click="$emit('review', order.id)"
        >
          去评价
        </van-button>
        <van-button
          v-if="order.status === 'pending' || order.status === 'paid'"
          size="small"
          plain
          round
          @click="$emit('refund', order.id)"
        >
          申请售后
        </van-button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  list: {
    type: Array,
    default: () => [],
  },
});

defineEmits(["pay", "review", "refund"]);

function statusText(status) {
  const map = {
    pending: "待支付",
    paid: "待评价",
    done: "已完成",
    refund: "售后中",
  };
  return map[status] ?? status;
}
</script>

<style lang="scss" scoped>
.order-section {
  padding: 0.32rem;
}

/* ========== 订单卡片 ========== */
.order-card {
  background: #fff;
  border-radius: 0.24rem;
  padding: 0.32rem;
  margin-bottom: 0.32rem;
}

/* ========== 店铺头部 ========== */
.order-header {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  padding-bottom: 0.24rem;
  border-bottom: 1px solid #f5f5f5;
}

.order-shop-pic {
  width: 0.72rem;
  height: 0.72rem;
  border-radius: 0.12rem;
  object-fit: cover;
}

.order-shop-name {
  flex: 1;
  font-size: 0.34rem;
  font-weight: 600;
  color: #333;
}

.order-status {
  font-size: 0.28rem;
  color: #ff6034;
}

/* ========== 商品列表 ========== */
.order-items {
  padding: 0.24rem 0;
}

.order-item {
  display: flex;
  align-items: center;
  padding: 0.12rem 0;
  font-size: 0.3rem;

  &-name {
    flex: 1;
    color: #555;
    @include text-ellipsis;
  }

  &-count {
    color: #999;
    margin: 0 0.24rem;
  }

  &-price {
    color: #333;
    font-weight: 500;
  }
}

/* ========== 底部 ========== */
.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 0.24rem;
  border-top: 1px solid #f5f5f5;
}

.order-meta {
  font-size: 0.26rem;
  color: #999;
}

.order-time {
  margin-left: 0.24rem;
}

.order-total {
  font-size: 0.3rem;
  color: #333;
}

.order-total-price {
  font-size: 0.38rem;
  font-weight: 700;
  color: #ff4d4f;
}

/* ========== 操作按钮 ========== */
.order-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.2rem;
  padding-top: 0.24rem;
}
</style>
