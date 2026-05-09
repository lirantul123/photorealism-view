window.addEventListener('DOMContentLoaded', () => {
    console.log("Titan Engine: Iframe Mode Active");

    const updateBtn = document.getElementById('updateMap');
    const mapFrame = document.getElementById('mapFrame');

    updateBtn.addEventListener('click', () => {
        const lat = document.getElementById('lat').value;
        const lon = document.getElementById('lon').value;

        if (lat && lon) {
            const newUrl = `https://www.google.com/maps?q=${lat},${lon}&output=embed`;
            mapFrame.src = newUrl;
            console.log(`Navigating to: ${lat}, ${lon}`);
        } else {
            alert("Please enter both Latitude and Longitude.");
        }
    });
});
