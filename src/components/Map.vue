<template>
  <div class="map-wrapper">
    <div class="map-label">
      <span class="map-label-text" :class="labelClass">{{ label }}</span>
    </div>
    <div ref="mapContainer" class="map-container"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useMap } from '@/services/map.services'

const props = defineProps<{
  label: string
  initialLocation?: { lon: number; lat: number }
}>()

const emit = defineEmits<{
  (e: 'mapReady', map: any): void
}>()

const mapContainer = ref(null)
const map = ref<any>(null)
const mapService = useMap("pk.eyJ1IjoiYXVndXN0dXM5ODEiLCJhIjoiY21hcTh0MjNoMDZ0MzJscHUwanZzNzYzcCJ9.vU64y3i4UT81nNwBlj_JZA")

const labelClass = computed(() => {
  return props.label === 'A*' ? 'label-astar' : 'label-ml'
})

onMounted(async () => {
    let coords = props.initialLocation

    if (!coords) {
        try {
            const { latitude, longitude } = await mapService.getUserLocation()
            coords = { lon: longitude, lat: latitude }
        } catch (e) {
            console.log(e)
            coords = { lon: -122.4194, lat: 37.7749 } // fallback: SF
        }
    }

    map.value = mapService.initMap(
        mapContainer.value,
        coords
    )
    mapService.addMarker(map, coords)
    emit('mapReady', map.value)
})

defineExpose({ map })
</script>

<style scoped>
.map-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.map-container {
  width: 100%;
  height: 100%;
}

.map-label {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 10px;

  .map-label-text {
    padding: 6px 18px;
    border-radius: 20px;
    font-weight: 700;
    font-size: 14px;
    letter-spacing: 0.5px;
    color: #fff;
    backdrop-filter: blur(6px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  }
}

.label-astar {
  background: rgba(0, 87, 255, 0.85);
}

.label-ml {
  background: rgba(255, 60, 80, 0.85);
}
</style>
