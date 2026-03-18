import { post } from '@/http/request';

export interface LoginRequest {
    username: string;
    password: string;
}

export interface RefreshUserInfoRequest {
    accessToken: string;
}

export interface LoginResponse {
    username: string;
    roles: string[];
    accessToken: string;
}

export function userLogin(data?: LoginRequest): Promise<LoginResponse> {
    return post<LoginResponse, LoginRequest | undefined>({}, '/login', data);
}

export function refreshUserInfo(data?: RefreshUserInfoRequest): Promise<LoginResponse> {
    return post<LoginResponse, RefreshUserInfoRequest | undefined>({}, '/getUserInfo', data);
}
