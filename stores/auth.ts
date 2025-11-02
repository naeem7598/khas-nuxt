import {defineStore} from "pinia";
import {jwtDecode} from "jwt-decode";
import type {LocalStorageRepo} from "~/core/domain/repository/tools/LocalStorageRepo";


interface JwtPayload {
    exp: number;

    [key: string]: any
}

export const useAuthStore = defineStore("auth", {
    state: () => ({
        token: null as string | null,
        logoutTimer: null as ReturnType<typeof setTimeout> | null,
    }),
    actions: {
        init() {
            // const storage = localStorage;
            const storedToken = localStorage.getItem('token');
            if (storedToken) {
                this.token = storedToken;
                this.scheduleLogout();
            }
        },
        setToken(token: string) {
            // const storage = useNuxtApp().$localStorage as LocalStorageRepo;
            this.token = token;
            localStorage.setItem('token', token);
            this.scheduleLogout();
        },
        scheduleLogout() {
            if (this.logoutTimer) {
                clearTimeout(this.logoutTimer);
            }
            if (!this.token) {
                this.logout();
                return;
            }
            try {
                const payload = jwtDecode<JwtPayload>(this.token);
                if (!payload.exp) {
                    this.logout();
                    return;
                }
                const now = Math.floor(Date.now() / 1000);
                const msUnitExpiry = (payload.exp - now) * 1000;
                if (msUnitExpiry > 0) {
                    this.logoutTimer = setTimeout(() => {
                        this.logout();
                    }, msUnitExpiry);
                } else {
                    this.logout();
                }
            } catch {
                this.logout();
            }


        },
        logout() {
            // const storage = useNuxtApp().$localStorage as LocalStorageRepo;
            this.token = null;
            localStorage.clear();
            navigateTo('/auth/login');
        },
        isTokenExpired(): boolean {
            if (!this.token) return true;
            try {
                const payload = jwtDecode<JwtPayload>(this.token);
                return payload.exp < Math.floor(Date.now() / 1000);
            } catch {
                return true;
            }
        }
    }
})