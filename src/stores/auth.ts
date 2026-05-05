import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { login as apiLogin, register as apiRegister, logout as apiLogout, type LoginResponse, type UserInfo } from '@/api/auth'

/**
 * 认证状态管理 Store
 * 管理用户登录状态、Token 及用户信息
 */
export const useAuthStore = defineStore('auth', () => {
  // ==================== State ====================
  const user = ref<UserInfo | null>(null)
  const token = ref<string | null>(localStorage.getItem('access_token'))
  const isLoggedIn = computed(() => !!token.value)

  // ==================== Actions ====================

  /**
   * 用户登录
   * @param username 用户名
   * @param password 密码
   */
  async function login(username: string, password: string): Promise<LoginResponse> {
    const response = await apiLogin({ username, password })
    token.value = response.access_token
    user.value = response.user
    localStorage.setItem('access_token', response.access_token)
    return response
  }

  /**
   * 用户注册
   * @param data 注册表单数据
   */
  async function register(data: {
    username: string
    password: string
    email?: string
    gender?: number
    age?: number | null
  }): Promise<UserInfo> {
    const response = await apiRegister(data)
    return response
  }

  /**
   * 用户登出
   * 调用后端接口将 Token 加入黑名单，并清除本地状态
   */
  async function logout(): Promise<void> {
    try {
      await apiLogout()
    } catch {
      // 即使后端接口调用失败（如网络异常），仍继续清除本地状态
    }
    token.value = null
    user.value = null
    localStorage.removeItem('access_token')
  }

  return {
    user,
    token,
    isLoggedIn,
    login,
    register,
    logout
  }
})
