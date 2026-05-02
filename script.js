Cesium.Ion.defaultAccessToken = 'YOUR_CESIUM_IOM_TOKEN';

const categories = {
  "North America": [
    { name: "Las Vegas, USA", lon: -115.172, lat: 36.114, h: 800 },
    { name: "New York, USA", lon: -74.006, lat: 40.712, h: 800 },
    { name: "San Francisco, USA", lon: -122.419, lat: 37.774, h: 800 },
    { name: "Chicago, USA", lon: -87.629, lat: 41.878, h: 800 }
  ],
  "Europe": [
    { name: "Paris, France", lon: 2.294, lat: 48.858, h: 600 },
    { name: "Rome, Italy", lon: 12.492, lat: 41.890, h: 600 },
    { name: "Berlin, Germany", lon: 13.404, lat: 52.520, h: 800 },
    { name: "Barcelona, Spain", lon: 2.173, lat: 41.385, h: 800 },
    { name: "Brussels, Belgium", lon: 4.351, lat: 50.850, h: 700 }
  ],
  "Asia & Oceania": [
    { name: "Tokyo, Japan", lon: 139.767, lat: 35.681, h: 800 },
    { name: "Sydney, Australia", lon: 151.215, lat: -33.856, h: 800 }
  ],
  "South America": [
    { name: "Rio de Janeiro, BR", lon: -43.172, lat: -22.971, h: 1000 }
  ],
  "Natural Areas": [
    { name: "Grand Canyon", lon: -112.112, lat: 36.101, h: 5000 }
  ]
};

const viewer = new Cesium.Viewer('cesiumContainer', {
  terrain: Cesium.Terrain.fromWorldTerrain(),
  baseLayer: Cesium.ImageryLayer.fromWorldImagery({ style: Cesium.IonWorldImageryStyle.AERIAL_WITH_LABELS }),
  animation: false, 
  timeline: false, 
  scene3DOnly: true,
  creditContainer: document.createElement('div')
});

const menuContent = document.getElementById('menu-content');
for (const [region, cities] of Object.entries(categories)) {
  const section = document.createElement('div');
  section.className = 'section-title';
  section.innerText = region;
  menuContent.appendChild(section);

  cities.forEach(loc => {
    const btn = document.createElement('button');
    btn.className = 'loc-btn';
    btn.innerText = loc.name;
    btn.onclick = () => flyTo(loc.lon, loc.lat, loc.h, 0, -25);
    menuContent.appendChild(btn);
  });
}

async function load3D() {
  try {
    const googleTileset = await Cesium.createGooglePhotorealistic3DTileset();
    viewer.scene.primitives.add(googleTileset);
  } catch (e) {
    console.error("3D Tiles failed to load", e);
  }
}
load3D();

function flyTo(lon, lat, height, heading, pitch) {
  viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(lon, lat, height),
    orientation: { 
      heading: Cesium.Math.toRadians(heading), 
      pitch: Cesium.Math.toRadians(pitch) 
    },
    duration: 3
  });
}

function rotate(degrees) {
  viewer.camera.flyTo({
    destination: viewer.camera.position,
    orientation: {
      heading: viewer.camera.heading + Cesium.Math.toRadians(degrees),
      pitch: viewer.camera.pitch,
      roll: viewer.camera.roll
    },
    duration: 0.8
  });
}

function resetNorth() {
  viewer.camera.flyTo({
    destination: viewer.camera.position,
    orientation: {
      heading: 0.0,
      pitch: viewer.camera.pitch,
      roll: 0.0
    },
    duration: 1.2
  });
}

setTimeout(() => flyTo(139.767, 35.681, 1200, 0, -30), 1000);