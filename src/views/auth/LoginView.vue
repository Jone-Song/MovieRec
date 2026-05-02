<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMessage } from 'naive-ui'
import { useAuthStore } from '@/stores/auth'
import AuthLayout from './AuthLayout.vue'

const router = useRouter()
const message = useMessage()
const authStore = useAuthStore()

const formRef = ref<any>(null)
const loading = ref(false)

/** 登录表单数据 */
const formValue = ref({
  username: '',
  password: ''
})

/** 表单验证规则 */
const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

/**
 * 处理登录提交
 */
async function handleLogin() {
  try {
    await formRef.value?.validate()
  } catch {
    return
  }

  loading.value = true
  try {
    await authStore.login(formValue.value.username, formValue.value.password)
    message.success('登录成功')
    router.push('/home')
  } catch (error: any) {
    message.error(error.message || '登录失败')
  } finally {
    loading.value = false
  }
}

/** 跳转到注册页 */
function goRegister() {
  router.push('/register')
}
</script>

<template>
  <AuthLayout>
    <template #form>
      <h2 class="ticket-title">SIGN IN</h2>

      <n-form
        ref="formRef"
        :model="formValue"
        :rules="rules"
        class="auth-form"
        @keydown.enter="handleLogin"
      >
        <n-form-item path="username">
          <n-input
            v-model:value="formValue.username"
            placeholder="Username"
            size="large"
          />
        </n-form-item>

        <n-form-item path="password">
          <n-input
            v-model:value="formValue.password"
            type="password"
            placeholder="Password"
            size="large"
            show-password-on="click"
          />
        </n-form-item>

        <div class="form-extra">
          <n-button text class="forgot-link" @click="message.info('功能开发中...')">
            Forget your password?
          </n-button>
        </div>

        <n-button
          type="primary"
          size="large"
          class="submit-btn"
          :loading="loading"
          @click="handleLogin"
        >
          SIGN IN
        </n-button>
      </n-form>
    </template>

    <template #action>
      <span class="or-text">OR</span>
      <n-button size="large" class="switch-btn" @click="goRegister">
        CREATE A NEW ACCOUNT
      </n-button>
    </template>
  </AuthLayout>
</template>

<style scoped>
.ticket-title {
  color: #c9a96e;
  font-size: 20px;
  font-weight: 600;
  text-align: center;
  margin-bottom: 24px;
  letter-spacing: 2px;
}

.auth-form :deep(.n-form-item) {
  margin-bottom: 16px;
}

.form-extra {
  text-align: center;
  margin-bottom: 20px;
}

.forgot-link {
  color: rgba(201, 169, 110, 0.75) !important;
  font-size: 14px;
}

.forgot-link:hover {
  color: #c9a96e !important;
}

.submit-btn {
  width: 100%;
  font-weight: 600;
  letter-spacing: 1px;
  font-size: 15px;
}

.or-text {
  color: rgba(232, 224, 213, 0.6);
  font-size: 16px;
  letter-spacing: 2px;
}

.switch-btn {
  width: 100%;
  font-weight: 600;
  letter-spacing: 1px;
  font-size: 14px;
}
</style>
