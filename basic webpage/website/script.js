function trackLocation() {
  const mobile = document.getElementById("mobile").value.trim();

  if (!/^\d{10}$/.test(mobile)) {
    alert("Please enter a valid 10-digit mobile number");
    return;
  }

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;

      document.getElementById("output").innerHTML =
        `Latitude: ${lat}<br>Longitude: ${lon}`;

      // Send to backend
      fetch('http://localhost:3000/save-location', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile, latitude: lat, longitude: lon })
      })
      .then(res => res.json())
      .then(data => alert(data.message))
      .catch(err => alert("Error saving location"));
    }, () => {
      alert("Location access denied.");
    });
  } else {
    alert("Geolocation not supported by your browser.");
  }
}
