import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { RouteRecordRaw, createRouter, createWebHashHistory } from 'vue-router';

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

router.beforeEach((_to, _from, next) => {
    NProgress.start();
    next();
});

router.afterEach(() => {
    NProgress.done();
});

export default router;
