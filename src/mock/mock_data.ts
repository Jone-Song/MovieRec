/**
 * 模拟数据层
 * 当前使用本地 mock 数据模拟后端接口，后期联调时只需替换此处的 API 实现即可
 * 接口定义遵循 API.md 中的规范
 */

// ==================== 电影相关类型 ====================

export interface MockMovie {
  movie_id: number
  title: string
  title_original: string
  genres: string
  year: number
  poster_url: string
  bayes_avg_rating: number
  rating_count: number
  backdrop_url: string
}

// ==================== 用户相关类型 ====================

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

// ==================== 模拟电影数据 ====================

/** 内存中的模拟电影数据库
 * 数据来源于 script/movies.csv（MovieLens 数据集）
 * 海报 URL 来自 TMDB
 */
const MOCK_MOVIES: MockMovie[] = [
  // ====== 分类 1: RECOMMENDED MOVIES FOR YOU ======
  {
    movie_id: 1,
    title: 'Toy Story',
    title_original: 'Toy Story (1995)',
    genres: 'Adventure|Animation|Children|Comedy|Fantasy',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.92,
    rating_count: 215
  },
  {
    movie_id: 6,
    title: 'Heat',
    title_original: 'Heat (1995)',
    genres: 'Action|Crime|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/e09dLw1Ljtccd2P4NsuUvVtS5du.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.95,
    rating_count: 102
  },
  {
    movie_id: 10,
    title: 'GoldenEye',
    title_original: 'GoldenEye (1995)',
    genres: 'Action|Adventure|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/z0ljRnNxIO7CRBhLEO0DvLgAFPR.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.50,
    rating_count: 132
  },
  {
    movie_id: 11,
    title: 'American President',
    title_original: 'American President, The (1995)',
    genres: 'Comedy|Drama|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/yObOAYFIHXHkFPQ3jhgkN2ezaD.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.67,
    rating_count: 70
  },
  {
    movie_id: 16,
    title: 'Casino',
    title_original: 'Casino (1995)',
    genres: 'Crime|Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/gziIkUSnYuj9ChCi8qOu2ZunpSC.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.93,
    rating_count: 82
  },
  // ====== 分类 2: GREATEST OF ALL TIME ======
  {
    movie_id: 17,
    title: 'Sense and Sensibility',
    title_original: 'Sense and Sensibility (1995)',
    genres: 'Drama|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/cBK2yL3HqhFvIVd7lLtazWlRZPR.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.78,
    rating_count: 67
  },
  {
    movie_id: 18,
    title: 'Four Rooms',
    title_original: 'Four Rooms (1995)',
    genres: 'Comedy',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/75aHn1NOYXh4M7L5shoeQ6NGykP.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.70,
    rating_count: 20
  },
  {
    movie_id: 21,
    title: 'Get Shorty',
    title_original: 'Get Shorty (1995)',
    genres: 'Comedy|Crime|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/r82SdPhg4fnIcLt0ogIjQxqjdcO.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.49,
    rating_count: 89
  },
  {
    movie_id: 25,
    title: 'Leaving Las Vegas',
    title_original: 'Leaving Las Vegas (1995)',
    genres: 'Drama|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/wTrFpGe3U65kXTldIUxuM2hmOAK.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.63,
    rating_count: 48
  },
  {
    movie_id: 32,
    title: 'Twelve Monkeys',
    title_original: 'Twelve Monkeys (1995)',
    genres: 'Mystery|Sci-Fi|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/gt3iyguaCIw8DpQZI1LIN5TohM2.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.98,
    rating_count: 118
  },
  // ====== 分类 3: RECENT RELEASE ======
  {
    movie_id: 34,
    title: 'Babe',
    title_original: 'Babe (1995)',
    genres: 'Children|Comedy|Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/zKuQMtnbVTz9DsOnOJmlW71v4qH.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.65,
    rating_count: 128
  },
  {
    movie_id: 36,
    title: 'Dead Man Walking',
    title_original: 'Dead Man Walking (1995)',
    genres: 'Drama',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/eShxyjhWoFl3BwsuEmVsr4nLaMZ.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.84,
    rating_count: 67
  },
  {
    movie_id: 39,
    title: 'Clueless',
    title_original: 'Clueless (1995)',
    genres: 'Comedy|Romance',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/8AwVTcgpTnmeOs4TdTWqcFDXEsA.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.29,
    rating_count: 104
  },
  {
    movie_id: 41,
    title: 'Richard III',
    title_original: 'Richard III (1995)',
    genres: 'Drama|War',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/cBg1AMH1ucPsDlNMfcHlrreQXQX.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.70,
    rating_count: 20
  },
  {
    movie_id: 47,
    title: 'Seven',
    title_original: 'Seven (a.k.a. Se7en) (1995)',
    genres: 'Crime|Mystery|Thriller',
    year: 1995,
    poster_url: 'https://image.tmdb.org/t/p/w500/191nKfP0ehp3uIvWqgPbFmI4lv9.jpg',
    backdrop_url: 'https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg',
    bayes_avg_rating: 3.98,
    rating_count: 134
  },
  // ====== 分类 4: TRENDING NOW（已删除）======
]

/**
 * 按分类切分电影数据
 */
const MOVIE_SECTIONS = [
  {
    id: 'recommended',
    title: { main: 'RECOMMENDED MOVIES', sub: 'FOR YOU' },
    movies: MOCK_MOVIES.slice(0, 5)
  },
  {
    id: 'goat',
    title: { main: 'GREATEST OF ALL TIME', sub: 'GOAT' },
    movies: MOCK_MOVIES.slice(5, 10)
  },
  {
    id: 'new',
    title: { main: 'RECENT RELEASE', sub: 'NEW' },
    movies: MOCK_MOVIES.slice(10, 15)
  }
]

/**
 * 模拟电影相关 API
 * 后期切换真实后端时，只需将此处替换为 axios/fetch 请求即可
 */
export const mockMovieAPI = {
  /**
   * 获取推荐电影列表
   * 对应 API: GET /api/v1/movies/recommended
   * @param limit 返回数量限制，默认 8
   */
  getRecommended(limit: number = 8): Promise<MockMovie[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_MOVIES.slice(0, limit))
      }, 400)
    })
  },

  /**
   * 获取电影详情
   * 对应 API: GET /api/v1/movies/:id
   * @param movieId 电影ID
   */
  getMovieById(movieId: number): Promise<MockMovie | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const movie = MOCK_MOVIES.find((m) => m.movie_id === movieId) ?? null
        resolve(movie)
      }, 300)
    })
  },

  /**
   * 获取首页分类电影区块数据
   * 对应 API: GET /api/v1/movies/sections
   */
  getMovieSections(): Promise<typeof MOVIE_SECTIONS> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOVIE_SECTIONS)
      }, 500)
    })
  }
}
