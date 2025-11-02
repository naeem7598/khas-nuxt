import getTools from './provide/tools'

export default defineNuxtPlugin((nuxtApp) => {

    const instances = getTools();

    for (const [key, value] of Object.entries(instances)) {
        nuxtApp.vueApp.provide(key, value);
    }
});