import {useAuthStore} from "~/stores/auth";

export default defineNuxtRouteMiddleware((to, from) => {

    const auth = useAuthStore();
    if (auth.isTokenExpired()) {
        if (to.path !== '/auth/login' && to.path !== '/auth/signup') {
            return navigateTo('/auth/login');
        }
    }

})