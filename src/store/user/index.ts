import { refreshUserInfo, type LoginRequest, userLogin } from '@/api/user';
import pinia from '@/store';
import { defineStore } from 'pinia';

export interface UserState {
    username: string;
    accessToken: string;
    refreshToken?: string;
    roles: string[];
}

export const useUserStoreHook = defineStore('userInfo', {
    state: (): UserState => ({
        username: 'zjt',
        accessToken: '',
        roles: ['common']
    }),
    actions: {
        async storeUserLogin(data: LoginRequest) {
            const res = await userLogin(data);
            this.username = res.username;
            this.accessToken = res.accessToken;
            this.roles = res.roles;

            return res;
        },
        storeRefreshUserInfo() {
            if (this.username === 'zjt' && this.accessToken !== '') {
                refreshUserInfo({
                    accessToken: this.accessToken
                })
                    .then((res) => {
                        this.username = res.username;
                        this.accessToken = res.accessToken;
                        this.roles = res.roles;
                    })
                    .catch(() => {
                        this.accessToken = '';
                    });
            }
        }
    },
    persist: {
        key: 'userInfo',
        storage: localStorage,
        pick: ['accessToken']
    }
});

export function useUserStore() {
    return useUserStoreHook(pinia);
}
