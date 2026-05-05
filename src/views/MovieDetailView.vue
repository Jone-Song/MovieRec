<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MainLayout from '@/components/MainLayout.vue'
import StarRating from '@/components/StarRating.vue'
import { mockMovieAPI } from '@/mock/mock_data'
import { EXPLORE_MOVIES } from '@/mock/explore_data'
import type { MockMovie } from '@/mock/mock_data'

const route = useRoute()
const router = useRouter()

/** 当前电影 ID */
const movieId = computed(() => Number(route.params.movie_id))

/** 电影详情数据 */
const movie = ref<MockMovie | null>(null)
/** 加载状态 */
const loading = ref(true)
/** 页面是否已挂载（控制入场动画） */
const pageReady = ref(false)

/** 用户评分，默认 4.5 */
const userRating = ref(4.5)

/**
 * 从完整电影池中查找指定 ID 的电影
 * 包括 mock_data.ts 中的 MOCK_MOVIES 和 explore_data.ts 中的复制数据
 */
function findMovieById(id: number): MockMovie | null {
  // 先尝试从 mockMovieAPI 获取（原始 15 条）
  // 由于 API 是异步的，这里直接搜索内存数据
  // 搜索 explore 数据池（包含 5 份复制的 300 部电影）
  const pool: MockMovie[] = []
  for (let i = 0; i < 5; i++) {
    EXPLORE_MOVIES.forEach((m) => {
      pool.push({ ...m, movie_id: m.movie_id + i * 1000 })
    })
  }
  return pool.find((m) => m.movie_id === id) ?? null
}

/**
 * 加载电影详情
 */
async function loadMovie() {
  loading.value = true
  pageReady.value = false
  try {
    // 先尝试 mockMovieAPI（原始数据）
    let data = await mockMovieAPI.getMovieById(movieId.value)
    // 如果找不到，从 explore 池中搜索
    if (!data) {
      data = findMovieById(movieId.value)
    }
    movie.value = data
    // 重置用户评分默认值
    userRating.value = 4.5
  } catch (e) {
    console.error('加载电影详情失败:', e)
  } finally {
    loading.value = false
    // 延迟触发入场动画，确保 DOM 已渲染
    requestAnimationFrame(() => {
      setTimeout(() => {
        pageReady.value = true
      }, 50)
    })
  }
}

/**
 * 格式化评分显示
 */
function formatRating(rating: number): string {
  return Number.isInteger(rating) ? String(rating) : rating.toFixed(1)
}

/**
 * 处理用户评分点击
 */
function handleUserRating(score: number) {
  userRating.value = score
  console.log(`用户给电影《${movie.value?.title}》打分: ${score}`)
}

/**
 * 将 genres 字符串拆分为数组
 */
const genreList = computed(() => {
  if (!movie.value) return []
  return movie.value.genres.split('|').map((g) => g.trim())
})

watch(movieId, loadMovie)
onMounted(loadMovie)
</script>

<template>
  <MainLayout>
    <div class="movie-detail-page">
      <!-- 加载状态 -->
      <div v-if="loading" class="loading-state">
        <span class="loading-text">Loading movie...</span>
      </div>

      <!-- 电影详情内容 -->
      <template v-else-if="movie">
        <!-- ==================== 顶部大海报 ==================== -->
        <div class="backdrop-section" :class="{ ready: pageReady }">
          <div
            class="backdrop-img"
            :style="{ backgroundImage: `url(${movie.backdrop_url})` }"
          ></div>
        </div>

        <!-- ==================== 电影信息行（三列） ==================== -->
        <div class="info-section" :class="{ ready: pageReady }">
          <!-- 渐变遮罩：只覆盖 info-section 高度，让海报自然过渡到胶卷背景 -->
          <div class="info-section-fade"></div>
          <!-- 左列：小海报 -->
          <div class="info-poster">
            <img
              :src="movie.poster_url"
              :alt="movie.title"
              class="poster-img"
            />
          </div>

          <!-- 中列：标题与详细信息 -->
          <div class="info-meta">
            <h1 class="movie-title">{{ movie.title.toUpperCase() }}</h1>
            <div class="meta-row">
              <div class="meta-year">
                <svg class="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>{{ movie.year }}</span>
              </div>
              <div class="meta-genres">
                <span
                  v-for="(g, idx) in genreList"
                  :key="g"
                  class="genre-pill"
                >
                  {{ g }}
                  <span v-if="idx < genreList.length - 1" class="genre-sep">·</span>
                </span>
              </div>
            </div>
          </div>

          <!-- 右列：双评分组件 -->
          <div class="info-ratings">
            <!-- Average Rating -->
            <div class="rating-block">
              <div class="rating-label">AVERAGE RATING</div>
              <div class="rating-score">{{ formatRating(movie.bayes_avg_rating) }}</div>
              <StarRating :score="movie.bayes_avg_rating" readonly />
            </div>

            <!-- Your Rating -->
            <div class="rating-block">
              <div class="rating-label">YOUR RATING</div>
              <div class="rating-score user">{{ formatRating(userRating) }}</div>
              <StarRating
                :score="userRating"
                @update:score="handleUserRating"
              />
            </div>
          </div>
        </div>
      </template>

      <!-- 电影不存在 -->
      <div v-else class="not-found">
        <p>Movie not found.</p>
        <button class="btn-back" @click="router.push('/home')">Back to Home</button>
      </div>
    </div>
  </MainLayout>
</template>

<style scoped>
/* ==================== 页面容器 ==================== */
.movie-detail-page {
  position: relative;
  padding-bottom: 60px;
}

/* ==================== 顶部大海报 ==================== */
.backdrop-section {
  position: relative;
  width: 100%;
  height: 45vh;
  min-height: 280px;
  max-height: 480px;
  overflow: hidden;
}

.backdrop-img {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center center;
  opacity: 0;
  transform: scale(1.05);
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.backdrop-section.ready .backdrop-img {
  opacity: 1;
  transform: scale(1);
}

/* 渐变遮罩：只覆盖 .backdrop-section 与 .info-section 相交的 80px 区域 */
.info-section-fade {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 80px;                     /* 恰好覆盖 margin-top: -80px 的重叠区域 */
  background: linear-gradient(
    to bottom,
    rgba(21, 21, 21, 0) 0%,         /* 上部（海报区域）：透明 */
    rgba(21, 21, 21, 0.6) 55%,      /* 中段快速变暗 */
    rgba(21, 21, 21, 0.92) 100%     /* 下部（backdrop-section 下沿）：胶卷色 */
  );
  pointer-events: none;
  z-index: 0;
}

/* ==================== 电影信息行（三列） ==================== */
.info-section {
  display: grid;
  grid-template-columns: 160px 1fr 220px;
  gap: 32px;
  align-items: start;
  padding: 0 20px;
  margin-top: -80px;
  position: relative;
  z-index: 2;
}

/* info-section 内部所有直接子元素都在遮罩上方 */
.info-section > *:not(.info-section-fade) {
  position: relative;
  z-index: 1;
}

/* ==================== 左列：小海报 ==================== */
.info-poster {
  transform: translateY(-60px);
  opacity: 0;
  transition: transform 0.6s ease 0.3s, opacity 0.6s ease 0.3s;
}

.info-section.ready .info-poster {
  transform: translateY(0);
  opacity: 1;
}

.poster-img {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: 6px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

/* ==================== 中列：标题与详细信息 ==================== */
.info-meta {
  padding-top: 20px;
}

.movie-title {
  font-size: 46px;
  font-weight: 700;
  color: rgba(232, 224, 213, 0.9);
  letter-spacing: 2px;
  margin: 0 0 16px;
  line-height: 1.1;
  text-transform: uppercase;
  font-family: 'Georgia', 'Times New Roman', 'Noto Serif SC', serif;
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.meta-year {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(232, 224, 213, 0.85);
  font-size: 15px;
  font-weight: 500;
}

.meta-icon {
  width: 16px;
  height: 16px;
  color: rgba(232, 224, 213, 0.7);
}

.meta-genres {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

.genre-pill {
  color: rgba(232, 224, 213, 0.7);
  font-size: 14px;
}

.genre-sep {
  margin: 0 6px;
  color: rgba(232, 224, 213, 0.4);
}

/* ==================== 右列：双评分组件 ==================== */
.info-ratings {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 24px;
}

.rating-block {
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 16px 20px;
}

.rating-label {
  font-size: 11px;
  font-weight: 700;
  color: rgba(232, 224, 213, 0.5);
  letter-spacing: 1.5px;
  margin-bottom: 8px;
}

.rating-score {
  font-size: 28px;
  font-weight: 700;
  color: #f5c518;
  margin-bottom: 6px;
  line-height: 1;
}

.rating-score.user {
  color: #c9a96e;
}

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

/* ==================== 电影不存在 ==================== */
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-height: 400px;
  color: rgba(232, 224, 213, 0.5);
  font-size: 18px;
}

.btn-back {
  background: #c9a96e;
  color: #fff;
  border: none;
  padding: 10px 24px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 1px;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-back:hover {
  background: #ddb97e;
}

/* ==================== 响应式适配 ==================== */
@media (max-width: 992px) {
  .info-section {
    grid-template-columns: 130px 1fr 180px;
    gap: 24px;
    margin-top: -60px;
  }

  .movie-title {
    font-size: 32px;
  }

  .rating-score {
    font-size: 24px;
  }
}

@media (max-width: 768px) {
  .backdrop-section {
    height: 35vh;
    min-height: 200px;
  }

  .info-section {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-top: -40px;
    text-align: center;
  }

  .info-poster {
    margin: 0 auto;
    width: 160px;
  }

  .poster-img {
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
  }

  .info-meta {
    padding-top: 0;
  }

  .movie-title {
    font-size: 28px;
  }

  .meta-row {
    justify-content: center;
  }

  .info-ratings {
    padding-top: 0;
    flex-direction: row;
    justify-content: center;
    gap: 16px;
  }

  .rating-block {
    flex: 1;
    max-width: 200px;
  }
}

@media (max-width: 480px) {
  .info-ratings {
    flex-direction: column;
    align-items: center;
  }

  .rating-block {
    width: 100%;
    max-width: 280px;
  }

  .movie-title {
    font-size: 24px;
  }
}
</style>
