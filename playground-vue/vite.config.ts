import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { localPluginAliases } from '../alias.config.ts'

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue(), vueDevTools()],
    css: {
        postcss: {}
    },
    resolve: {
        alias: localPluginAliases
    }
})
