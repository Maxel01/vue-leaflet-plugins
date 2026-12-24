---
outline: deep
title: Usage
---

# 🧑‍💻 Usage

**Vue Leaflet Plugins** is a module that provides a set of components to extend [Vue Leaflet](https://www.npmjs.com/package/@maxel01/vue-leaflet) with Leaflet v2 plugins in Vue 3.

## Importing Plugins

It is recommended to import each plugin from its dedicated subpath export so your bundler and TypeScript only pull in the plugin and types you use (without needing optional peer dependencies for other plugins):

```ts
import { LDonut } from '@maxel01/vue-leaflet-plugins/donut'
import { LHeatLayer } from '@maxel01/vue-leaflet-plugins/heat'
import { LHotline } from '@maxel01/vue-leaflet-plugins/hotline'
import { LMarkerClusterGroup } from '@maxel01/vue-leaflet-plugins/markercluster'
import '@maxel01/vue-leaflet-plugins/markercluster/style.css'
```

Root barrel imports remain supported for backwards compatibility when the optional peer dependencies are installed:

```ts
import { LHotline } from '@maxel01/vue-leaflet-plugins'
```

## Basic Example

Here is a basic example of how to use the `LMap` and `LTileLayer` components along with a plugin component from `Leaflet.hotline` to display a map:

```vue{3,13-22}
<!--@include: ../../playground/app/pages/leaflet.hotline/hotline.vue -->
```

And here is how it should look:

<div class="demo">
    <demo-leaflet.hotline-hotline />
</div>

