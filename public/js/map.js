mapboxgl.accessToken = mapToken;

console.log("coordinates:", coordinates);
console.log("isArray:", Array.isArray(coordinates));

const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v12",
  center: coordinates,
  zoom: 9,
});

const marker = new mapboxgl.Marker({ color: "pink" })
  .setLngLat(coordinates)
  .setPopup(
    new mapboxgl.Popup({ offset : 25, })
      .setHTML("<p>Exact location provided after booking</p>")
      .addTo(map),
  )
  .addTo(map);
