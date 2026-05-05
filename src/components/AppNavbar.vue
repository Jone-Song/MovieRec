<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

/** 当前登录用户的用户名 */
const username = computed(() => authStore.user?.username ?? '')

/** 导航菜单项配置 */
const navItems = [
  { label: 'FOR YOU', path: '/explore/for-you', ready: true },
  { label: 'GOAT', path: '/explore/goat', ready: true },
  { label: 'NEW', path: '/explore/new', ready: true },
  { label: 'EXPLORE', path: '/explore', ready: true },
  { label: 'MOOD', path: '/mood', ready: false }
]

/**
 * 点击 Logo 返回首页（已登录）或登录页（未登录）
 */
function goHome() {
  if (authStore.isLoggedIn) {
    router.push('/home')
  } else {
    router.push('/login')
  }
}

/**
 * 点击导航项
 * 已实现的页面直接跳转，开发中的页面仅做控制台提示
 */
function navigate(path: string, ready: boolean) {
  if (ready) {
    router.push(path)
  } else {
    console.log(`导航至 ${path}，功能开发中...`)
  }
}

/**
 * 点击搜索图标
 */
function handleSearch() {
  console.log('搜索功能开发中...')
}
</script>

<template>
  <nav class="app-navbar">
    <div class="navbar-inner">
      <!-- 左侧：Logo + 品牌名 -->
      <div class="nav-brand" @click="goHome">
        <!-- 简洁胶卷形状 SVG Logo -->
        <svg class="nav-logo-svg" viewBox="0 0 48 32" xmlns="http://www.w3.org/2000/svg">
          <!-- 左侧齿孔条 -->
          <rect x="4" y="0" width="6" height="32" rx="1" fill="currentColor" />
          <!-- 左齿孔（镂空） -->
          <rect x="6" y="4" width="2" height="3" rx="0.3" fill="#1e0808" />
          <rect x="6" y="11" width="2" height="3" rx="0.3" fill="#1e0808" />
          <rect x="6" y="18" width="2" height="3" rx="0.3" fill="#1e0808" />
          <rect x="6" y="25" width="2" height="3" rx="0.3" fill="#1e0808" />

          <!-- 右侧齿孔条 -->
          <rect x="38" y="0" width="6" height="32" rx="1" fill="currentColor" />
          <!-- 右齿孔（镂空） -->
          <rect x="40" y="4" width="2" height="3" rx="0.3" fill="#1e0808" />
          <rect x="40" y="11" width="2" height="3" rx="0.3" fill="#1e0808" />
          <rect x="40" y="18" width="2" height="3" rx="0.3" fill="#1e0808" />
          <rect x="40" y="25" width="2" height="3" rx="0.3" fill="#1e0808" />

          <!-- 中间画面框 -->
          <rect x="10" y="8" width="28" height="16" rx="1" fill="currentColor" />
        </svg>
        <span class="nav-title">MovieRec</span>
      </div>

      <!-- 中间：导航菜单 -->
      <div class="nav-menu">
        <span
          v-for="item in navItems"
          :key="item.label"
          class="nav-item"
          :class="{ 'nav-item-ready': item.ready }"
          @click="navigate(item.path, item.ready)"
        >
          {{ item.label }}
        </span>
      </div>

      <!-- 右侧：搜索 + 个人资料 -->
      <div class="nav-actions">
        <!-- 搜索图标 -->
        <div class="action-icon search-icon" @click="handleSearch">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>

        <!-- 个人资料：点击进入 Profile 页面 -->
        <div class="user-profile" @click="router.push('/profile')">
          <div class="avatar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <span v-if="username" class="username">{{ username }}</span>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* ==================== 导航栏整体 ==================== */
.app-navbar {
  background: rgba(30, 8, 8, 0.98);
  border-bottom: 1px solid rgba(201, 169, 110, 0.15);
  flex-shrink: 0;
  position: relative;
  z-index: 10;
}

.navbar-inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: 14px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

/* ==================== 左侧品牌区 ==================== */
.nav-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: opacity 0.2s;
  flex-shrink: 0;
}

.nav-brand:hover {
  opacity: 0.8;
}

.nav-logo-svg {
  width: 38px;
  height: 26px;
  color: #c9a96e;
  flex-shrink: 0;
}

.nav-title {
  font-size: 22px;
  font-weight: bold;
  color: #c9a96e;
  letter-spacing: 1px;
  line-height: 1;
}

/* ==================== 中间导航菜单 ==================== */
.nav-menu {
  display: flex;
  align-items: center;
  gap: 32px;
  flex: 1;
  justify-content: center;
}

.nav-item {
  color: rgba(232, 224, 213, 0.8);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 1px;
  cursor: pointer;
  transition: color 0.2s;
  white-space: nowrap;
  user-select: none;
}

.nav-item:hover {
  color: #c9a96e;
}

/* ==================== 右侧操作区 ==================== */
.nav-actions {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-shrink: 0;
}

.action-icon {
  width: 22px;
  height: 22px;
  color: rgba(232, 224, 213, 0.75);
  cursor: pointer;
  transition: color 0.2s;
}

.action-icon:hover {
  color: #c9a96e;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(201, 169, 110, 0.2);
  border: 1px solid rgba(201, 169, 110, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #c9a96e;
  transition: background 0.2s;
}

.avatar svg {
  width: 18px;
  height: 18px;
}

.user-profile:hover .avatar {
  background: rgba(201, 169, 110, 0.35);
}

.username {
  color: rgba(232, 224, 213, 0.9);
  font-size: 13px;
  font-weight: 500;
  max-width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ==================== 响应式适配 ==================== */
@media (max-width: 900px) {
  .navbar-inner {
    padding: 14px 20px;
    gap: 16px;
  }

  .nav-menu {
    gap: 20px;
  }

  .nav-item {
    font-size: 13px;
  }
}

@media (max-width: 700px) {
  .nav-menu {
    display: none;
  }
}
</style>
