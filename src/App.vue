<script setup lang="ts">
import { darkTheme } from 'naive-ui'

/**
 * 当前使用的主题配置
 * 可切换为 darkTheme 启用暗色模式
 */
const theme = null // 使用默认亮色主题，设置为 darkTheme 可启用暗色模式
</script>

<template>
  <n-config-provider :theme="theme">
    <n-message-provider>
      <n-global-style />
      
      <div class="demo-container">
        <h1>🎬 Movie Recommender</h1>
        <p>Naive UI 已成功集成到项目中！</p>
        
        <n-space>
          <n-button type="primary">主要按钮</n-button>
          <n-button>默认按钮</n-button>
          <n-button type="info">信息按钮</n-button>
          <n-button type="success">成功按钮</n-button>
          <n-button type="warning">警告按钮</n-button>
        </n-space>
        
        <n-space style="margin-top: 16px;">
          <n-tag type="success">动作</n-tag>
          <n-tag type="warning">科幻</n-tag>
          <n-tag type="error">惊悚</n-tag>
          <n-tag type="info">喜剧</n-tag>
        </n-space>
      </div>
    </n-message-provider>
  </n-config-provider>
</template>

<style scoped>
.demo-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
  text-align: center;
}

h1 {
  margin-bottom: 8px;
}

p {
  color: #666;
  margin-bottom: 24px;
}
</style>
