<template>
  <div class="favorites-page">
    <van-nav-bar title="我的收藏" left-arrow fixed placeholder @click-left="$router.back()" />

    <van-empty v-if="store.likedItems.length === 0" description="还没有收藏，去首页逛逛吧" />

    <div v-else class="fav-list">
      <div
        v-for="(item, index) in store.likedItems"
        :key="index"
        class="fav-item"
        @click="goToStore(item)"
      >
        <img class="fav-pic" :src="item.pic" />
        <div class="fav-info">
          <div class="fav-title">{{ item.title }}</div>
          <div class="fav-meta">
            <span>月售 {{ item.sales }}</span>
            <span class="fav-price">¥{{ item.price }}</span>
          </div>
          <div class="fav-labels">
            <span v-for="(label, i) in item.label" :key="i" class="fav-label">{{ label }}</span>
          </div>
        </div>
        <van-icon
          name="delete-o"
          class="fav-del"
          @click.stop="store.toggleLike(item)"
        />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "FavoritesPage",
};
</script>
<script setup>
import { useRouter } from "vue-router";
import { useHomeStore } from "@/stores/home";

const store = useHomeStore();
const router = useRouter();

function goToStore(item) {
  store.selectFood(item);
  router.push("/store");
}
</script>

<style lang="scss" scoped>
.favorites-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.fav-list {
  padding: 0.32rem;
}

.fav-item {
  display: flex;
  gap: 0.24rem;
  background: #fff;
  border-radius: 0.2rem;
  padding: 0.28rem;
  margin-bottom: 0.24rem;
  align-items: center;
  cursor: pointer;

  &:active {
    background: #f9f9f9;
  }
}

.fav-pic {
  width: 2rem;
  height: 1.5rem;
  border-radius: 0.16rem;
  object-fit: cover;
  flex-shrink: 0;
}

.fav-info {
  flex: 1;
  min-width: 0;
}

.fav-title {
  font-size: 0.36rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.12rem;
  @include text-ellipsis;
}

.fav-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.26rem;
  color: #999;
  margin-bottom: 0.12rem;
}

.fav-price {
  font-size: 0.34rem;
  font-weight: 700;
  color: #ff4d4f;
}

.fav-labels {
  display: flex;
  gap: 0.12rem;
}

.fav-label {
  font-size: 0.22rem;
  color: #e8a400;
  background: #fff8e8;
  padding: 0.04rem 0.12rem;
  border-radius: 0.06rem;
}

.fav-del {
  font-size: 0.48rem;
  color: #ccc;
  flex-shrink: 0;
  padding: 0.16rem;
}
</style>
