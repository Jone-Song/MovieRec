<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import MainLayout from '@/components/MainLayout.vue'
import { type GlobalThemeOverrides } from 'naive-ui'

const router = useRouter()
const authStore = useAuthStore()
const message = useMessage()
const dialog = useDialog()

// ==================== Naive UI 深色主题覆盖（与登录页统一风格） ====================
const themeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#a0783a',
    primaryColorHover: '#b88942',
    primaryColorPressed: '#8a672e',
    primaryColorSuppl: '#c9a96e'
  },
  Input: {
    color: 'rgba(255, 255, 255, 0.06)',
    colorFocus: 'rgba(255, 255, 255, 0.1)',
    colorDisabled: 'rgba(255, 255, 255, 0.03)',
    colorError: 'rgba(255, 255, 255, 0.06)',
    colorFocusError: 'rgba(255, 255, 255, 0.08)',
    textColor: '#e8e0d5',
    textColorDisabled: 'rgba(232, 224, 213, 0.3)',
    placeholderColor: 'rgba(232, 224, 213, 0.35)',
    placeholderColorDisabled: 'rgba(232, 224, 213, 0.2)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderHover: '1px solid rgba(255, 255, 255, 0.15)',
    borderFocus: '1px solid rgba(201, 169, 110, 0.45)',
    borderError: '1px solid rgba(208, 48, 80, 0.5)',
    borderFocusError: '1px solid rgba(208, 48, 80, 0.7)',
    boxShadowFocus: '0 0 0 2px rgba(201, 169, 110, 0.15)',
    boxShadowFocusError: '0 0 0 2px rgba(208, 48, 80, 0.15)',
    heightLarge: '44px',
    caretColor: '#c9a96e'
  },
  Button: {
    color: 'rgba(160, 120, 58, 0.15)',
    colorHover: 'rgba(160, 120, 58, 0.3)',
    colorPressed: 'rgba(160, 120, 58, 0.1)',
    colorFocus: 'rgba(160, 120, 58, 0.2)',
    textColor: '#c9a96e',
    textColorHover: '#ddb97e',
    textColorPressed: '#a0783a',
    textColorFocus: '#c9a96e',
    border: '1px solid rgba(160, 120, 58, 0.5)',
    borderHover: '1px solid rgba(160, 120, 58, 0.7)',
    borderPressed: '1px solid rgba(160, 120, 58, 0.4)',
    borderFocus: '1px solid rgba(160, 120, 58, 0.6)',
    heightLarge: '46px'
  },
  Select: {
    color: 'rgba(255, 255, 255, 0.06)',
    colorActive: 'rgba(255, 255, 255, 0.1)',
    colorDisabled: 'rgba(255, 255, 255, 0.03)',
    textColor: '#e8e0d5',
    placeholderColor: 'rgba(232, 224, 213, 0.35)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderHover: '1px solid rgba(255, 255, 255, 0.15)',
    borderFocus: '1px solid rgba(201, 169, 110, 0.45)',
    borderActive: '1px solid rgba(201, 169, 110, 0.45)',
    boxShadowFocus: '0 0 0 2px rgba(201, 169, 110, 0.15)'
  }
}

// ==================== 用户信息表单 ====================
const infoForm = ref({
  username: '',
  email: '',
  gender: 0,
  age: null as number | null
})

const genderOptions = [
  { label: '保密', value: 0 },
  { label: '男', value: 1 },
  { label: '女', value: 2 }
]

/**
 * 用当前用户数据初始化表单
 */
function initInfoForm() {
  const user = authStore.user
  if (!user) return
  infoForm.value = {
    username: user.username,
    email: user.email ?? '',
    gender: user.gender,
    age: user.age
  }
}

onMounted(() => {
  initInfoForm()
})

/**
 * 保存个人信息
 */
function handleSaveInfo() {
  if (!authStore.user) return
  authStore.user.email = infoForm.value.email || null
  authStore.user.gender = infoForm.value.gender
  authStore.user.age = infoForm.value.age
  message.success('个人信息已保存')
}

// ==================== 修改密码表单 ====================
const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

/**
 * 修改密码
 */
function handleChangePassword() {
  if (!passwordForm.value.currentPassword) {
    message.error('请输入原密码')
    return
  }
  if (!passwordForm.value.newPassword) {
    message.error('请输入新密码')
    return
  }
  if (passwordForm.value.newPassword.length < 6) {
    message.error('新密码至少 6 位')
    return
  }
  if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    message.error('两次输入的新密码不一致')
    return
  }
  // 后期替换为真实 API 调用
  console.log('修改密码请求：', passwordForm.value)
  message.success('密码修改成功（模拟）')
  passwordForm.value = { currentPassword: '', newPassword: '', confirmPassword: '' }
}

// ==================== 账户操作 ====================

/**
 * 退出登录
 */
async function handleLogout() {
  await authStore.logout()
  message.success('已退出登录')
  router.push('/login')
}

/**
 * 注销账户：二次确认
 */
function handleDeleteAccount() {
  dialog.warning({
    title: '注销账户',
    content: '此操作将永久删除您的账户及所有相关数据，无法恢复。确定要继续吗？',
    positiveText: '确定注销',
    negativeText: '取消',
    positiveButtonProps: {
      type: 'error',
      ghost: true
    },
    onPositiveClick: () => {
      console.log('注销用户功能开发中...')
      message.info('注销功能开发中')
    }
  })
}
</script>

<template>
  <MainLayout>
    <n-config-provider :theme-overrides="themeOverrides">
      <div class="profile-page">
        <!-- 页面标题 -->
        <div class="profile-header">
          <h1 class="profile-title">EDIT YOUR PROFILE</h1>
          <div class="title-underline"></div>
        </div>

        <!-- ==================== 个人信息区域 ==================== -->
        <div class="profile-section">
          <!-- 字段行：Username -->
          <div class="form-row">
            <div class="row-label">
              <svg class="row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span class="row-text">USERNAME</span>
            </div>
            <n-input
              v-model:value="infoForm.username"
              placeholder="Username"
              disabled
              size="large"
            />
          </div>

          <!-- 字段行：Email -->
          <div class="form-row">
            <div class="row-label">
              <svg class="row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span class="row-text">EMAIL</span>
            </div>
            <n-input
              v-model:value="infoForm.email"
              placeholder="Enter your email"
              size="large"
            />
          </div>

          <!-- 字段行：Gender -->
          <div class="form-row">
            <div class="row-label">
              <svg class="row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
              </svg>
              <span class="row-text">GENDER</span>
            </div>
            <n-select
              v-model:value="infoForm.gender"
              :options="genderOptions"
              size="large"
            />
          </div>

          <!-- 字段行：Age -->
          <div class="form-row">
            <div class="row-label">
              <svg class="row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span class="row-text">AGE</span>
            </div>
            <n-input-number
              v-model:value="infoForm.age"
              placeholder="Enter your age"
              :min="1"
              :max="120"
              size="large"
            />
          </div>

          <!-- 保存按钮 -->
          <div class="section-actions">
            <n-button
              type="primary"
              size="large"
              class="save-btn"
              @click="handleSaveInfo"
            >
              SAVE INFO
            </n-button>
          </div>
        </div>

        <!-- ==================== 修改密码区域 ==================== -->
        <div class="profile-section">
          <!-- 字段行：Current Password -->
          <div class="form-row">
            <div class="row-label">
              <svg class="row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span class="row-text">CURRENT PASSWORD</span>
            </div>
            <n-input
              v-model:value="passwordForm.currentPassword"
              type="password"
              placeholder="Enter current password"
              size="large"
              show-password-on="click"
            />
          </div>

          <!-- 字段行：New Password -->
          <div class="form-row">
            <div class="row-label">
              <svg class="row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                <circle cx="12" cy="16" r="1" />
                <path d="M12 16v2" />
              </svg>
              <span class="row-text">NEW PASSWORD</span>
            </div>
            <n-input
              v-model:value="passwordForm.newPassword"
              type="password"
              placeholder="Enter new password"
              size="large"
              show-password-on="click"
            />
          </div>

          <!-- 字段行：Confirm New Password -->
          <div class="form-row">
            <div class="row-label">
              <svg class="row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                <polyline points="9 16 11 18 15 14" />
              </svg>
              <span class="row-text">CONFIRM PASSWORD</span>
            </div>
            <n-input
              v-model:value="passwordForm.confirmPassword"
              type="password"
              placeholder="Re-enter new password"
              size="large"
              show-password-on="click"
            />
          </div>

          <!-- 修改密码按钮 -->
          <div class="section-actions">
            <n-button
              type="primary"
              size="large"
              class="save-btn"
              @click="handleChangePassword"
            >
              CHANGE PASSWORD
            </n-button>
          </div>
        </div>

        <!-- ==================== 底部操作按钮（并排） ==================== -->
        <div class="danger-actions">
          <n-button
            ghost
            class="danger-btn logout-btn"
            @click="handleLogout"
          >
            LOG OUT
          </n-button>
          <n-button
            ghost
            class="danger-btn delete-btn"
            @click="handleDeleteAccount"
          >
            DELETE ACCOUNT
          </n-button>
        </div>
      </div>
    </n-config-provider>
  </MainLayout>
</template>

<style scoped>
/* ==================== 页面整体 ==================== */
.profile-page {
  width: 680px;
  max-width: 100%;
  margin: 0 auto;
  padding: 20px 0 40px;
}

/* ==================== 页面标题 ==================== */
.profile-header {
  text-align: center;
  margin-bottom: 36px;
}

.profile-title {
  font-size: 28px;
  font-weight: 600;
  color: rgba(232, 224, 213, 0.9);
  letter-spacing: 4px;
  margin: 0;
}

.title-underline {
  width: 60px;
  height: 2px;
  background: #c9a96e;
  margin: 12px auto 0;
}

/* ==================== 分区卡片 ==================== */
.profile-section {
  background: rgba(30, 15, 15, 0.7);
  border: 1px solid rgba(201, 169, 110, 0.15);
  border-radius: 8px;
  padding: 28px 32px;
  margin-bottom: 20px;
}

/* ==================== 表单行：左标签 + 右输入框 ==================== */
.form-row {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 12px 0;
}

.form-row:not(:last-child) {
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}

/* 左侧标签区 */
.row-label {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  width: 180px;
}

.row-icon {
  width: 16px;
  height: 16px;
  color: #c9a96e;
  flex-shrink: 0;
}

.row-text {
  font-size: 12px;
  font-weight: 600;
  color: #c9a96e;
  letter-spacing: 1.5px;
}

/* 右侧输入框：自适应剩余宽度 */
.form-row :deep(.n-input),
.form-row :deep(.n-select),
.form-row :deep(.n-input-number) {
  flex: 1;
  min-width: 0;
}

/* ==================== 分区操作按钮区 ==================== */
.section-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.04);
}

.save-btn {
  font-weight: 600;
  letter-spacing: 1px;
  font-size: 14px;
  min-width: 140px;
}

/* ==================== 底部危险操作按钮（并排） ==================== */
.danger-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-top: 8px;
}

.danger-btn {
  flex: 1;
  max-width: 200px;
  height: 44px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1.5px;
}

/* 退出登录按钮 */
.logout-btn {
  color: rgba(232, 224, 213, 0.8);
  border-color: rgba(255, 255, 255, 0.15);
}

.logout-btn:hover {
  border-color: rgba(255, 255, 255, 0.35);
  background: rgba(255, 255, 255, 0.05);
}

/* 注销账户按钮 */
.delete-btn {
  color: rgba(220, 80, 80, 0.9);
  border-color: rgba(220, 80, 80, 0.3);
}

.delete-btn:hover {
  color: rgba(230, 100, 100, 1);
  border-color: rgba(220, 80, 80, 0.5);
  background: rgba(220, 80, 80, 0.08);
}

/* ==================== 响应式适配 ==================== */
@media (max-width: 768px) {
  .profile-page {
    padding: 12px 0 32px;
  }

  .profile-section {
    padding: 20px;
    border-radius: 6px;
  }

  .profile-title {
    font-size: 22px;
    letter-spacing: 3px;
  }

  .form-row {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .row-label {
    width: auto;
  }

  .danger-actions {
    flex-direction: column;
    align-items: center;
  }

  .danger-btn {
    max-width: 100%;
    width: 100%;
  }
}
</style>
