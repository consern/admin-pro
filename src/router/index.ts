import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { RouteRecordRaw, createRouter, createWebHashHistory } from 'vue-router';

import { useUserStore } from '@/store/user';

export const aboutRouter: RouteRecordRaw = {
  path: '/about',
  name: 'about',
  component: () => import('@/views/about/index.vue'),
  meta: {},
  children: []
};

const modules = import.meta.glob<{ default: RouteRecordRaw }>('./modules/*.ts', { eager: true });
const routes: Array<RouteRecordRaw> = [];

Object.keys(modules).forEach((key) => {
  routes.push(modules[key].default);
});

routes.push(aboutRouter);

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

function getPersistedAccessToken() {
  // pinia 持久化后，登录信息实际保存在 localStorage 的 userInfo 里
  const rawUserInfo = localStorage.getItem('userInfo');

  if (!rawUserInfo) return '';

  try {
    const userInfo = JSON.parse(rawUserInfo) as { accessToken?: string };
    return userInfo.accessToken ?? '';
  } catch {
    return '';
  }
}

const noStatusPage = ['/login', '/about'];
router.beforeEach((_to, _from, next) => {
  NProgress.start();
  const userStore = useUserStore();
  const persistedAccessToken = getPersistedAccessToken();

  // 如果本地存储已经被手动清空，顺带把当前页面里残留的内存登录态也清掉
  if (!persistedAccessToken && userStore.accessToken) {
    userStore.$reset();
  }

  const userIsLogin = Boolean(persistedAccessToken);

  if (userIsLogin && _to.path === '/login') {
    next('/');
  } else if (userIsLogin || noStatusPage.includes(_to.path)) {
    next();
  } else next('/login');
});

router.afterEach(() => {
  NProgress.done();
});

export default router;
