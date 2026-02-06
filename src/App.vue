<template>
  <div class="split-map-container">
    <div class="map-panel">
      <Map label="A*" />
    </div>
    <div class="map-divider"></div>
    <div class="map-panel">
      <Map label="ML Model" />
    </div>
  </div>
</template>

<script setup lang="ts">
import Map from '@/components/Map.vue'
</script>

<style scoped>
.split-map-container {
  display: flex;
  width: 100vw;
  height: 100vh;
}

.map-panel {
  flex: 1;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.map-divider {
  width: 5px;
  background: #fff;
  z-index: 10;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.3);
}
</style>
