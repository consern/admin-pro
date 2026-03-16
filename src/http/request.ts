/*
 * @Author: zls 3292844045@qq.com
 * @Date: 2026-03-16 20:51:18
 * @LastEditors: zls 3292844045@qq.com
 * @LastEditTime: 2026-03-16 22:36:12
 * @FilePath: \admin-pro\src\http\request.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import axios from 'axios';
const service = axios.create({
    baseURL: import.meta.env.VITE_APP_BASE_API,
    timeout: 15000
});

// axios 实例拦截请求
service.interceptors.request.use(config => {
    return config;
}, error => {
    return Promise.reject(error);
});

// axios 实例拦截响应
service.interceptors.response.use(response => {
    return response.data;
}, error => { });

export default service;