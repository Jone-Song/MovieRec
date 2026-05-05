<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { getMoviesByCategory, type ExploreCategory } from '@/mock/explore_data'
import type { MockMovie } from '@/mock/mock_data'
import MainLayout from '@/components/MainLayout.vue'

const router = useRouter()

const props = defineProps<{
  pageTitle: string
  category: ExploreCategory
}>()

/** 已加载的电影列表 */
const movies = ref<MockMovie[]>([])
/** 是否正在加载中 */
const loading = ref(false)
/** 是否还有更多数据 */
const hasMore = ref(true)
/** 当前偏移量 */
const currentOffset = ref(0)

/** 每次加载的固定行数 */
const ROWS_PER_BATCH = 3

/**
 * 根据当前屏幕宽度计算每行展示的电影卡片数量
 * - 桌面端（>768px）：5 张
 * - 平板端（480px~768px）：3 张
 * - 手机端（≤480px）：2 张
 */
function getCardsPerRow(): number {
  const w = window.innerWidth
  if (w <= 480) return 2
  if (w <= 768) return 3
  return 5
}

/**
 * 计算单次加载的批次大小（行数 × 每行列数）
 */
function getBatchSize(): number {
  return getCardsPerRow() * ROWS_PER_BATCH
}

/**
 * 加载更多电影数据
 * 通过滚动触发，每次加载 3 行对应的数量
 */
async function loadMore() {
  if (loading.value || !hasMore.value) return

  loading.value = true
  try {
    const batchSize = getBatchSize()
    const data = await getMoviesByCategory(
      props.category,
      currentOffset.value,
      batchSize
    )

    if (data.length === 0) {
      hasMore.value = false
    } else {
      movies.value.push(...data)
      currentOffset.value += data.length
      // 返回数量不足一批，说明已到末尾
      if (data.length < batchSize) {
        hasMore.value = false
      }
    }
  } catch (e) {
    console.error('加载电影失败:', e)
  } finally {
    loading.value = false
  }
}

/**
 * 滚动事件处理
 * 监听 .film-strip 容器的滚动，接近底部时自动触发加载
 */
function onScroll() {
  const el = document.querySelector('.film-strip')
  if (!el) return
  const { scrollTop, scrollHeight, clientHeight } = el
  // 距离底部 150px 时触发预加载
  if (scrollHeight - scrollTop - clientHeight < 150) {
    loadMore()
  }
}

/**
 * 点击电影卡片，跳转到详情页
 */
function handleMovieClick(movie: MockMovie) {
  router.push(`/movies/${movie.movie_id}`)
}

/**
 * 格式化评分显示
 * 去掉末尾无意义的 .0
 */
function formatRating(rating: number): string {
  return Number.isInteger(rating) ? String(rating) : rating.toFixed(1)
}

onMounted(() => {
  // 初始化加载第一批数据
  loadMore()
  // 绑定滚动监听
  const el = document.querySelector('.film-strip')
  if (el) {
    el.addEventListener('scroll', onScroll)
  }
})

onUnmounted(() => {
  const el = document.querySelector('.film-strip')
  if (el) {
    el.removeEventListener('scroll', onScroll)
  }
})
</script>

<template>
  <MainLayout>
    <div class="explore-page">
      <!-- 页面大标题：左右细横线 + 居中粗体大字 -->
      <div class="page-title">
        <div class="title-line"></div>
        <h1 class="title-text">{{ pageTitle }}</h1>
        <div class="title-line"></div>
      </div>

      <!-- 电影网格列表 -->
      <div class="movie-grid">
        <div
          v-for="movie in movies"
          :key="movie.movie_id"
          class="movie-card"
          @click="handleMovieClick(movie)"
        >
          <!-- 右上角评分标签 -->
          <div class="rating-badge">
            {{ formatRating(movie.bayes_avg_rating) }}
          </div>
          <!-- 海报区域：2:3 比例 -->
          <div class="poster-wrapper">
            <img
              :src="movie.poster_url"
              :alt="movie.title"
              class="poster-img"
              loading="lazy"
            />
          </div>
          <!-- 电影标题 -->
          <div class="movie-title">{{ movie.title.toUpperCase() }}</div>
        </div>
      </div>

      <!-- 加载中状态 -->
      <div v-if="loading" class="loading-state">
        <span class="loading-text">Loading movies...</span>
      </div>

      <!-- 全部加载完毕提示 -->
      <div v-if="!hasMore && movies.length > 0" class="end-hint">
        — End of Reel —
      </div>
    </div>
  </MainLayout>
</template>

<style scoped>
/* ==================== 页面容器 ==================== */
.explore-page {
  padding-bottom: 40px;
}

/* ==================== 页面标题 ==================== */
.page-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 32px;
}

/* 左右装饰细横线 */
.title-line {
  flex: 1;
  max-width: 120px;
  height: 1px;
  background: rgba(232, 224, 213, 0.25);
}

/* 主标题文字 */
.title-text {
  font-size: 28px;
  font-weight: 700;
  color: rgba(232, 224, 213, 0.85);
  letter-spacing: 3px;
  text-transform: uppercase;
  margin: 0;
  font-family: 'Georgia', 'Times New Roman', 'Noto Serif SC', serif;
  white-space: nowrap;
}

/* ==================== 电影网格 ==================== */
.movie-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}

/* ==================== 电影卡片 ==================== */
.movie-card {
  position: relative;
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  border-radius: 4px;
  overflow: hidden;
  background: rgba(0, 0, 0, 0.3);
}

.movie-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
}

/* 评分标签：右上角 */
.rating-badge {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 2;
  background: #4a7c59;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  padding: 6px 9px;
  min-width: 36px;
  text-align: center;
  border-bottom-left-radius: 4px;
  letter-spacing: 0.5px;
}

/* 海报区域：2:3 比例 */
.poster-wrapper {
  width: 100%;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.05);
}

.poster-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
}

.movie-card:hover .poster-img {
  transform: scale(1.05);
}

/* 电影标题 */
.movie-title {
  padding: 12px 8px;
  font-size: 14px;
  font-weight: 600;
  color: rgba(232, 224, 213, 0.85);
  text-align: center;
  letter-spacing: 0.5px;
  line-height: 1.3;
  min-height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ==================== 加载状态 ==================== */
.loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 0;
}

.loading-text {
  color: rgba(232, 224, 213, 0.5);
  font-size: 16px;
  letter-spacing: 2px;
}

/* ==================== 结束提示 ==================== */
.end-hint {
  text-align: center;
  padding: 32px 0;
  color: rgba(232, 224, 213, 0.3);
  font-size: 14px;
  letter-spacing: 2px;
}

/* ==================== 响应式适配 ==================== */
@media (max-width: 768px) {
  .movie-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .title-text {
    font-size: 26px;
    letter-spacing: 2px;
  }

  .title-line {
    max-width: 60px;
  }

  .rating-badge {
    font-size: 13px;
    padding: 5px 7px;
  }

  .movie-title {
    font-size: 13px;
    padding: 10px 6px;
    min-height: 44px;
  }
}

@media (max-width: 480px) {
  .movie-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .title-text {
    font-size: 22px;
    letter-spacing: 2px;
  }

  .title-line {
    max-width: 40px;
  }

  .rating-badge {
    font-size: 12px;
    padding: 4px 6px;
  }

  .movie-title {
    font-size: 12px;
    padding: 8px 4px;
    min-height: 40px;
  }
}
</style>
