// @vitest-environment node
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'
import { beforeAll, describe, expect, it } from 'vitest'

const rootDir = fileURLToPath(new URL('../../', import.meta.url))
const distDir = path.join(rootDir, 'dist')

interface PackageExportConditions {
    types?: string
    import?: string
    require?: string
}

interface PackageJson {
    sideEffects?: boolean | string[]
    exports: Record<string, string | PackageExportConditions>
}

const pkg = JSON.parse(readFileSync(path.join(rootDir, 'package.json'), 'utf8')) as PackageJson

const expectedJsExports: Record<string, string[]> = {
    './heat': ['LHeatLayer'],
    './hotline': ['LHotline'],
    './markercluster': ['LMarkerClusterGroup']
}

const expectedCssExports = ['./markercluster/style.css']
const removedExports = ['.', './style.css', './dist/vue-leaflet-plugins.css']

function collectLocalDtsDependencies(entryFile: string, visited = new Set<string>()): string[] {
    const resolved = path.resolve(entryFile)
    if (visited.has(resolved) || !existsSync(resolved)) {
        return []
    }
    visited.add(resolved)

    const content = readFileSync(resolved, 'utf8')
    const results = [resolved]
    const relativeImportRe = /(?:from|import)\s*['"](\.[^'"]+)['"]/g

    for (const match of content.matchAll(relativeImportRe)) {
        const spec = match[1]!
        const base = path.resolve(path.dirname(resolved), spec)
        const candidates = [base, `${base}.d.ts`, path.join(base, 'index.d.ts')]
        const nextFile = candidates.find((candidate) => existsSync(candidate))
        if (nextFile) {
            results.push(...collectLocalDtsDependencies(nextFile, visited))
        }
    }

    return results
}

function listFiles(dir: string): string[] {
    return readdirSync(dir).map((entry) => path.join(dir, entry))
}

describe('package exports and build output', () => {
    beforeAll(async () => {
        if (!existsSync(path.join(distDir, 'leaflet.hotline/index.js'))) {
            await build({
                root: rootDir,
                logLevel: 'silent'
            })
        }
    }, 30_000)

    it('declares only per-plugin JS and CSS subpath exports and marks CSS sideEffects', () => {
        expect(pkg.sideEffects).toEqual(['**/*.css'])

        for (const removed of removedExports) {
            expect(Object.keys(pkg.exports)).not.toContain(removed)
        }

        for (const subpath of Object.keys(expectedJsExports)) {
            expect(pkg.exports).toHaveProperty(subpath)
            const entry = pkg.exports[subpath]
            expect(typeof entry).toBe('object')

            const conditionKeys = Object.keys(entry as PackageExportConditions)
            expect(conditionKeys[0]).toBe('types')
            expect(conditionKeys).toContain('import')
            expect(conditionKeys).toContain('require')
        }

        for (const cssSubpath of expectedCssExports) {
            expect(pkg.exports).toHaveProperty(cssSubpath)
            expect(typeof pkg.exports[cssSubpath]).toBe('string')
        }
    })

    it('ensures every file referenced in package.json#exports exists and is non-empty', () => {
        for (const value of Object.values(pkg.exports)) {
            const targetPaths =
                typeof value === 'string'
                    ? [value]
                    : Object.values(value).filter((v): v is string => typeof v === 'string')

            for (const relPath of targetPaths) {
                const absPath = path.resolve(rootDir, relPath)
                expect(existsSync(absPath), `Expected ${relPath} to exist`).toBe(true)
                expect(
                    statSync(absPath).size,
                    `Expected ${relPath} to be non-empty`
                ).toBeGreaterThan(0)
            }
        }
    })

    it('exports the expected components from each built ESM entrypoint', async () => {
        for (const [subpath, expectedNames] of Object.entries(expectedJsExports)) {
            const entry = pkg.exports[subpath] as PackageExportConditions
            const esmUrl = pathToFileURL(path.resolve(rootDir, entry.import!)).href
            const mod = (await import(esmUrl)) as Record<string, unknown>

            for (const name of expectedNames) {
                expect(
                    mod[name],
                    `Expected ${subpath} (${entry.import}) to export ${name}`
                ).toBeDefined()
            }
        }
    })

    it('keeps hotline declaration graph free of optional peer types', () => {
        const forbiddenPeers = ['leaflet.heat', 'leaflet.markercluster', 'simpleheat']

        const entry = pkg.exports['./hotline'] as PackageExportConditions
        const entryFile = path.resolve(rootDir, entry.types!)
        const files = collectLocalDtsDependencies(entryFile)
        expect(files.length).toBeGreaterThan(0)

        for (const file of files) {
            const content = readFileSync(file, 'utf8')
            for (const peer of forbiddenPeers) {
                expect(
                    content,
                    `Expected ${path.relative(rootDir, file)} not to reference ${peer}`
                ).not.toContain(peer)
            }
        }
    })

    it('keeps peer dependencies externalized and isolates hotline bundle from optional peers', () => {
        const forbiddenPeers = ['leaflet.heat', 'leaflet.markercluster', 'simpleheat']

        const hotlineFiles = listFiles(path.join(distDir, 'leaflet.hotline')).filter(
            (file) => file.endsWith('.js') || file.endsWith('.cjs')
        )
        expect(hotlineFiles.length).toBeGreaterThan(0)

        for (const file of hotlineFiles) {
            const content = readFileSync(file, 'utf8')
            for (const peer of forbiddenPeers) {
                expect(
                    content,
                    `Expected ${path.relative(rootDir, file)} not to reference ${peer}`
                ).not.toContain(peer)
            }
        }

        const heatEsm = listFiles(path.join(distDir, 'leaflet.heat'))
            .filter((file) => file.endsWith('.js'))
            .map((file) => readFileSync(file, 'utf8'))
            .join('\n')
        const heatCjs = listFiles(path.join(distDir, 'leaflet.heat'))
            .filter((file) => file.endsWith('.cjs'))
            .map((file) => readFileSync(file, 'utf8'))
            .join('\n')

        expect(heatEsm).toContain('from "leaflet.heat"')
        expect(heatCjs).toContain('require("leaflet.heat")')

        const clusterEsm = listFiles(path.join(distDir, 'leaflet.markercluster'))
            .filter((file) => file.endsWith('.js'))
            .map((file) => readFileSync(file, 'utf8'))
            .join('\n')
        const clusterCjs = listFiles(path.join(distDir, 'leaflet.markercluster'))
            .filter((file) => file.endsWith('.cjs'))
            .map((file) => readFileSync(file, 'utf8'))
            .join('\n')

        expect(clusterEsm).toContain('from "leaflet.markercluster"')
        expect(clusterCjs).toContain('require("leaflet.markercluster")')

        const allJsFiles = [
            ...listFiles(path.join(distDir, 'leaflet.heat')),
            ...listFiles(path.join(distDir, 'leaflet.hotline')),
            ...listFiles(path.join(distDir, 'leaflet.markercluster'))
        ].filter((file) => file.endsWith('.js'))

        const allEsm = allJsFiles.map((file) => readFileSync(file, 'utf8')).join('\n')
        expect(allEsm).toContain('from "vue"')
        expect(allEsm).toContain('from "@maxel01/vue-leaflet"')
        expect(allEsm).not.toContain('__vite-optional-peer-dep')
    })

    it('emits isolated markercluster CSS and omits removed barrel/combined bundle artifacts', () => {
        const css = readFileSync(path.join(distDir, 'leaflet.markercluster/style.css'), 'utf8')
        expect(css).toContain('.marker-cluster')

        for (const removedArtifact of [
            'plugins.js',
            'plugins.cjs',
            'plugins.d.ts',
            'vue-leaflet-plugins.css',
            'leaflet.markercluster/style.js',
            'leaflet.markercluster/style.cjs'
        ]) {
            expect(
                existsSync(path.join(distDir, removedArtifact)),
                `Expected ${removedArtifact} not to exist`
            ).toBe(false)
        }
    })
})
