import axios, { AxiosError, AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios';
import { ElMessage } from 'element-plus';
import { getMessageInfo } from './status';

interface BaseResponse<T = unknown> {
    code: number | string;
    data: T;
    message: string;
    status: number | string;
}

const service = axios.create({
    baseURL: import.meta.env.VITE_APP_API_BASEURL || import.meta.env.VITE_APP_BASEURL,
    timeout: 15000
});

service.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => config,
    (error: AxiosError) => Promise.reject(error)
);

service.interceptors.response.use(
    (response) => response,
    (error: AxiosError<BaseResponse>) => {
        const { response } = error;

        if (response) {
            ElMessage({
                message: getMessageInfo(response.status),
                type: 'error'
            });

            return Promise.reject(response.data);
        }

        ElMessage({
            message: 'Network error, please check your connection and try again.',
            type: 'error'
        });

        return Promise.reject(error);
    }
);

const requestInterface = async <T = unknown>(config: AxiosRequestConfig): Promise<T> => {
    const response = await service.request<BaseResponse<T>>(config);
    const result = response.data;

    if (Number(result.code) !== 0) {
        ElMessage({
            message: result.message || 'Request failed.',
            type: 'error'
        });

        return Promise.reject(result.message);
    }

    return result.data;
};

export function get<T = unknown, U = unknown>(config: AxiosRequestConfig, url: string, params?: U): Promise<T> {
    return requestInterface({ ...config, url, method: 'GET', params });
}

export function post<T = unknown, U = unknown>(config: AxiosRequestConfig, url: string, data: U): Promise<T> {
    return requestInterface({ ...config, url, method: 'POST', data });
}

export function put<T = unknown, U = unknown>(config: AxiosRequestConfig, url: string, params: U): Promise<T> {
    return requestInterface({ ...config, url, method: 'PUT', params });
}

export function del<T = unknown, U = unknown>(config: AxiosRequestConfig, url: string, data: U): Promise<T> {
    return requestInterface({ ...config, url, method: 'DELETE', data });
}

export default service;
