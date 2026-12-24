---
title: Leaflet.Heat
---

# 🔌Leaflet.Heat

A tiny, simple and fast Leaflet heatmap plugin. Uses simpleheat under the hood, additionally clustering points into a grid for performance.

::: tip Requirements
Install the optional peer dependencies for this plugin:

```bash
pnpm add leaflet.heat simpleheat
```

Then import from the dedicated subpath:

```ts
import { LHeatLayer } from '@maxel01/vue-leaflet-plugins/heat'
```
:::

## 🧩 Available Components

- [`LHeatLayer`](/plugins/leaflet.heat/l-heat-layer)

## 🧪 Playground

<div class="demo">
    <demo-leaflet.heat-index />
</div>

```vue
<!--@include: ../../../playground/app/pages/leaflet.heat/index.vue -->
```