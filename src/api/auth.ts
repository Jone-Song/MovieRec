/**
 * 认证相关 API 封装
 *
 * 提供登录、注册等认证接口的 HTTP 调用封装。
 * 对应后端路由：/api/v1/auth/*
 */

import client from './client'

// ==================== 类型定义 ====================

/**
 * 用户基础信息（注册/登录成功后返回）
 */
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
 * 登录成功响应体
 */
export interface LoginResponse {
  access_token: string
  token_type: string
  expires_in: number
  user: UserInfo
}

/**
 * 登录请求参数
 */
interface LoginPayload {
  username: string
  password: string
}

/**
 * 注册请求参数
 */
interface RegisterPayload {
  username: string
  password: string
  email?: string
  gender?: number
  age?: number | null
}

// ==================== API 函数 ====================

/**
 * 用户登录
 * POST /api/v1/auth/login
 *
 * @param payload 用户名和密码
 * @returns 包含 Access Token 和用户信息
 */
export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const { data } = await client.post<LoginResponse>('/auth/login', payload)
  return data
}

/**
 * 用户注册
 * POST /api/v1/auth/register
 *
 * @param payload 注册信息
 * @returns 创建成功的用户信息
 */
export async function register(payload: RegisterPayload): Promise<UserInfo> {
  const { data } = await client.post<UserInfo>('/auth/register', payload)
  return data
}

/**
 * 用户登出
 * POST /api/v1/auth/logout
 *
 * 通知后端将当前 Access Token 加入黑名单，并清除 Refresh Token Cookie。
 */
export async function logout(): Promise<void> {
  await client.post('/auth/logout')
}
