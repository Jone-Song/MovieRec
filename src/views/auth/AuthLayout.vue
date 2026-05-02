<script setup lang="ts">
import { useRouter } from 'vue-router'
import { type GlobalThemeOverrides } from 'naive-ui'

const router = useRouter()

function goHome() {
  router.push('/')
}

/**
 * 针对深色电影票背景的 Naive UI 主题覆盖
 * 仅影响当前 auth 页面内的组件样式
 * 特别注意覆盖了 error / focus-error 等状态，防止输入框变白
 */
const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#a0783a',
    primaryColorHover: '#b88942',
    primaryColorPressed: '#8a672e',
    primaryColorSuppl: '#c9a96e'
  },
  Input: {
    // 正常状态
    color: 'rgba(255, 255, 255, 0.06)',
    colorFocus: 'rgba(255, 255, 255, 0.1)',
    colorDisabled: 'rgba(255, 255, 255, 0.03)',
    // 错误状态：背景必须保持深色，否则会跳出白色
    colorError: 'rgba(255, 255, 255, 0.06)',
    colorFocusError: 'rgba(255, 255, 255, 0.08)',
    textColor: '#e8e0d5',
    textColorDisabled: 'rgba(232, 224, 213, 0.3)',
    placeholderColor: 'rgba(232, 224, 213, 0.35)',
    placeholderColorDisabled: 'rgba(232, 224, 213, 0.2)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderHover: '1px solid rgba(255, 255, 255, 0.15)',
    borderFocus: '1px solid rgba(201, 169, 110, 0.45)',
    borderError: '1px solid rgba(208, 48, 80, 0.5)',
    borderFocusError: '1px solid rgba(208, 48, 80, 0.7)',
    boxShadowFocus: '0 0 0 2px rgba(201, 169, 110, 0.15)',
    boxShadowFocusError: '0 0 0 2px rgba(208, 48, 80, 0.15)',
    heightLarge: '44px',
    caretColor: '#c9a96e'
  },
  Button: {
    color: 'rgba(160, 120, 58, 0.15)',
    colorHover: 'rgba(160, 120, 58, 0.3)',
    colorPressed: 'rgba(160, 120, 58, 0.1)',
    colorFocus: 'rgba(160, 120, 58, 0.2)',
    textColor: '#c9a96e',
    textColorHover: '#ddb97e',
    textColorPressed: '#a0783a',
    textColorFocus: '#c9a96e',
    border: '1px solid rgba(160, 120, 58, 0.5)',
    borderHover: '1px solid rgba(160, 120, 58, 0.7)',
    borderPressed: '1px solid rgba(160, 120, 58, 0.4)',
    borderFocus: '1px solid rgba(160, 120, 58, 0.6)',
    heightLarge: '46px'
  },
  Form: {
    feedbackHeightSmall: '16px',
    feedbackHeightMedium: '18px',
    feedbackHeightLarge: '20px',
    feedbackFontSize: '12px'
  }
}
</script>

<template>
  <n-config-provider :theme-overrides="themeOverrides">
    <div class="auth-page">
      <!-- 独立导航栏：自带背景色，与下方背景图分开 -->
      <nav class="auth-nav">
        <div class="nav-brand" @click="goHome">
          <!-- 胶卷形状 SVG Logo -->
          <svg
            class="nav-logo-svg"
            viewBox="0 0 48 32"
            xmlns="http://www.w3.org/2000/svg"
          >
            <!-- 胶片主体 -->
            <rect x="0" y="4" width="48" height="24" rx="2" fill="currentColor" />
            <!-- 上排齿孔 -->
            <rect x="3" y="1" width="3" height="3" rx="0.5" fill="currentColor" />
            <rect x="11" y="1" width="3" height="3" rx="0.5" fill="currentColor" />
            <rect x="19" y="1" width="3" height="3" rx="0.5" fill="currentColor" />
            <rect x="27" y="1" width="3" height="3" rx="0.5" fill="currentColor" />
            <rect x="35" y="1" width="3" height="3" rx="0.5" fill="currentColor" />
            <rect x="43" y="1" width="3" height="3" rx="0.5" fill="currentColor" />
            <!-- 下排齿孔 -->
            <rect x="3" y="28" width="3" height="3" rx="0.5" fill="currentColor" />
            <rect x="11" y="28" width="3" height="3" rx="0.5" fill="currentColor" />
            <rect x="19" y="28" width="3" height="3" rx="0.5" fill="currentColor" />
            <rect x="27" y="28" width="3" height="3" rx="0.5" fill="currentColor" />
            <rect x="35" y="28" width="3" height="3" rx="0.5" fill="currentColor" />
            <rect x="43" y="28" width="3" height="3" rx="0.5" fill="currentColor" />
            <!-- 中间画面框（深色镂空） -->
            <rect x="4" y="7" width="40" height="18" rx="1" fill="#1e0808" />
            <!-- 播放三角 -->
            <polygon points="20,11 20,21 30,16" fill="currentColor" />
          </svg>
          <span class="nav-title">MovieRec</span>
        </div>
      </nav>

      <!-- 背景内容区：独立占满剩余空间 -->
      <div class="auth-content">
        <!-- 电影票形状卡片 -->
        <div class="ticket-wrapper">
          <!-- 左侧锯齿边缘：径向渐变制造连续的半圆缺口 -->
          <div class="ticket-notch ticket-notch-left"></div>

          <div class="ticket-body">
            <!-- 左侧：表单插槽 -->
            <div class="ticket-section ticket-form-section">
              <slot name="form" />
            </div>

            <!-- 中间虚线分隔 -->
            <div class="ticket-perforation"></div>

            <!-- 右侧：操作插槽 -->
            <div class="ticket-section ticket-action-section">
              <slot name="action" />
            </div>
          </div>

          <!-- 右侧锯齿边缘 -->
          <div class="ticket-notch ticket-notch-right"></div>
        </div>
      </div>
    </div>
  </n-config-provider>
</template>

<style scoped>
/* ==================== 页面整体布局 ==================== */
.auth-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* ==================== 独立导航栏 ==================== */
.auth-nav {
  background: rgba(30, 8, 8, 0.98);
  padding: 14px 40px;
  border-bottom: 1px solid rgba(201, 169, 110, 0.15);
  flex-shrink: 0;
  position: relative;
  z-index: 10;
}

.nav-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: opacity 0.2s;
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

/* ==================== 背景内容区 ==================== */
.auth-content {
  flex: 1;
  background: url('/bg.webp') no-repeat center center;
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

/* ==================== 电影票样式 ==================== */

/* 电影票外层容器 */
.ticket-wrapper {
  display: flex;
  align-items: stretch;
  width: 860px;
  max-width: 92vw;
  filter: drop-shadow(0 12px 40px rgba(0, 0, 0, 0.8));
}

/* 左右锯齿边缘：使用径向渐变绘制连续的半圆缺口
 * 每个背景单元格 20x20px，圆心在边缘中点，透明半径 10px
 * 相邻圆正好相切，形成连续的锯齿效果 */
.ticket-notch {
  width: 20px;
  background-repeat: repeat-y;
  background-size: 20px 20px;
}

.ticket-notch-left {
  background-image: radial-gradient(
    circle at 0 50%,
    transparent 10px,
    rgba(50, 15, 15, 0.96) 10px
  );
}

.ticket-notch-right {
  background-image: radial-gradient(
    circle at 100% 50%,
    transparent 10px,
    rgba(50, 15, 15, 0.96) 10px
  );
}

/* 票身主体 */
.ticket-body {
  flex: 1;
  background: rgba(50, 15, 15, 0.96);
  display: flex;
  min-height: 420px;
  border-radius: 2px;
}

/* 左侧表单区域 */
.ticket-form-section {
  flex: 1.4;
  padding: 36px 44px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* 中间虚线分隔 */
.ticket-perforation {
  width: 0;
  border-left: 2px dashed rgba(255, 255, 255, 0.12);
  margin: 32px 0;
}

/* 右侧操作区域 */
.ticket-action-section {
  flex: 0.8;
  padding: 36px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
}
</style>
