import {defineStore} from "pinia";

export const LoadingStore = defineStore('loading', {
    state: () => ({
        isLoading: false,
    }),
    actions: {
        setLoadingShow() {
            this.isLoading = true;
        },

        setLoadingHide() {
            this.isLoading = false;
        },

        showLoading() {
            return this.isLoading;
        }
    }
})