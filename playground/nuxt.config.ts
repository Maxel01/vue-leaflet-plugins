// https://nuxt.com/docs/api/configuration/nuxt-config
import { alias, localPluginAliases } from '../alias.config.ts'

const version: 'local' | 'dist' | 'npm' = 'dist'
const vue_leaflet_plugins = {
    local: localPluginAliases,
    dist: {
        '@maxel01/vue-leaflet-plugins': '@dist/vue-leaflet-plugins',
        ...alias
    },
    npm: {
        '@maxel01/vue-leaflet-plugins': '@maxel01/vue-leaflet-plugins',
        ...alias
    }
}

export default defineNuxtConfig({
    ssr: true,
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    css: ['leaflet/dist/leaflet.css', "@maxel01/vue-leaflet-plugins/dist/vue-leaflet-plugins.css"],
    app: {
        head: {
            link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
        }
    },
    vite: {
        resolve: {
            alias: vue_leaflet_plugins[version]
        }
    }
})
