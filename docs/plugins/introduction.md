---
outline: deep
title: Plugins
---

::: info
If you find any errors, please open an issue on the [GitHub repository](https://github.com/maxel01/vue-leaflet-plugins).
Props and events can be verified by looking at the [plugin components](https://github.com/maxel01/vue-leaflet-plugins/tree/master/src/).
:::

# 🔌 Plugins

The module provides the following plugins. Using the dedicated subpath exports is recommended so only the plugin and its types are loaded; root barrel imports (`@maxel01/vue-leaflet-plugins`) remain supported for backwards compatibility.

| Plugin | Subpath Export | Component | Optional Peer Dependencies | CSS |
| --- | --- | --- | --- | --- |
| [`Leaflet.Donut`](/plugins/leaflet.donut/) | `@maxel01/vue-leaflet-plugins/donut` | `LDonut` | None | None |
| [`Leaflet.Heat`](/plugins/leaflet.heat/) | `@maxel01/vue-leaflet-plugins/heat` | `LHeatLayer` | `leaflet.heat`, `simpleheat` | None |
| [`Leaflet.Hotline`](/plugins/leaflet.hotline/) | `@maxel01/vue-leaflet-plugins/hotline` | `LHotline` | None | None |
| [`Leaflet.MarkerCluster`](/plugins/leaflet.markercluster/) | `@maxel01/vue-leaflet-plugins/markercluster` | `LMarkerClusterGroup` | `leaflet.markercluster` | `@maxel01/vue-leaflet-plugins/markercluster/style.css` |