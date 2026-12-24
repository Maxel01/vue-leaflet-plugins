---
outline: deep
title: Usage
---

# 🧑‍💻 Usage

**Vue Leaflet Plugins** is a module that provides a set of components to extend [Vue Leaflet](https://www.npmjs.com/package/@maxel01/vue-leaflet) with Leaflet v2 plugins in Vue 3.

## Importing Plugins

Import each plugin from its dedicated subpath export so your bundler and TypeScript only pull in the plugin, types, and optional peer dependencies you use:

```ts
import { LHeatLayer } from '@maxel01/vue-leaflet-plugins/heat'
import { LHotline } from '@maxel01/vue-leaflet-plugins/hotline'
import { LMarkerClusterGroup } from '@maxel01/vue-leaflet-plugins/markercluster'
// Optional default theme (omit if you provide your own custom styles)
import '@maxel01/vue-leaflet-plugins/markercluster/style.css'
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

