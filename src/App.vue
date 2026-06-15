<template>
  <div class="app">
    <!-- 主内容区域 -->
    <main class="app-main">
      <router-view v-slot="{ Component }">
        <keep-alive :include="['HomePage', 'CartPage', 'OrderPage', 'MinePage']">
          <component :is="Component" />
        </keep-alive>
      </router-view>
    </main>

    <!-- Vant 底部导航栏（fixed + placeholder 自动占位） -->
    <AppFooter />
  </div>
</template>

<script>
import AppFooter from "@/components/Footer.vue";

export default {
  name: "App",
  components: {
    AppFooter,
  },
};
</script>

<style>
/* === 全局重置 === */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>

<style scoped>
.app {
  width: 100%;
  height: 100vh;
  background-color: #f5f5f5;
}

.app-main {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
}
</style>
