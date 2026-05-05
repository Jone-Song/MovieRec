<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { mockMovieAPI, type MockMovie } from '@/mock/mock_data'
import MainLayout from '@/components/MainLayout.vue'

const router = useRouter()

/** 电影分类区块 */
interface MovieSection {
  id: string
  title: { main: string; sub: string }
  movies: MockMovie[]
}

const sections = ref<MovieSection[]>([])
const loading = ref(true)

/**
 * 加载首页电影区块数据
 */
async function loadSections() {
  loading.value = true
  try {
    const data = await mockMovieAPI.getMovieSections()
    sections.value = data
  } catch (error) {
    console.error('加载电影数据失败:', error)
  } finally {
    loading.value = false
  }
}

/**
 * 格式化评分显示
 * 五分制，去掉末尾无意义的 .0
 */
function formatRating(rating: number): string {
  return Number.isInteger(rating) ? String(rating) : rating.toFixed(1)
}

/**
 * 点击电影卡片，跳转到详情页
 */
function handleMovieClick(movie: MockMovie) {
  router.push(`/movies/${movie.movie_id}`)
}

/**
 * 点击 SEE MORE，跳转到对应探索页
 */
function handleSeeMore(sectionId: string) {
  const routeMap: Record<string, string> = {
    recommended: '/explore/for-you',
    goat: '/explore/goat',
    new: '/explore/new'
  }
  const path = routeMap[sectionId]
  if (path) {
    router.push(path)
  } else {
    console.log(`查看更多 [${sectionId}] 电影...`)
  }
}

const windowWidth = ref(window.innerWidth)

function onWindowResize() {
  windowWidth.value = window.innerWidth
}

/**
 * 根据当前屏幕宽度计算每行应展示的电影数量
 * 大屏 5 张 → 中大屏 4 张 → 平板 3 张 → 手机 2 张
 */
function getMoviesPerRow(): number {
  const w = windowWidth.value
  if (w <= 768) return 2
  if (w <= 992) return 3
  if (w <= 1200) return 4
  return 5
}

onMounted(() => {
  loadSections()
  window.addEventListener('resize', onWindowResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', onWindowResize)
})
</script>

<template>
  <MainLayout>
    <!-- 加载状态 -->
    <div v-if="loading" class="loading-state">
      <span class="loading-text">Loading movies...</span>
    </div>

    <!-- 电影推荐区块列表 -->
    <template v-else>
      <section
        v-for="section in sections"
        :key="section.id"
        class="movie-section"
      >
        <!-- 左侧标题 -->
        <div class="section-title">
          <div class="title-line top-line"></div>
          <h2 class="title-text">
            <span class="title-main">{{ section.title.main }}</span>
            <span class="title-sub">{{ section.title.sub }}</span>
          </h2>
          <div class="title-line bottom-line"></div>
        </div>

        <!-- 右侧电影行：根据屏幕宽度自适应数量 + SEE MORE -->
        <div class="movie-row" :class="`grid-cols-${getMoviesPerRow() + 1}`">
          <!-- 电影卡片：动态截取前 N 张 -->
          <div
            v-for="movie in section.movies.slice(0, getMoviesPerRow())"
            :key="movie.movie_id"
            class="movie-card"
            @click="handleMovieClick(movie)"
          >
            <!-- 评分标签：右上角 -->
            <div class="rating-badge">
              {{ formatRating(movie.bayes_avg_rating) }}
            </div>
            <!-- 海报图片 -->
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

          <!-- SEE MORE 卡片 -->
          <div
            class="movie-card see-more-card"
            @click="handleSeeMore(section.id)"
          >
            <div class="see-more-content">
              <span class="see-more-text">SEE<br/>MORE</span>
              <div class="see-more-arrow">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </template>
  </MainLayout>
</template>

<style scoped>
/* ==================== 加载状态 ==================== */
.loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
}

.loading-text {
  color: rgba(232, 224, 213, 0.5);
  font-size: 16px;
  letter-spacing: 2px;
}

/* ==================== 电影推荐区块 ==================== */
.movie-section {
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 32px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}

.movie-section:last-child {
  border-bottom: none;
}

/* ==================== 左侧标题 ==================== */
.section-title {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;
  width: 140px;
}

.title-line {
  width: 100%;
  height: 2px;
  background: rgba(232, 224, 213, 0.2);
}

.title-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  margin: 0;
  text-align: center;
}

.title-main {
  font-size: 18px;
  font-weight: 300;
  color: rgba(232, 224, 213, 0.7);
  letter-spacing: 2px;
  line-height: 1.2;
}

.title-sub {
  font-size: 22px;
  font-weight: 600;
  color: rgba(232, 224, 213, 0.85);
  letter-spacing: 3px;
  line-height: 1.2;
}

/* ==================== 右侧电影行 ==================== */
.movie-row {
  flex: 1;
  display: grid;
  gap: 16px;
  min-width: 0;
}

/* Grid 列数：电影数量 + 1 个 SEE MORE */
.movie-row.grid-cols-6 { grid-template-columns: repeat(6, 1fr); }
.movie-row.grid-cols-5 { grid-template-columns: repeat(5, 1fr); }
.movie-row.grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
.movie-row.grid-cols-3 { grid-template-columns: repeat(3, 1fr); }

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
  font-size: 14px;
  font-weight: 700;
  padding: 5px 8px;
  min-width: 32px;
  text-align: center;
  border-bottom-left-radius: 4px;
  letter-spacing: 0.5px;
}

/* 海报区域 */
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
  padding: 8px 6px;
  font-size: 11px;
  font-weight: 600;
  color: rgba(232, 224, 213, 0.85);
  text-align: center;
  letter-spacing: 0.5px;
  line-height: 1.3;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ==================== SEE MORE 卡片 ==================== */
.see-more-card {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100%;
}

.see-more-card:hover {
  background: rgba(255, 255, 255, 0.1);
}

.see-more-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.see-more-text {
  font-size: 22px;
  font-weight: 300;
  color: rgba(232, 224, 213, 0.7);
  text-align: center;
  letter-spacing: 2px;
  line-height: 1.3;
}

.see-more-arrow {
  width: 30px;
  height: 30px;
  color: rgba(232, 224, 213, 0.5);
}

.see-more-arrow svg {
  width: 100%;
  height: 100%;
}

/* ==================== 响应式适配 ==================== */
@media (max-width: 1200px) {
  .movie-section {
    gap: 24px;
  }

  .section-title {
    width: 120px;
  }

  .title-main {
    font-size: 16px;
  }

  .title-sub {
    font-size: 20px;
  }

}

@media (max-width: 992px) {
  .movie-section {
    flex-direction: column;
    align-items: stretch;
    gap: 20px;
  }

  .section-title {
    width: 100%;
    flex-direction: row;
    justify-content: center;
    gap: 20px;
  }

  .title-line {
    width: 60px;
    height: 2px;
  }

  .title-text {
    flex-direction: row;
    gap: 10px;
    align-items: baseline;
  }

  .movie-row {
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .rating-badge {
    font-size: 11px;
    padding: 3px 5px;
  }

  .movie-title {
    font-size: 10px;
    padding: 6px 4px;
    min-height: 34px;
  }

  .see-more-text {
    font-size: 16px;
  }
}
</style>
