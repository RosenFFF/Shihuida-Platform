<template>
  <div class="not-found">
    <div class="not-found-icon">😕</div>
    <h2>页面不存在</h2>
    <p>你访问的页面走丢了～</p>
    <router-link to="/" class="back-home">返回首页</router-link>
  </div>
</template>

<script>
export default {
  name: "NotFound",
};
</script>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  color: #666;
  text-align: center;
}

.not-found-icon {
  font-size: 3rem;
  margin-bottom: 0.4rem;
}

.not-found h2 {
  font-size: 0.48rem;
  margin-bottom: 0.24rem;
  color: #333;
}

.not-found p {
  font-size: 0.36rem;
  margin-bottom: 0.64rem;
  color: #999;
}

.back-home {
  display: inline-block;
  padding: 0.24rem 0.64rem;
  background-color: #ffd161;
  color: #333;
  border-radius: 0.12rem;
  font-size: 0.4rem;
  text-decoration: none;
}
</style>
