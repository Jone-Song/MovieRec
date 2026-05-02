<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

function logout() {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="home-page">
    <h1>🎬 欢迎来到影荐 MovieRec</h1>
    <p>首页内容开发中...</p>
    <n-button type="primary" @click="logout">退出登录</n-button>
  </div>
</template>

<style scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  background: url('/bg.webp') no-repeat center center;
  background-size: cover;
  color: #fff;
}

h1 {
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
}
</style>
