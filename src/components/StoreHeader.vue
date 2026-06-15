<template>
  <div class="store-header">
    <!-- 顶部导航 -->
    <van-nav-bar
      :title="store.selectedFood?.title ?? '店铺详情'"
      left-arrow
      fixed
      placeholder
      @click-left="$router.back()"
    />

    <!-- 店铺背景图 -->
    <div class="store-banner">
      <img :src="store.selectedFood?.banner" />
    </div>

    <!-- 店铺信息卡片 -->
    <div class="store-info">
      <img class="store-pic" :src="store.selectedFood?.pic" />
      <div class="store-detail">
        <div class="store-name">{{ store.selectedFood?.title ?? '店铺名称' }}</div>
        <div class="store-meta">
          <van-rate v-model="rate" :size="12" color="#ffc200" void-color="#eee" readonly />
          <span class="store-score">4.8</span>
          <span class="store-sales">月售 {{ store.selectedFood?.sales ?? 0 }}</span>
        </div>
        <div class="store-delivery">
          <span class="delivery-tag">免配送费</span>
          <span class="delivery-time">约30分钟送达</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useHomeStore } from "@/stores/home";

const store = useHomeStore();
const rate = ref(5);
</script>

<style lang="scss" scoped>
.store-header {
  background-image: linear-gradient(180deg, #ffc400 0%, #ffc400 40%, #fff 100%);
}

.store-banner {
  width: 100%;
  height: 3.2rem;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.store-info {
  display: flex;
  gap: 0.28rem;
  padding: 0 0.4rem 0.4rem;
  align-items: center;
}

.store-pic {
  width: 1.8rem;
  height: 1.8rem;
  border-radius: 0.2rem;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.store-detail {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.16rem;
  min-width: 0;
}

.store-name {
  font-size: 0.44rem;
  font-weight: 700;
  color: #333;
  @include text-ellipsis;
}

.store-meta {
  display: flex;
  align-items: center;
  gap: 0.12rem;
  font-size: 0.26rem;
  color: #999;
}

.store-score {
  color: #ffc200;
  font-weight: 600;
}

.store-delivery {
  display: flex;
  gap: 0.24rem;
  font-size: 0.24rem;
  color: #999;
}

.delivery-tag {
  background: #fff;
  color: #ff6034;
  padding: 0.04rem 0.16rem;
  border-radius: 0.06rem;
  font-size: 0.22rem;
}
</style>
