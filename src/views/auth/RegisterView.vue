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

/** 性别选项 */
const genderOptions = [
  { label: '保密', value: 0 },
  { label: '男', value: 1 },
  { label: '女', value: 2 }
]

/** 注册表单数据 */
const formValue = ref({
  username: '',
  password: '',
  email: '',
  gender: 0,
  age: null as number | null
})

/** 表单验证规则 */
const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 50, message: '用户名长度为 3~50 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' }
  ],
  email: [
    {
      validator: (_rule: any, value: string) => {
        if (!value) return true
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return emailRegex.test(value) ? true : new Error('邮箱格式不正确')
      },
      trigger: 'blur'
    }
  ],
  age: [
    {
      validator: (_rule: any, value: number | null) => {
        if (value === null || value === undefined) return true
        if (value < 1 || value > 120) {
          return new Error('年龄必须在 1~120 之间')
        }
        return true
      },
      trigger: 'blur'
    }
  ]
}

/**
 * 处理注册提交
 */
async function handleRegister() {
  try {
    await formRef.value?.validate()
  } catch {
    return
  }

  loading.value = true
  try {
    await authStore.register({
      username: formValue.value.username,
      password: formValue.value.password,
      email: formValue.value.email || undefined,
      gender: formValue.value.gender,
      age: formValue.value.age
    })
    message.success('注册成功，请登录')
    router.push('/login')
  } catch (error: any) {
    message.error(error.message || '注册失败')
  } finally {
    loading.value = false
  }
}

/** 跳转到登录页 */
function goLogin() {
  router.push('/login')
}
</script>

<template>
  <AuthLayout>
    <template #form>
      <h2 class="ticket-title">LET'S GO</h2>

      <n-form
        ref="formRef"
        :model="formValue"
        :rules="rules"
        class="auth-form"
        @keydown.enter="handleRegister"
      >
        <n-form-item path="username">
          <n-input
            v-model:value="formValue.username"
            placeholder="Choose a Username"
            size="large"
          />
        </n-form-item>

        <n-form-item path="password">
          <n-input
            v-model:value="formValue.password"
            type="password"
            placeholder="Create a Password"
            size="large"
            show-password-on="click"
          />
        </n-form-item>

        <n-form-item path="email">
          <n-input
            v-model:value="formValue.email"
            placeholder="Your Email Address"
            size="large"
          />
        </n-form-item>

        <n-form-item path="gender">
          <n-select
            v-model:value="formValue.gender"
            :options="genderOptions"
            placeholder="Gender"
            size="large"
          />
        </n-form-item>

        <n-form-item path="age">
          <n-input-number
            v-model:value="formValue.age"
            placeholder="Your Age"
            :min="1"
            :max="120"
            size="large"
            style="width: 100%"
          />
        </n-form-item>

        <n-button
          type="primary"
          size="large"
          class="submit-btn"
          :loading="loading"
          @click="handleRegister"
        >
          CREATE MY MOVIEREC
        </n-button>
      </n-form>

      <p class="agreement-text">
        By signing up, you agree to our
        <a href="#" @click.prevent="message.info('功能开发中...')">Terms of Service</a>
        and
        <a href="#" @click.prevent="message.info('功能开发中...')">Privacy Policy</a>.
      </p>
    </template>

    <template #action>
      <span class="or-text">OR</span>
      <n-button size="large" class="switch-btn" @click="goLogin">
        SIGN IN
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

.submit-btn {
  width: 100%;
  font-weight: 600;
  letter-spacing: 1px;
  font-size: 15px;
}

.agreement-text {
  margin-top: 16px;
  text-align: center;
  color: rgba(232, 224, 213, 0.5);
  font-size: 12px;
  line-height: 1.5;
}

.agreement-text a {
  color: rgba(201, 169, 110, 0.8);
  text-decoration: underline;
  transition: color 0.2s;
}

.agreement-text a:hover {
  color: #c9a96e;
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
