import { fileURLToPath, URL } from 'node:url'

const srcDir = fileURLToPath(new URL('./src', import.meta.url))

export const alias: Record<string, string> = {
    '@/playground': fileURLToPath(new URL('./playground', import.meta.url)),
    '@': srcDir
}

export const localPluginAliases = [
    {
        find: /^@maxel01\/vue-leaflet-plugins\/([a-z0-9-]+)\/style\.css$/,
        replacement: `${srcDir}/leaflet.$1/style.css`
    },
    {
        find: /^@maxel01\/vue-leaflet-plugins\/([a-z0-9-]+)$/,
        replacement: `${srcDir}/leaflet.$1/index.ts`
    },
    ...Object.entries(alias).map(([find, replacement]) => ({ find, replacement }))
]
