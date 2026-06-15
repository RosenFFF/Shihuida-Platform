<template>
  <div class="home">
    <!-- 头部：渐变背景 + 地址栏 + 搜索栏 -->
    <div class="header">
      <div class="header-top">
        <div class="text">外卖</div>
        <div class="location" @click="$router.push('/address')">
          <van-icon name="location" />
          <span>{{ store.defaultAddress?.address ?? '添加地址' }}</span>
          <van-icon name="arrow" />
        </div>
      </div>
      <div class="search">
        <van-icon name="search" class="search-icon" />
        <input type="text" placeholder="请输入商品名称" />
      </div>
    </div>
    <!-- 下拉刷新包裹 -->
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh" class="home-scroll">
      <!-- 分类菜单 -->
      <div class="menu">
      <div class="big-menu">
        <div
          v-for="(item, index) in store.big_sort"
          :key="index"
          class="menu-item"
        >
          <span class="menu-icon">{{ item.emoji }}</span>
          <span class="menu-name">{{ item.name }}</span>
        </div>
      </div>
      <div class="small-menu">
        <div
          v-for="(item, index) in store.small_sort"
          :key="index"
          class="menu-item menu-item--small"
        >
          <span class="menu-icon menu-icon--small">{{ item.emoji }}</span>
          <span class="menu-name">{{ item.name }}</span>
        </div>
      </div>
    </div>
    <!-- 菜单栏 -->
    <van-tabs v-model:active="active">
      <van-tab
        v-for="(item, index) in store.centent_nav_list"
        :title="item.tab"
        :key="index"
      >
        <NavList :tabIndex="index" />
      </van-tab>
    </van-tabs>
    </van-pull-refresh>
  </div>
</template>

<script>
export default {
  name: "HomePage",
};
</script>
<script setup>
import { ref } from "vue";
import { showToast } from "vant";
import NavList from "./components/NavList.vue";
import { useHomeStore } from "@/stores/home";

const store = useHomeStore();
const active = ref(0);
const refreshing = ref(false);

function onRefresh() {
  setTimeout(() => {
    refreshing.value = false;
    showToast("刷新成功");
  }, 1000);
}
</script>

<style lang="scss" scoped>
/* ========== 头部区域 ========== */
.header {
  background-image: linear-gradient(180deg, #ffc400 0%, #ffc400 60%, #fff 100%);
  padding: 0.32rem 0.4rem 0.48rem;
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.4rem;

  .text {
    font-size: 0.56rem;
    font-weight: 700;
    color: #333;
  }

  .location {
    display: flex;
    align-items: center;
    gap: 0.08rem;
    font-size: 0.34rem;
    color: #555;
    background: rgba(255, 255, 255, 0.55);
    padding: 0.12rem 0.24rem;
    border-radius: 0.28rem;
  }
}

/* ========== 搜索栏 ========== */
.search {
  position: relative;
  display: flex;
  align-items: center;
  height: 0.96rem;

  .search-icon {
    position: absolute;
    left: 0.3rem;
    top: 50%;
    transform: translateY(-50%);
    font-size: 0.46rem;
    color: #999;
    z-index: 1;
    pointer-events: none;
  }

  input {
    width: 100%;
    height: 100%;
    padding: 0 0.4rem 0 0.96rem;
    border: none;
    border-radius: 0.48rem;
    background-color: #fff;
    font-size: 0.36rem;
    color: #333;
    outline: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

    &::placeholder {
      color: #bbb;
      font-size: 0.34rem;
    }
  }
}

/* ========== 分类菜单 ========== */
.menu {
  padding: 0.48rem 0.16rem;
  background-color: #fff;
}

.big-menu {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.32rem 0;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid #f0f0f0;
}

.small-menu {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.36rem 0;
  padding-top: 0.4rem;
}

.menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.16rem;
}

.menu-icon {
  font-size: 0.72rem;
  line-height: 1;

  &--small {
    font-size: 0.56rem;
  }
}

.menu-name {
  font-size: 0.28rem;
  color: #666;
  white-space: nowrap;
}
</style>
