import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { mockAuthAPI, type LoginResponse } from '@/mock/mock_data'

export interface UserInfo {
  user_id: number
  username: string
  email: string | null
  gender: number
  age: number | null
  status: number
  created_at: string
}

/**
 * 认证状态管理 Store
 * 管理用户登录状态、Token 及用户信息
 * 后期联调时只需替换 mockAuthAPI 调用为真实 HTTP 请求即可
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
    const response = (await mockAuthAPI.login(username, password)) as LoginResponse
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
  }): Promise<UserInfo> {
    const response = (await mockAuthAPI.register(data)) as UserInfo
    return response
  }

  /**
   * 用户登出
   * 清除本地存储的 Token 及内存中的用户状态
   */
  function logout(): void {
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
