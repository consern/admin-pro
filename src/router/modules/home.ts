import type { RouteRecordRaw } from 'vue-router';

const homeRoute: RouteRecordRaw = {
    path: '/',
    name: 'home',
    component: () => import('@/views/home/index.vue'),
    meta: {},
    children: []
};

export default homeRoute;
