# Photorealism View 🌍

A sleek, high-performance 3D geospatial explorer powered by **CesiumJS** and **Google Photorealistic 3D Tiles**. This project allows users to navigate a 3D representation of Earth with a focus on urban architecture and natural wonders using a modern "Radar Green" interface.

## 🚀 Live Demo
Once hosted on GitHub Pages, you can view the project here:  
`https://lirantul123.github.io/photorealism-view/`

## 🛠️ Tech Stack
- **Engine:** [CesiumJS](https://cesium.com/platform/cesiumjs/)
- **Data:** Google Photorealistic 3D Tiles via Cesium Ion.
- **Frontend:** HTML5, CSS3 (Custom Variables), JavaScript (ES6+).

## 🔑 The Cesium Ion Token
This project requires a **Cesium Ion Access Token** to load the 3D buildings and terrain. 

### How to use your token:
1.  **Get a Token:** Sign up for a free account at [cesium.com/ion](https://cesium.com/ion/).
2.  **Access Tokens:** Go to the "Access Tokens" tab in your dashboard.
3.  **Apply to Code:** Open `index.html` and locate the following line inside the `<script>` tag:
    
```javascript
    Cesium.Ion.defaultAccessToken = 'YOUR_TOKEN_HERE';
    ```
4.  **Replace:** Paste your token between the single quotes.

> **Note:** The current token included is for demonstration purposes. For high-traffic production use, it is recommended to use your own personal token.

## 📁 Project Structure
*   `index.html`: Contains the Cesium viewer initialization, flight logic, and dynamic menu generation.
*   `style.css`: Contains the "Radar Green" theme, layout positioning, and UI animations.
*   `README.md`: Project documentation and setup guide.

## 🕹️ How to Use
1.  **Fly to Locations:** Click any city name (e.g., Tokyo, Paris, New York) in the side menu. The camera will initiate a smooth flight sequence to that coordinate.
2.  **3D Interaction:** 
    *   **Left Click + Drag:** Pan across the map.
    *   **Right Click + Drag / Scroll:** Zoom in and out.
    *   **Middle Mouse / CTRL + Drag:** Tilt and rotate the camera to view 3D buildings.
3.  **Themes:** To switch from **Green** to **Blue**, open `style.css` and change the `--accent` variable to `#30b1ff`.

## 🤝 Contributing
Feel free to fork this project and add your own favorite locations to the `categories` object in `index.html`!