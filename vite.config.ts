import { fileURLToPath, URL } from 'node:url' // 为了正确处理不同操作系统的绝对路径
import { defineConfig } from 'vite' // Vite 提供的配置定义函数，带类型提示
// 以下都是 Vite 的插件
import vue from '@vitejs/plugin-vue' // 让 Vite 能编译 .vue 单文件组件
import vueDevTools from 'vite-plugin-vue-devtools' // 集成 Vue DevTools 浏览器调试工具
/*
新增
*/
import AutoImport from 'unplugin-auto-import/vite' // 自动 API 导入插件，自动导入常用 API，不用每个文件都 import { ref } from 'vue'
import Components from 'unplugin-vue-components/vite' // 自动组件注册插件，自动按需注册组件，不用每个文件都 import MyComponent from './components/MyComponent.vue'
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers' // 组件解析器，NaiveUiResolver 告诉插件"遇到 Naive UI 的组件名，自动从 naive-ui 包导入"

// https://vite.dev/config/
export default defineConfig({
  // plugins 插件配置
  plugins: [
    // 编译 .vue 文件
    vue(),
    // 启用 Vue DevTools 调试
    vueDevTools(),
    /*
    新增
    */
    // 自动导入插件
    AutoImport({
      imports: [
        'vue',  // 自动导入 vue 的所有组合式 API（ref, reactive, watch, onMounted...）
        {
          'naive-ui': [  // 自动导入 Naive UI 的这几个组合式 API
            'useDialog',      // 对话框
            'useMessage',     // 消息提示
            'useNotification', // 通知
            'useLoadingBar'   // 顶部加载条
          ]
        }
      ]
    }),
    // 自动组件注册插件
    Components({
      resolvers: [NaiveUiResolver()]  // 自动按需引入 Naive UI 组件
    })
    /*
    新增结束
    */
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
