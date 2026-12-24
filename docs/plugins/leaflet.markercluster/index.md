---
title: Leaflet.MarkerCluster
---

# 🔌 Leaflet.MarkerCluster

Provides Beautiful Animated Marker Clustering functionality for Leaflet, a JS library for interactive maps.

::: tip Requirements
Install the optional peer dependency for this plugin:

```bash
pnpm add leaflet.markercluster
```

Import the component and stylesheet from the dedicated subpath:

```ts
import { LMarkerClusterGroup } from '@maxel01/vue-leaflet-plugins/markercluster'
import '@maxel01/vue-leaflet-plugins/markercluster/style.css'
```

The combined stylesheets `@maxel01/vue-leaflet-plugins/style.css` and `@maxel01/vue-leaflet-plugins/dist/vue-leaflet-plugins.css` remain supported as well.
:::

## 🧩 Available Components

- [`LMarkerClusterGroup`](/plugins/leaflet.markercluster/l-marker-cluster-group)

## 🧪 Playground

<div class="demo">
    <demo-leaflet.markercluster-index />
</div>

```vue
<!--@include: ../../../playground/app/pages/leaflet.markercluster/index.vue -->
```