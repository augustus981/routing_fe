import mapboxgl from 'mapbox-gl'

export const useMap = (
    accessToken: string
) => {

    const initMap = (
        container: any,
        initLocation: { lon: number, lat: number }
    ) => {
        const map = new mapboxgl.Map({
            accessToken: accessToken,
            container: container,
            style: 'mapbox://styles/mapbox/standard',
            center: initLocation,
            zoom: 15,
        });

        return map;
    }

    const getUserLocation = (): Promise<GeolocationCoordinates> => {
        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
                (pos) => resolve(pos.coords),
                (err) => reject(err)
            )
        })
    }

    const addMarker = (
        map: any,
        location: {
            lon: number,
            lat: number
        }
    ) => {
        new mapboxgl.Marker()
            .setLngLat(location)
            .addTo(map.value)
    }

    return {
        addMarker,
        initMap,
        getUserLocation,
    }
}
