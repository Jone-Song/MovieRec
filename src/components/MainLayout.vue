<script setup lang="ts">
import AppNavbar from '@/components/AppNavbar.vue'
</script>

<template>
  <div class="main-layout">
    <!-- 固定背景层 -->
    <div class="fixed-bg"></div>

    <!-- 顶部共享导航栏 -->
    <AppNavbar />

    <!-- 胶卷容器 -->
    <main class="film-strip">
      <div class="film-content">
        <!-- 左侧胶卷边缘 -->
        <div class="film-edge film-edge-left"></div>

        <!-- 中间内容区：padding 移到这里 -->
        <div class="film-inner">
          <slot />
        </div>

        <!-- 右侧胶卷边缘 -->
        <div class="film-edge film-edge-right"></div>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* ==================== 页面整体布局 ==================== */
.main-layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

.fixed-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  background: url('/bg.webp') no-repeat center center;
  background-size: cover;
  pointer-events: none;
}

/* ==================== 胶卷容器 ==================== */
.film-strip {
  flex: 1;
  position: relative;
  z-index: 1;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
  background: transparent;
  width: 100%;
}

.film-strip::-webkit-scrollbar {
  display: none;
}

/* ==================== 胶卷内容区（高度由内容撑开） ==================== */
.film-content {
  position: relative;   /* 关键：成为边缘的定位上下文 */
  min-height: 100%;     /* 内容少时也能撑满视口 */
  /* 上下 padding 保留，左右 padding 交给 film-inner */
  padding-top: 40px;
  padding-bottom: 40px;
  /* 深色背景移到此处，保证视觉上胶卷居中且两侧露出背景图 */
  background: rgba(21, 21, 21, 0.92);
  width: 70%;
  margin: 0 auto;
  min-width: 320px;
}

/* 内容内边距：避免文字被边缘遮挡 */
.film-inner {
  padding-left: 52px;
  padding-right: 52px;
}

/* ==================== 胶卷边缘（现在随 film-content 高度增长） ==================== */
.film-edge {
  position: absolute;
  top: 0;
  bottom: 0;            /* 现在这等于 film-content 的内容总高度 */
  width: 22px;
  background: #0f0f0f;
  z-index: 2;
  pointer-events: none;
}

/* 齿孔效果 */
.film-edge::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 8px;
  height: 100%;         /* 100% = film-edge 的高度 = 内容总高度 */
  background: repeating-linear-gradient(
    to bottom,
    transparent 0px,
    transparent 7px,
    rgba(255, 255, 255, 0.06) 7px,
    rgba(255, 255, 255, 0.06) 12px,
    transparent 12px,
    transparent 19px
  );
}

.film-edge-left {
  left: 0;
}

.film-edge-right {
  right: 0;
}

/* ==================== 响应式适配 ==================== */
@media (max-width: 1200px) {
  .film-content {
    width: 80%;
  }

  .film-inner {
    padding-left: 40px;
    padding-right: 40px;
  }
}

@media (max-width: 768px) {
  .film-content {
    width: 92%;
  }

  .film-inner {
    padding-left: 32px;
    padding-right: 32px;
  }
}
</style>
