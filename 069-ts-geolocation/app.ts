function getLocation(): void {
    if (!navigator.geolocation) {
        alert('Geolocation is not supported');
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            document.getElementById('lat')!.textContent = pos.coords.latitude.toFixed(6);
            document.getElementById('lng')!.textContent = pos.coords.longitude.toFixed(6);
            document.getElementById('acc')!.textContent = `${pos.coords.accuracy.toFixed(0)}m`;
        },
        (err) => {
            alert(`Error: ${err.message}`);
        }
    );
}
