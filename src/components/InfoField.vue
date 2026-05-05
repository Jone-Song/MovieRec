<script setup lang="ts">
/**
 * 信息展示字段组件
 * 用于在 Profile、设置等页面统一展示「标签 + 值」的字段对
 * 风格与项目整体暗色金色主题保持一致
 */

interface Props {
  /** 字段标签，如 "Username"、"Email" */
  label: string
  /** 字段值 */
  value: string | number | null | undefined
  /** 值为空时的占位文本，默认 "Not set" */
  placeholder?: string
}

withDefaults(defineProps<Props>(), {
  placeholder: 'Not set'
})
</script>

<template>
  <div class="info-field">
    <span class="field-label">{{ label }}</span>
    <span class="field-value">
      {{ value ?? placeholder }}
    </span>
  </div>
</template>

<style scoped>
.info-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}

.info-field:last-child {
  border-bottom: none;
}

.field-label {
  font-size: 12px;
  font-weight: 500;
  color: #c9a96e;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.field-value {
  font-size: 16px;
  font-weight: 400;
  color: rgba(232, 224, 213, 0.9);
  letter-spacing: 0.5px;
  word-break: break-word;
}
</style>
