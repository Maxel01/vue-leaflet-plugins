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

Import the component from the dedicated subpath:

```ts
import { LMarkerClusterGroup } from '@maxel01/vue-leaflet-plugins/markercluster'
```

To use the **optional default theme**, also import its stylesheet (skip this if you provide your own custom cluster theme):

```ts
import '@maxel01/vue-leaflet-plugins/markercluster/style.css'
```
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