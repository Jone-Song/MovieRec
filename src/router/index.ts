import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/auth/LoginView.vue'
import RegisterView from '@/views/auth/RegisterView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { title: '登录', public: true }
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView,
      meta: { title: '注册', public: true }
    },
    {
      path: '/home',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: { title: '首页', requiresAuth: true }
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('@/views/ProfileView.vue'),
      meta: { title: '个人资料', requiresAuth: true }
    },
    {
      path: '/explore',
      name: 'explore',
      component: () => import('@/views/explore/ExploreView.vue'),
      meta: { title: 'Explore', requiresAuth: true }
    },
    {
      path: '/explore/for-you',
      name: 'for-you',
      component: () => import('@/views/explore/ForYouView.vue'),
      meta: { title: 'FOR YOU', requiresAuth: true }
    },
    {
      path: '/explore/goat',
      name: 'goat',
      component: () => import('@/views/explore/GoatView.vue'),
      meta: { title: 'GOAT', requiresAuth: true }
    },
    {
      path: '/explore/new',
      name: 'new',
      component: () => import('@/views/explore/NewView.vue'),
      meta: { title: 'NEW', requiresAuth: true }
    },
    {
      path: '/movies/:movie_id',
      name: 'movie-detail',
      component: () => import('@/views/MovieDetailView.vue'),
      meta: { title: 'Movie Detail', requiresAuth: true }
    }
  ]
})

/**
 * 全局路由守卫
 * 未登录用户访问需要认证的页面时，自动重定向到登录页
 */
router.beforeEach((to) => {
  const token = localStorage.getItem('access_token')
  const isLoggedIn = !!token

  if (to.meta.requiresAuth && !isLoggedIn) {
    return '/login'
  }
  if ((to.path === '/login' || to.path === '/register') && isLoggedIn) {
    // 已登录用户访问登录/注册页，自动跳转到首页
    return '/home'
  }
})

export default router
