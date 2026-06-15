<template>
  <div class="order-page">
    <!-- Tab 栏 -->
    <van-tabs v-model:active="activeTab" color="#ffc200" sticky>
      <van-tab title="全部">
        <OrderSection :list="store.orders" @pay="handlePay" @review="handleReview" @refund="handleRefund" />
      </van-tab>
      <van-tab title="待支付">
        <OrderSection :list="store.pendingOrders" @pay="handlePay" />
      </van-tab>
      <van-tab title="待评价">
        <OrderSection :list="store.reviewOrders" @review="handleReview" />
      </van-tab>
      <van-tab title="售后">
        <OrderSection :list="store.refundOrders" />
      </van-tab>
    </van-tabs>
  </div>
</template>

<script>
export default {
  name: "OrderPage",
};
</script>
<script setup>
import { ref } from "vue";
import { showToast, showDialog } from "vant";
import { useHomeStore } from "@/stores/home";
import OrderSection from "./components/OrderSection.vue";

const store = useHomeStore();
const activeTab = ref(0);

// 去支付 → 状态变为"待评价"
function handlePay(orderId) {
  store.updateOrderStatus(orderId, "paid");
  showToast("支付成功");
}

// 去评价
function handleReview(orderId) {
  showDialog({
    title: "评价",
    message: "给这个订单打个分吧～",
  }).then(() => {
    store.updateOrderStatus(orderId, "done");
    showToast("评价成功");
  });
}

// 申请售后 → 状态变为"售后"
function handleRefund(orderId) {
  showDialog({
    title: "申请售后",
    message: "确定要申请退款吗？",
  }).then(() => {
    store.updateOrderStatus(orderId, "refund");
    showToast("已提交售后申请");
  });
}
</script>

<style lang="scss" scoped>
.order-page {
  min-height: 100vh;
  background-color: #f5f5f5;
}
</style>
