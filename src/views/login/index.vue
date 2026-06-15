<template>
  <div class="login-page">
    <van-nav-bar title="登录" left-arrow @click-left="$router.back()" />

    <div class="login-header">
      <div class="login-avatar">🍜</div>
      <div class="login-title">欢迎来到外卖</div>
      <div class="login-sub">登录后可享受更多优惠</div>
    </div>

    <van-form @submit="handleLogin" class="login-form">
      <van-cell-group inset>
        <van-field
          v-model="phone"
          name="phone"
          label="手机号"
          placeholder="请输入手机号"
          type="tel"
          maxlength="11"
          :rules="[{ required: true, message: '请输入手机号' }, { pattern: /^1\d{10}$/, message: '手机号格式不正确' }]"
        />
        <van-field
          v-model="password"
          name="password"
          label="密码"
          placeholder="请输入密码"
          type="password"
          :rules="[{ required: true, message: '请输入密码' }, { min: 6, message: '密码至少6位' }]"
        />
      </van-cell-group>

      <div class="login-btn-wrap">
        <van-button type="warning" block round native-type="submit" :loading="loading">
          登录
        </van-button>
      </div>

      <div class="login-links">
        <span @click="$router.push('/register')">还没有账号？去注册</span>
      </div>
    </van-form>
  </div>
</template>

<script>
export default {
  name: "LoginPage",
};
</script>
<script setup>
import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import { showToast } from "vant";
import { useHomeStore } from "@/stores/home";

const store = useHomeStore();
const router = useRouter();
const route = useRoute();
const phone = ref("");
const password = ref("");
const loading = ref(false);

function handleLogin() {
  loading.value = true;
  // 模拟登录延迟
  setTimeout(() => {
    store.login(phone.value, password.value);
    loading.value = false;
    showToast("登录成功");

    // 登录后跳回来源页或首页
    const redirect = route.query.redirect || "/mine";
    router.replace(redirect);
  }, 800);
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background: #fff;
}

.login-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.8rem 0 0.64rem;
}

.login-avatar {
  font-size: 1.6rem;
  margin-bottom: 0.32rem;
}

.login-title {
  font-size: 0.48rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 0.16rem;
}

.login-sub {
  font-size: 0.3rem;
  color: #999;
}

.login-form {
  padding: 0 0.32rem;
}

.login-btn-wrap {
  padding: 0.64rem 0.32rem 0.32rem;
}

.login-links {
  text-align: center;
  font-size: 0.3rem;
  color: #ffc200;
}
</style>
