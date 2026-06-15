<template>
  <div class="food-item" @click="goToStore">
    <img class="food-pic" :src="itemContent.pic" />

    <!-- ★ 收藏按钮 — 点它触发 action -->
    <button class="like-btn" @click.stop="store.toggleLike(itemContent)">
      <van-icon :name="isLiked ? 'like' : 'like-o'" :color="isLiked ? '#ff4d4f' : '#ccc'" size="22" />
    </button>

    <div class="food-right">
      <div class="food-title">{{ itemContent.title }}</div>
      <div class="food-sales">月售 {{ itemContent.sales }}</div>
      <div class="food-bottom">
        <span class="food-price">¥{{ itemContent.price }}</span>
        <div class="food-labels">
          <span
            v-for="(label, index) in itemContent.label"
            :key="index"
            class="food-label"
          >
            {{ label }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useHomeStore } from "@/stores/home";

const props = defineProps({
  itemContent: {
    type: Object,
    required: true,
  },
});

// ★ 第1步：拿到 store
const store = useHomeStore();

const router = useRouter();

// ★ 第2步：用 getter 判断当前菜是否已收藏（只读，不改数据）
const isLiked = computed(() =>
  store.likedItems.some((i) => i.title === props.itemContent.title)
);

// ★ 点击菜品 → 记录到 store → 跳转店铺页
function goToStore() {
  store.selectFood(props.itemContent);
  router.push("/store");
}
</script>

<style lang="scss" scoped>
.food-item {
  position: relative;
  display: flex;
  gap: 0.24rem;
  padding: 0.32rem;
  background-color: #fff;
  border-radius: 0.2rem;
  margin-bottom: 0.24rem;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:active {
    background-color: #f9f9f9;
  }
}

.like-btn {
  position: absolute;
  top: 0.2rem;
  right: 0.24rem;
  background: none;
  border: none;
  padding: 0.08rem;
  cursor: pointer;
  z-index: 1;
  -webkit-tap-highlight-color: transparent;
}

.food-pic {
  width: 2.4rem;
  height: 1.8rem;
  border-radius: 0.16rem;
  object-fit: cover;
  flex-shrink: 0;
}

.food-right {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
}

.food-title {
  font-size: 0.38rem;
  font-weight: 600;
  color: #333;
  padding-right: 0.64rem;       // ★ 给收藏按钮留空间
  @include text-ellipsis;
}

.food-sales {
  font-size: 0.28rem;
  color: #999;
}

.food-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.food-price {
  font-size: 0.4rem;
  font-weight: 700;
  color: #ff4d4f;
  flex-shrink: 0;
}

.food-labels {
  display: flex;
  gap: 0.12rem;
}

.food-label {
  font-size: 0.24rem;
  color: #e8a400;
  background: #fff8e8;
  padding: 0.04rem 0.16rem;
  border-radius: 0.08rem;
  white-space: nowrap;
}
</style>
