/**
 * Axios HTTP 客户端实例
 *
 * 职责：
 * 1. 统一配置 baseURL、超时、跨域凭据等。
 * 2. 请求拦截器：自动为需要认证的接口附加 Authorization Header。
 * 3. 响应拦截器：统一解析后端错误结构，将后端 message 回写到 error.message，
 *    使视图层可以直接用 error.message 做提示，无需关心 Axios 包装细节。
 */

import axios, { type AxiosInstance, type AxiosError } from 'axios'

/**
 * 后端统一错误响应结构
 */
interface BackendError {
  code: string
  message: string
  details: unknown
}

const client: AxiosInstance = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
  timeout: 10000,
  // 允许跨域请求携带 Cookie（Refresh Token 通过 HttpOnly Cookie 下发）
  withCredentials: true,
})

// ==================== 请求拦截器 ====================
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token')
    // 如果本地有 Access Token，自动附加到请求头
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ==================== 响应拦截器 ====================
client.interceptors.response.use(
  (response) => response,
  (error: AxiosError<BackendError>) => {
    // 将后端返回的友好错误信息回写到 error.message，方便视图层直接使用
    if (error.response?.data?.message) {
      error.message = error.response.data.message
    }
    return Promise.reject(error)
  }
)

export default client
