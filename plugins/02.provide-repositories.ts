import getRepositories from './provide/repositories'
export default defineNuxtPlugin((nuxtApp) => {
    const config = useRuntimeConfig()
    const isFakeServer = config.public.isFakeServer;

    const instances = getRepositories();

    for(const [key, value] of Object.entries(instances) ) {
        nuxtApp.vueApp.provide(key, value);
    }
})