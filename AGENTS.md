## 项目概述

基于个性化的电影推荐系统前端，基于 Vue3 框架，TypeScript，构建工具 Vite 8，组件库 Naive UI。

### 自动导入机制

本项目配置了两个自动导入插件（见 `vite.config.ts`），**不需要手动 import 以下内容**：
- Vue 组合式 API：`ref`, `reactive`, `watch`, `onMounted`, `computed` ...
- Naive UI 工具 API：`useMessage`, `useDialog`, `useNotification`, `useLoadingBar`
- Naive UI 组件：`NButton`, `NInput`, `NForm` ...（直接写 `<n-button>` 即可）
- 自定义组件：`AppNavbar`, `MainLayout` ...（直接写 `<MainLayout>` 即可）

> 自动导入的类型声明文件：
> - `auto-imports.d.ts` —— API 自动导入的类型声明（Vue + Naive UI 工具函数）
> - `components.d.ts` —— 组件自动导入的类型声明（Vue 自定义组件 + Naive UI 组件）
> 
> 这两个文件由插件**自动生成**，不要手动修改。如果类型缺失，重启 dev server 即可。

## 界面要求

- 每个页面的背景图都必须是 `public\bg.webp`
- 界面灵活，可以根据浏览器页面的比例，自动流畅变换布局，而不是比例一变就页面元素错乱

## 布局体系

| 布局组件 | 文件 | 用途 | 使用场景 |
|----------|------|------|----------|
| `MainLayout` | `src/components/MainLayout.vue` | 导航栏 + bg.webp 背景图 + 胶卷容器 | 所有内容页面（Home、GOAT、NEW、EXPLORE、MOOD 等） |
| `AuthLayout` | `src/views/auth/AuthLayout.vue` | 导航栏 + bg.webp 背景图 + 电影票卡片 | 登录页、注册页 |

**新增内容页面的标准做法**：
```vue
<script setup>
import MainLayout from '@/components/MainLayout.vue'
// 其他 import...
</script>

<template>
  <MainLayout>
    <!-- 页面具体内容 -->
  </MainLayout>
</template>
```

## 数据

- 当你需要查看数据库中的表的格式的时候，就去 `script\full_schema_ddl.sql` 里看
- `src\mock\mock_data.ts` 存储模拟后端数据，写电影相关数据的时候去 `script\movies.csv` 里面拿

## 导航栏跳转规则

- **Logo（胶卷 SVG + MovieRec）**：点击后已登录用户跳 `/home`，未登录用户跳 `/login`
- **所有导航菜单项（FOR YOU / GOAT / NEW / EXPLORE / MOOD）**：目前均处于开发中状态，点击只输出 console.log，**不要实现实际跳转**

## never do

- 一个问题想太长时间，多次想一个问题想不明白就不要想了，立即中断。

## must do

- 每次你生成代码的时候都要保证注释清晰、丰富但不杂乱
- 每次生成新的页面之前去 `API.md` 看一下前端路由表，不要把逻辑搞乱了
- 每次生成完新的页面之后修改一下 `API.md` 的前端路由表，使其符合项目当前情况
- 必须生成完整可运行的代码，最终可运行即可，你不需要截图多次修改，我需要修改会告诉你
