/**
 * 模拟数据层
 * 当前使用本地 mock 数据模拟后端接口，后期联调时只需替换此处的 API 实现即可
 * 接口定义遵循 API.md 中的规范
 */

export interface MockUser {
  user_id: number
  username: string
  password: string
  email: string | null
  gender: number
  age: number | null
  status: number
  created_at: string
}

export interface LoginResponse {
  access_token: string
  token_type: string
  expires_in: number
  user: Omit<MockUser, 'password'>
}

/** 内存中的模拟用户数据库 */
const MOCK_USERS: MockUser[] = [
  {
    user_id: 1,
    username: 'admin',
    password: '123456',
    email: 'admin@example.com',
    gender: 0,
    age: 25,
    status: 1,
    created_at: '2024-01-01T00:00:00Z'
  }
]

/**
 * 模拟认证相关 API
 * 后期切换真实后端时，只需将此处替换为 axios/fetch 请求即可
 */
export const mockAuthAPI = {
  /**
   * 用户登录
   * 对应 API: POST /api/v1/auth/login
   * @param username 用户名
   * @param password 密码
   */
  login(username: string, password: string): Promise<LoginResponse> {
    return new Promise((resolve, reject) => {
      // 模拟网络延迟，增强真实感
      setTimeout(() => {
        const user = MOCK_USERS.find(
          (u) => u.username === username && u.password === password
        )
        if (user) {
          const { password: _, ...userWithoutPassword } = user
          resolve({
            access_token: `mock_token_${Date.now()}_${Math.random().toString(36).slice(2)}`,
            token_type: 'bearer',
            expires_in: 3600,
            user: userWithoutPassword
          })
        } else {
          reject({
            code: 'AUTHENTICATION_ERROR',
            message: '用户名或密码错误',
            details: null
          })
        }
      }, 600)
    })
  },

  /**
   * 用户注册
   * 对应 API: POST /api/v1/auth/register
   * @param data 注册信息
   */
  register(data: {
    username: string
    password: string
    email?: string
    gender?: number
    age?: number
  }): Promise<Omit<MockUser, 'password'>> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // 检查用户名是否已存在
        if (MOCK_USERS.find((u) => u.username === data.username)) {
          reject({
            code: 'CONFLICT',
            message: '用户名已被注册',
            details: { field: 'username' }
          })
          return
        }

        // 检查邮箱是否已存在
        if (data.email && MOCK_USERS.find((u) => u.email === data.email)) {
          reject({
            code: 'CONFLICT',
            message: '邮箱已被注册',
            details: { field: 'email' }
          })
          return
        }

        const newUser: MockUser = {
          user_id: MOCK_USERS.length + 1,
          username: data.username,
          password: data.password,
          email: data.email ?? null,
          gender: data.gender ?? 0,
          age: data.age ?? null,
          status: 1,
          created_at: new Date().toISOString()
        }

        MOCK_USERS.push(newUser)

        const { password: _, ...userWithoutPassword } = newUser
        resolve(userWithoutPassword)
      }, 600)
    })
  }
}
