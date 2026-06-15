<template>
  <div class="register-page">
    <van-nav-bar title="注册" left-arrow @click-left="$router.back()" />

    <van-form @submit="handleRegister" class="register-form">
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
          v-model="nickname"
          name="nickname"
          label="昵称"
          placeholder="给自己取个昵称吧"
          :rules="[{ required: true, message: '请输入昵称' }]"
        />
        <van-field
          v-model="password"
          name="password"
          label="密码"
          placeholder="请设置密码（至少6位）"
          type="password"
          :rules="[{ required: true, message: '请设置密码' }, { min: 6, message: '密码至少6位' }]"
        />
        <van-field
          v-model="confirmPwd"
          name="confirmPwd"
          label="确认密码"
          placeholder="请再次输入密码"
          type="password"
          :rules="[{ required: true, message: '请确认密码' }, { validator: checkPwd, message: '两次密码不一致' }]"
        />
      </van-cell-group>

      <div class="register-btn-wrap">
        <van-button type="warning" block round native-type="submit" :loading="loading">
          注册
        </van-button>
      </div>

      <div class="register-links">
        <span @click="$router.push('/login')">已有账号？去登录</span>
      </div>
    </van-form>
  </div>
</template>

<script>
export default {
  name: "RegisterPage",
};
</script>
<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { showToast } from "vant";
import { useHomeStore } from "@/stores/home";

const store = useHomeStore();
const router = useRouter();
const phone = ref("");
const nickname = ref("");
const password = ref("");
const confirmPwd = ref("");
const loading = ref(false);

function checkPwd(val) {
  return val === password.value;
}

function handleRegister() {
  loading.value = true;
  setTimeout(() => {
    store.register(phone.value, password.value, nickname.value);
    loading.value = false;
    showToast("注册成功");
    router.replace("/mine");
  }, 800);
}
</script>

<style lang="scss" scoped>
.register-page {
  min-height: 100vh;
  background: #fff;
}

.register-form {
  padding: 0.64rem 0.32rem 0;
}

.register-btn-wrap {
  padding: 0.64rem 0.32rem 0.32rem;
}

.register-links {
  text-align: center;
  font-size: 0.3rem;
  color: #ffc200;
}
</style>
