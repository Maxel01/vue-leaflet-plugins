import { fileURLToPath, URL } from 'node:url'

const srcDir = fileURLToPath(new URL('./src', import.meta.url))
const distCss = fileURLToPath(new URL('./dist/vue-leaflet-plugins.css', import.meta.url))

export const alias: Record<string, string> = {
    '@/playground': fileURLToPath(new URL('./playground', import.meta.url)),
    '@': srcDir
}

export const localPluginAliases = [
    {
        find: /^@maxel01\/vue-leaflet-plugins\/(?:markercluster\/style|style|dist\/vue-leaflet-plugins)\.css$/,
        replacement: distCss
    },
    {
        find: /^@maxel01\/vue-leaflet-plugins\/([a-z0-9-]+)$/,
        replacement: `${srcDir}/leaflet.$1/index.ts`
    },
    {
        find: /^@maxel01\/vue-leaflet-plugins$/,
        replacement: `${srcDir}/plugins.ts`
    },
    ...Object.entries(alias).map(([find, replacement]) => ({ find, replacement }))
]
