---
outline: deep
title: Installation
---

# 📦 Installation

```bash
pnpm add @maxel01/vue-leaflet-plugins @maxel01/vue-leaflet leaflet@^2.0.0-beta.1
```

```bash
yarn add @maxel01/vue-leaflet-plugins @maxel01/vue-leaflet leaflet@^2.0.0-beta.1
```

```bash
npm i @maxel01/vue-leaflet-plugins @maxel01/vue-leaflet leaflet@^2.0.0-beta.1
```

## Optional Peer Dependencies

You only need to install the optional peer dependencies for the plugins you actually use:

| Plugin | Subpath Export | Optional Peer Dependencies |
| --- | --- | --- |
| Leaflet.Donut | `@maxel01/vue-leaflet-plugins/donut` | None |
| Leaflet.Heat | `@maxel01/vue-leaflet-plugins/heat` | `leaflet.heat`, `simpleheat` |
| Leaflet.Hotline | `@maxel01/vue-leaflet-plugins/hotline` | None |
| Leaflet.MarkerCluster | `@maxel01/vue-leaflet-plugins/markercluster` | `leaflet.markercluster` |

For example:

```bash
# Leaflet.Heat
pnpm add leaflet.heat simpleheat

# Leaflet.MarkerCluster
pnpm add leaflet.markercluster
```