<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  score: number
  readonly?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:score', value: number): void
}>()

/** 当前 hover 预览的分数 */
const hoverScore = ref(0)
/** 是否正在 hover */
const isHovering = ref(false)

/** 实际用于渲染的分数 */
const displayScore = computed(() => {
  if (isHovering.value && hoverScore.value > 0) {
    return hoverScore.value
  }
  return props.score
})

/**
 * 计算每颗前景星的 clip-path，实现满星/半星/空星效果
 * @param index 星星序号 1~5
 * @param score 当前分数
 */
function getClipStyle(index: number, score: number): Record<string, string> {
  const diff = score - (index - 1)
  if (diff <= 0) {
    return { clipPath: 'inset(0 100% 0 0)' }
  }
  if (diff >= 1) {
    return { clipPath: 'inset(0 0% 0 0)' }
  }
  return { clipPath: `inset(0 ${100 - diff * 100}% 0 0)` }
}

/** 鼠标在星星条上移动时计算预览分数 */
function onMouseMove(e: MouseEvent) {
  if (props.readonly) return
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  const x = e.clientX - rect.left
  const percentage = Math.max(0, Math.min(1, x / rect.width))
  const rawScore = Math.ceil(percentage * 10) / 2
  hoverScore.value = Math.max(0.5, Math.min(5, rawScore))
  isHovering.value = true
}

function onMouseLeave() {
  if (props.readonly) return
  isHovering.value = false
  hoverScore.value = 0
}

function onClick() {
  if (props.readonly || !isHovering.value) return
  emit('update:score', hoverScore.value)
}
</script>

<template>
  <div
    class="star-rating"
    :class="{ readonly: props.readonly, interactive: !props.readonly }"
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
    @click="onClick"
  >
    <div
      v-for="i in 5"
      :key="i"
      class="star-wrapper"
    >
      <!-- 灰色底星 -->
      <svg class="star-svg star-bg" viewBox="0 0 24 24">
        <path
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        />
      </svg>
      <!-- 金色前景星（通过 clip-path 裁剪实现半星） -->
      <svg
        class="star-svg star-fg"
        viewBox="0 0 24 24"
        :style="getClipStyle(i, displayScore)"
      >
        <path
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.star-rating {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.star-rating.interactive {
  cursor: pointer;
}

.star-wrapper {
  position: relative;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.star-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.star-bg path {
  fill: rgba(255, 255, 255, 0.15);
}

.star-fg path {
  fill: #f5c518;
}

/* hover 时非只读模式下星星微微放大 */
.star-rating.interactive:hover .star-wrapper {
  transform: scale(1.1);
}
</style>
