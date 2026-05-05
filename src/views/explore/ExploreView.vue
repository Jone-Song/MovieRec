<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import MainLayout from '@/components/MainLayout.vue'
import { EXPLORE_MOVIES } from '@/mock/explore_data'
import type { MockMovie } from '@/mock/mock_data'

const router = useRouter()
const route = useRoute()

/** 标志位：防止 URL ↔ filters 双向同步时产生循环 */
let syncingFromUrl = false

// ==================== Query 同步函数 ====================

/**
 * 将当前 filters + page 转换为 URL query 对象
 * 值为默认值的字段会被省略，保持 URL 简洁
 */
function buildQuery(): Record<string, string> {
  const q: Record<string, string> = {}
  if (filters.value.title) q.title = filters.value.title
  if (filters.value.yearMin !== 1900) q.yearMin = String(filters.value.yearMin)
  if (filters.value.yearMax !== 2026) q.yearMax = String(filters.value.yearMax)
  if (filters.value.genres.length) q.genre = filters.value.genres.join(',')
  if (filters.value.ratingMin !== 0.5) q.ratingMin = String(filters.value.ratingMin)
  if (filters.value.ratingMax !== 5) q.ratingMax = String(filters.value.ratingMax)
  if (filters.value.sortField !== 'rating') q.sortBy = filters.value.sortField
  if (filters.value.sortOrder !== 'desc') q.order = filters.value.sortOrder
  if (filters.value.perPage !== 20) q.perPage = String(filters.value.perPage)
  if (currentPage.value !== 1) q.page = String(currentPage.value)
  return q
}

/**
 * 从 URL query 解析并应用到 filters 和 page
 * 非法或缺失的值会回退到默认值
 */
function applyQuery(q: typeof route.query) {
  filters.value.title = (q.title as string) || ''
  filters.value.yearMin = Number(q.yearMin) || 1900
  filters.value.yearMax = Number(q.yearMax) || 2026
  filters.value.genres = (typeof q.genre === 'string' ? q.genre : '').split(',').filter(Boolean)
  filters.value.ratingMin = Number(q.ratingMin) || 0.5
  filters.value.ratingMax = Number(q.ratingMax) || 5
  filters.value.sortField = (q.sortBy === 'year' || q.sortBy === 'rating') ? q.sortBy : 'rating'
  filters.value.sortOrder = (q.order === 'asc' || q.order === 'desc') ? q.order : 'desc'
  filters.value.perPage = Number(q.perPage) || 20
  currentPage.value = Number(q.page) || 1
}

// ==================== 数据初始化 ====================
const allMovies = ref<MockMovie[]>([])
const isFiltering = ref(false)
const windowWidth = ref(window.innerWidth)
const activeDropdown = ref<string | null>(null)

/** 复制 5 份电影数据，生成 300 部的测试池 */
function initData() {
  const pool: MockMovie[] = []
  for (let i = 0; i < 5; i++) {
    EXPLORE_MOVIES.forEach((m) => {
      pool.push({ ...m, movie_id: m.movie_id + i * 1000 })
    })
  }
  allMovies.value = pool
}

function onWindowResize() {
  windowWidth.value = window.innerWidth
}

/** 切换下拉面板展开/收起 */
function toggleDropdown(name: string) {
  activeDropdown.value = activeDropdown.value === name ? null : name
}

/** 点击外部关闭下拉面板 */
function handleClickOutside(e: MouseEvent) {
  const target = e.target as HTMLElement
  if (!target.closest('.filter-chip') && !target.closest('.dropdown-panel')) {
    activeDropdown.value = null
  }
}

// ==================== 筛选条件 ====================
const filters = ref({
  title: '',
  yearMin: 1900,
  yearMax: 2026,
  genres: [] as string[],
  ratingMin: 0.5,
  ratingMax: 5,
  sortField: 'rating' as 'year' | 'rating',
  sortOrder: 'desc' as 'asc' | 'desc',
  perPage: 20
})

const ratingOptions = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5]
const perPageOptions = [20, 30, 40]

// ==================== 分页状态 ====================
const currentPage = ref(1)

// ==================== 计算属性 ====================

/** 从所有电影提取去重后的类型列表 */
const allGenres = computed(() => {
  const set = new Set<string>()
  allMovies.value.forEach((m) => {
    m.genres.split('|').forEach((g) => set.add(g.trim()))
  })
  return Array.from(set).sort()
})

/** 经过筛选和排序后的电影列表 */
const filteredMovies = computed(() => {
  let result = [...allMovies.value]

  const kw = filters.value.title.trim().toLowerCase()
  if (kw) {
    result = result.filter((m) => m.title.toLowerCase().includes(kw))
  }

  result = result.filter(
    (m) => m.year >= filters.value.yearMin && m.year <= filters.value.yearMax
  )

  if (filters.value.genres.length > 0) {
    result = result.filter((m) => {
      const movieGenres = m.genres.split('|').map((g) => g.trim())
      return filters.value.genres.some((g) => movieGenres.includes(g))
    })
  }

  result = result.filter(
    (m) =>
      m.bayes_avg_rating >= filters.value.ratingMin &&
      m.bayes_avg_rating <= filters.value.ratingMax
  )

  const { sortField, sortOrder } = filters.value
  const factor = sortOrder === 'asc' ? 1 : -1
  result.sort((a, b) => {
    if (sortField === 'year') return (a.year - b.year) * factor
    return (a.bayes_avg_rating - b.bayes_avg_rating) * factor
  })

  return result
})

const totalCount = computed(() => filteredMovies.value.length)
const totalPages = computed(() =>
  Math.max(1, Math.ceil(totalCount.value / filters.value.perPage))
)

const paginatedMovies = computed(() => {
  const start = (currentPage.value - 1) * filters.value.perPage
  return filteredMovies.value.slice(start, start + filters.value.perPage)
})

/** 根据屏幕宽度计算最多显示的页码数量 */
function getMaxVisiblePages(): number {
  const w = windowWidth.value
  if (w < 768) return 1
  if (w < 992) return 1
  if (w <= 1200) return 3
  return 5
}

/** 当前应显示的页码数组 */
const visiblePages = computed(() => {
  const total = totalPages.value
  const current = currentPage.value
  const maxVisible = getMaxVisiblePages()

  if (total <= maxVisible) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  let start = current - Math.floor(maxVisible / 2)
  let end = start + maxVisible - 1

  if (start < 1) {
    start = 1
    end = maxVisible
  }
  if (end > total) {
    end = total
    start = total - maxVisible + 1
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
})

// ==================== 方法 ====================

function goToPage(page: number) {
  if (page < 1 || page > totalPages.value || page === currentPage.value) return
  isFiltering.value = true
  currentPage.value = page
  setTimeout(() => {
    isFiltering.value = false
    scrollToGridTop()
  }, 300)
}

function scrollToGridTop() {
  const el = document.querySelector('.explore-grid')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function toggleGenre(genre: string) {
  const idx = filters.value.genres.indexOf(genre)
  if (idx > -1) {
    filters.value.genres.splice(idx, 1)
  } else {
    filters.value.genres.push(genre)
  }
}

function resetFilters() {
  filters.value = {
    title: '',
    yearMin: 1900,
    yearMax: 2026,
    genres: [],
    ratingMin: 0.5,
    ratingMax: 5,
    sortField: 'rating',
    sortOrder: 'desc',
    perPage: 20
  }
  activeDropdown.value = null
}

function handleMovieClick(movie: MockMovie) {
  router.push(`/movies/${movie.movie_id}`)
}

function formatRating(rating: number): string {
  return Number.isInteger(rating) ? String(rating) : rating.toFixed(1)
}

// ==================== 监听 ====================

/** filters / page 变化 → 同步到 URL query */
watch(
  [filters, currentPage],
  () => {
    if (syncingFromUrl) return
    const query = buildQuery()
    router.replace({ query: Object.keys(query).length ? query : undefined })
  },
  { deep: true }
)

/** URL query 变化（浏览器前进/后退/手动改 URL）→ 同步到 filters / page */
watch(
  () => route.query,
  (q) => {
    syncingFromUrl = true
    applyQuery(q)
    nextTick(() => {
      syncingFromUrl = false
    })
  },
  { deep: true }
)

watch(
  filters,
  () => {
    currentPage.value = 1
    isFiltering.value = true
    setTimeout(() => {
      isFiltering.value = false
    }, 300)
  },
  { deep: true }
)

onMounted(() => {
  applyQuery(route.query)
  initData()
  window.addEventListener('resize', onWindowResize)
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  window.removeEventListener('resize', onWindowResize)
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <MainLayout>
    <div class="explore-page">
      <!-- ==================== 页面标题 ==================== -->
      <div class="page-title">
        <div class="title-line"></div>
        <h1 class="title-text">EXPLORE MOVIES</h1>
        <div class="title-line"></div>
      </div>

      <!-- ==================== Sticky 分页 + Filters ==================== -->
      <div class="sticky-bar">
        <!-- 分页控制条 -->
        <div class="pagination-bar">
          <button
            class="btn-gold"
            :disabled="currentPage === 1"
            @click="goToPage(1)"
          >
            FIRST
          </button>
          <button
            class="btn-gold"
            :disabled="currentPage === 1"
            @click="goToPage(currentPage - 1)"
          >
            PREV
          </button>

          <div class="page-numbers">
            <button
              v-for="p in visiblePages"
              :key="p"
              class="btn-page"
              :class="{ active: p === currentPage }"
              @click="goToPage(p)"
            >
              {{ p }}
            </button>
          </div>

          <button
            class="btn-gold"
            :disabled="currentPage === totalPages"
            @click="goToPage(currentPage + 1)"
          >
            NEXT
          </button>
          <button
            class="btn-gold"
            :disabled="currentPage === totalPages"
            @click="goToPage(totalPages)"
          >
            LAST
          </button>
        </div>

        <!-- 筛选芯片行 -->
        <div class="filter-chips-row">
          <!-- Title -->
          <div
            class="filter-chip"
            :class="{ active: activeDropdown === 'title', 'has-value': filters.title }"
            @click.stop="toggleDropdown('title')"
          >
            <span class="chip-label">Title</span>
            <span v-if="filters.title" class="chip-value">{{ filters.title }}</span>
            <svg class="chip-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
            <div v-if="activeDropdown === 'title'" class="dropdown-panel panel-compact" @click.stop>
              <input
                v-model="filters.title"
                type="text"
                placeholder="Search title..."
                class="panel-input"
                @click.stop
              />
            </div>
          </div>

          <!-- Year Range -->
          <div
            class="filter-chip"
            :class="{ active: activeDropdown === 'year' }"
            @click.stop="toggleDropdown('year')"
          >
            <span class="chip-label">Year</span>
            <span class="chip-value">{{ filters.yearMin }} - {{ filters.yearMax }}</span>
            <svg class="chip-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
            <div v-if="activeDropdown === 'year'" class="dropdown-panel panel-wide" @click.stop>
              <div class="slider-group">
                <div class="slider-header">
                  <span>From</span>
                  <span class="slider-value">{{ filters.yearMin }}</span>
                </div>
                <input
                  v-model.number="filters.yearMin"
                  type="range"
                  min="1900"
                  max="2026"
                  class="range-slider"
                />
              </div>
              <div class="slider-group">
                <div class="slider-header">
                  <span>To</span>
                  <span class="slider-value">{{ filters.yearMax }}</span>
                </div>
                <input
                  v-model.number="filters.yearMax"
                  type="range"
                  min="1900"
                  max="2026"
                  class="range-slider"
                />
              </div>
            </div>
          </div>

          <!-- Genre -->
          <div
            class="filter-chip"
            :class="{ active: activeDropdown === 'genre', 'has-value': filters.genres.length }"
            @click.stop="toggleDropdown('genre')"
          >
            <span class="chip-label">Genre</span>
            <span v-if="filters.genres.length" class="chip-value">({{ filters.genres.length }})</span>
            <span v-else class="chip-value">All</span>
            <svg class="chip-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
            <div v-if="activeDropdown === 'genre'" class="dropdown-panel panel-large" @click.stop>
              <div class="genre-tags-panel">
                <span
                  v-for="g in allGenres"
                  :key="g"
                  class="genre-tag"
                  :class="{ active: filters.genres.includes(g) }"
                  @click.stop="toggleGenre(g)"
                >
                  {{ g }}
                </span>
              </div>
            </div>
          </div>

          <!-- Rating Range -->
          <div
            class="filter-chip"
            :class="{ active: activeDropdown === 'rating' }"
            @click.stop="toggleDropdown('rating')"
          >
            <span class="chip-label">Rating</span>
            <span class="chip-value">{{ filters.ratingMin }} - {{ filters.ratingMax }}</span>
            <svg class="chip-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
            <div v-if="activeDropdown === 'rating'" class="dropdown-panel panel-wide" @click.stop>
              <div class="slider-group">
                <div class="slider-header">
                  <span>Min</span>
                  <span class="slider-value">{{ filters.ratingMin }}</span>
                </div>
                <input
                  v-model.number="filters.ratingMin"
                  type="range"
                  min="0.5"
                  max="5"
                  step="0.5"
                  class="range-slider"
                />
              </div>
              <div class="slider-group">
                <div class="slider-header">
                  <span>Max</span>
                  <span class="slider-value">{{ filters.ratingMax }}</span>
                </div>
                <input
                  v-model.number="filters.ratingMax"
                  type="range"
                  min="0.5"
                  max="5"
                  step="0.5"
                  class="range-slider"
                />
              </div>
            </div>
          </div>

          <!-- Sort By -->
          <div
            class="filter-chip"
            :class="{ active: activeDropdown === 'sort' }"
            @click.stop="toggleDropdown('sort')"
          >
            <span class="chip-label">Sort</span>
            <span class="chip-value">{{ filters.sortField }} {{ filters.sortOrder === 'asc' ? '↑' : '↓' }}</span>
            <svg class="chip-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
            <div v-if="activeDropdown === 'sort'" class="dropdown-panel panel-compact" @click.stop>
              <div class="panel-options">
                <button
                  class="panel-option"
                  :class="{ active: filters.sortField === 'year' }"
                  @click.stop="filters.sortField = 'year'"
                >
                  Year
                </button>
                <button
                  class="panel-option"
                  :class="{ active: filters.sortField === 'rating' }"
                  @click.stop="filters.sortField = 'rating'"
                >
                  Rating
                </button>
              </div>
              <div class="panel-divider"></div>
              <div class="panel-options">
                <button
                  class="panel-option"
                  :class="{ active: filters.sortOrder === 'asc' }"
                  @click.stop="filters.sortOrder = 'asc'"
                >
                  ASC ↑
                </button>
                <button
                  class="panel-option"
                  :class="{ active: filters.sortOrder === 'desc' }"
                  @click.stop="filters.sortOrder = 'desc'"
                >
                  DESC ↓
                </button>
              </div>
            </div>
          </div>

          <!-- Per Page -->
          <div
            class="filter-chip"
            :class="{ active: activeDropdown === 'perPage' }"
            @click.stop="toggleDropdown('perPage')"
          >
            <span class="chip-label">Show</span>
            <span class="chip-value">{{ filters.perPage }}</span>
            <svg class="chip-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
            <div v-if="activeDropdown === 'perPage'" class="dropdown-panel panel-compact" @click.stop>
              <div class="panel-options">
                <button
                  v-for="n in perPageOptions"
                  :key="n"
                  class="panel-option"
                  :class="{ active: filters.perPage === n }"
                  @click.stop="filters.perPage = n"
                >
                  {{ n }}
                </button>
              </div>
            </div>
          </div>

          <!-- 右侧：计数 + Reset -->
          <div class="chips-right">
            <span class="filters-count">共 {{ totalCount }} movies</span>
            <button class="btn-reset" @click="resetFilters">Reset</button>
          </div>
        </div>
      </div>

      <!-- ==================== 加载状态 ==================== -->
      <div v-if="isFiltering" class="loading-state">
        <span class="loading-text">Loading...</span>
      </div>

      <!-- ==================== 电影网格 ==================== -->
      <div v-else class="explore-grid">
        <div
          v-for="movie in paginatedMovies"
          :key="movie.movie_id"
          class="movie-card"
          @click="handleMovieClick(movie)"
        >
          <div class="rating-badge">
            {{ formatRating(movie.bayes_avg_rating) }}
          </div>
          <div class="poster-wrapper">
            <img
              :src="movie.poster_url"
              :alt="movie.title"
              class="poster-img"
              loading="lazy"
            />
          </div>
          <div class="movie-title">{{ movie.title.toUpperCase() }}</div>
        </div>
      </div>

      <!-- 无结果提示 -->
      <div v-if="!isFiltering && paginatedMovies.length === 0" class="no-results">
        No movies match your filters.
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
  margin-bottom: 24px;
}

.title-line {
  flex: 1;
  max-width: 120px;
  height: 1px;
  background: rgba(232, 224, 213, 0.25);
}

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

/* ==================== Sticky 悬浮栏 ==================== */
.sticky-bar {
  position: sticky;
  top: 0;
  z-index: 5;
  background: rgba(21, 21, 21, 0.92);
  padding: 14px 0;
  margin-bottom: 24px;
  border-bottom: 1px solid rgba(201, 169, 110, 0.15);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

/* ==================== 分页控制条 ==================== */
.pagination-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

/* 金底白字按钮 */
.btn-gold {
  background: #c9a96e;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
  white-space: nowrap;
}

.btn-gold:hover:not(:disabled) {
  background: #ddb97e;
  transform: scale(1.05);
}

.btn-gold:disabled {
  background: rgba(201, 169, 110, 0.3);
  color: rgba(255, 255, 255, 0.4);
  cursor: not-allowed;
  transform: none;
}

/* 页码按钮 */
.page-numbers {
  display: flex;
  align-items: center;
  gap: 6px;
}

.btn-page {
  background: rgba(80, 20, 20, 0.8);
  color: #c9a96e;
  border: 1px solid rgba(201, 169, 110, 0.4);
  padding: 8px 14px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  min-width: 38px;
  text-align: center;
}

.btn-page:hover {
  background: rgba(100, 30, 30, 0.9);
  border-color: rgba(201, 169, 110, 0.7);
  transform: scale(1.08);
}

.btn-page.active {
  background: rgba(100, 30, 30, 0.95);
  color: #c9a96e;
  border: 1px solid #c9a96e;
  box-shadow: 0 0 8px rgba(201, 169, 110, 0.2);
}

/* ==================== 筛选芯片行 ==================== */
.filter-chips-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

/* 筛选小方块 */
.filter-chip {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  user-select: none;
  font-size: 12px;
}

.filter-chip:hover {
  border-color: rgba(201, 169, 110, 0.5);
  background: rgba(0, 0, 0, 0.5);
}

.filter-chip.active {
  border-color: #c9a96e;
  background: rgba(201, 169, 110, 0.1);
}

.filter-chip.has-value {
  border-color: rgba(201, 169, 110, 0.3);
}

.chip-label {
  color: rgba(232, 224, 213, 0.5);
  font-weight: 500;
}

.chip-value {
  color: #e8e0d5;
  font-weight: 600;
}

.chip-arrow {
  width: 10px;
  height: 10px;
  color: rgba(232, 224, 213, 0.4);
  transition: transform 0.2s;
  flex-shrink: 0;
}

.filter-chip.active .chip-arrow {
  transform: rotate(180deg);
}

/* 右侧计数 + Reset */
.chips-right {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
}

.filters-count {
  color: rgba(232, 224, 213, 0.5);
  font-size: 12px;
  letter-spacing: 0.5px;
}

.btn-reset {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 4px;
  color: rgba(232, 224, 213, 0.6);
  padding: 5px 12px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-reset:hover {
  border-color: rgba(220, 80, 80, 0.5);
  color: rgba(220, 80, 80, 0.9);
  background: rgba(220, 80, 80, 0.08);
}

/* ==================== 下拉面板 ==================== */
.dropdown-panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 10;
  background: rgba(30, 30, 30, 0.98);
  border: 1px solid rgba(201, 169, 110, 0.3);
  border-radius: 8px;
  padding: 14px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
}

.dropdown-panel.panel-compact {
  min-width: 130px;
}

.dropdown-panel.panel-wide {
  min-width: 260px;
}

.dropdown-panel.panel-large {
  min-width: 320px;
  max-width: 380px;
}

/* 面板内选项按钮 */
.panel-options {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.panel-option {
  padding: 8px 12px;
  border-radius: 4px;
  border: none;
  background: transparent;
  color: rgba(232, 224, 213, 0.8);
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  transition: all 0.15s;
}

.panel-option:hover {
  background: rgba(255, 255, 255, 0.06);
}

.panel-option.active {
  background: rgba(80, 20, 20, 0.8);
  color: #c9a96e;
}

.panel-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.08);
  margin: 8px 0;
}

/* 面板内输入框 */
.panel-input {
  width: 100%;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  color: #e8e0d5;
  padding: 8px 12px;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s;
}

.panel-input:focus {
  border-color: rgba(201, 169, 110, 0.5);
}

.panel-input::placeholder {
  color: rgba(232, 224, 213, 0.35);
}

/* 面板内滑块 */
.slider-group {
  margin-bottom: 14px;
}

.slider-group:last-child {
  margin-bottom: 0;
}

.slider-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 12px;
  color: rgba(232, 224, 213, 0.6);
}

.slider-value {
  color: #c9a96e;
  font-weight: 600;
}

.range-slider {
  -webkit-appearance: none;
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  outline: none;
}

.range-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  background: #c9a96e;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  transition: transform 0.15s;
}

.range-slider::-webkit-slider-thumb:hover {
  transform: scale(1.15);
}

.range-slider::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: #c9a96e;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}

/* 面板内 Genre 标签 */
.genre-tags-panel {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.genre-tags-panel .genre-tag {
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 12px;
  color: rgba(232, 224, 213, 0.7);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  cursor: pointer;
  transition: all 0.2s;
  user-select: none;
}

.genre-tags-panel .genre-tag:hover {
  border-color: rgba(201, 169, 110, 0.4);
  color: rgba(232, 224, 213, 0.9);
}

.genre-tags-panel .genre-tag.active {
  background: rgba(80, 20, 20, 0.8);
  color: #c9a96e;
  border-color: rgba(201, 169, 110, 0.5);
}

/* ==================== 加载状态 ==================== */
.loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
}

.loading-text {
  color: rgba(232, 224, 213, 0.5);
  font-size: 16px;
  letter-spacing: 2px;
}

/* ==================== 无结果提示 ==================== */
.no-results {
  text-align: center;
  padding: 60px 0;
  color: rgba(232, 224, 213, 0.4);
  font-size: 16px;
  letter-spacing: 1px;
}

/* ==================== 电影网格 ==================== */
.explore-grid {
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

.rating-badge {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 2;
  background: #4a7c59;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  padding: 5px 7px;
  min-width: 30px;
  text-align: center;
  border-bottom-left-radius: 4px;
  letter-spacing: 0.5px;
}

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

.movie-title {
  padding: 10px 6px;
  font-size: 13px;
  font-weight: 600;
  color: rgba(232, 224, 213, 0.85);
  text-align: center;
  letter-spacing: 0.5px;
  line-height: 1.3;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ==================== 响应式适配 ==================== */
@media (max-width: 1200px) {
  .explore-grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .dropdown-panel.panel-large {
    min-width: 280px;
    max-width: 320px;
  }
}

@media (max-width: 992px) {
  .explore-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .title-text {
    font-size: 24px;
  }

  .pagination-bar {
    gap: 6px;
  }

  .btn-gold {
    padding: 6px 12px;
    font-size: 11px;
  }

  .btn-page {
    padding: 6px 10px;
    font-size: 12px;
    min-width: 32px;
  }
}

@media (max-width: 768px) {
  .explore-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .title-text {
    font-size: 22px;
    letter-spacing: 2px;
  }

  .title-line {
    max-width: 50px;
  }

  .filter-chips-row {
    gap: 8px;
  }

  .filter-chip {
    padding: 5px 10px;
    font-size: 11px;
  }

  .chips-right {
    width: 100%;
    margin-left: 0;
    justify-content: space-between;
    padding-top: 8px;
    border-top: 1px solid rgba(255, 255, 255, 0.04);
  }

  .dropdown-panel {
    left: 0;
    right: auto;
    max-width: 90vw;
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
