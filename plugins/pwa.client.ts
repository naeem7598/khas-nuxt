import {useRegisterSW} from "virtual:pwa-register/vue";

export default defineNuxtPlugin(() => {
    const { needRefresh, updateServiceWorker } = useRegisterSW();

    watch(needRefresh, (val) => {
        if (val) {
            if (confirm('New version available! Reload?')) {
                updateServiceWorker()
            }
        }
    })
})