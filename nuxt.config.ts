import Aura from '@primeuix/themes/aura';
import {definePreset} from "@primeuix/styled";

const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '#2c92f2',
            100: '#2c92f2',
            200: '#2c92f2',
            300: '#2c92f2',
            400: '#2c92f2',
            500: '#2c92f2',
            600: '#2c92f2',
            700: '#2c92f2',
            800: '#2c92f2',
            900: '#2c92f2',
            950: '#2c92f2'
        }
    }
});

const myPreset = {
    ...Aura,
    semantic: {
        primary: {
            color: "#2c92f2"
        }
    }
}
export default defineNuxtConfig({
    compatibilityDate: '2025-05-15',
    // devServer: {
    //     port: 8080,
    //     host: '0.0.0.0',
    // },
    ssr: false,
    devtools: {enabled: false},
    modules: ['@primevue/nuxt-module', '@pinia/nuxt', '@vite-pwa/nuxt'],
    css: [
        "bootstrap-icons/font/bootstrap-icons.css",
        // 'primevue/resources/themes/lara-light-blue/theme.css',
        "@/assets/scss/main.scss"
    ],
    vite: {
        css: {
            preprocessorOptions: {
                scss: {
                    additionalData: `@use "@/assets/scss/_variables.scss" as *;`
                }
            }
        }
    },
    primevue: {
        components: {
            include: ['Button', 'DataTable', 'Password', 'FloatLabel', 'InputMask', 'Toast', 'Form', 'FormField', 'InputOtp',
                'Avatar']
        },
        directives: {
            include: ['Tooltip'],
        },
        options: {
            unstyled: false,
            theme: {
                preset: MyPreset
            }
        },
    },
    components: [
        {
            path: 'components/Base',
            pathPrefix: false,
        },
    ],
    runtimeConfig: {
        public: {
            isFakeServer: true,
            // baseUrl: 'https://app.karafariniomid.com',
            baseUrl: process.env.VUE_APP_API_URL,
            localBaseUrl: process.env.VUE_APP_API_URL_LOC
        },
    },
    app: {
        head: {
            link: [{ rel: 'manifest', href: '/manifest.webmanifest' }]
        }
    },
    pwa: {
        registerType: 'autoUpdate',
        workbox: {
            navigateFallback: '/offline.html', // fallback for navigation requests
        },// auto updates the service worker
        manifest: {
            name: 'My Awesome App',
            short_name: 'AwesomeApp',
            theme_color: '#ffffff',
            background_color: '#ffffff',
            display: 'standalone',
            orientation: 'portrait',
            icons: [
                {
                    src: '/icons/icon-192x192.png',
                    sizes: '192x192',
                    type: 'image/png'
                },
                {
                    src: '/icons/icon-512x512.png',
                    sizes: '512x512',
                    type: 'image/png'
                }
            ]
        }
    }
})