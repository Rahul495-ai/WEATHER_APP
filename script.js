
async function getWeather() {
  const city = document.getElementById("city").value;
  if (!city) return;

  localStorage.setItem("lastCity", city); // Save searched city
  const apiKey = "92c6ee0c5837a83972b04aa0e8d70f13"; 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const weatherInfo = document.getElementById("weather-info");

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherInfo.innerHTML = `<p style="color:red;">${error.message}</p>`;
    weatherInfo.classList.add("show");
  }
}

function displayWeather(data) {
  const weatherInfo = document.getElementById("weather-info");
  const body = document.body;

  const icon = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  const condition = data.weather[0].main.toLowerCase();

  weatherInfo.innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <img src="${iconUrl}" alt="Weather icon">
    <p>🌡 Temperature: ${data.main.temp}°C</p>
    <p>🌥 Weather: ${data.weather[0].description}</p>
    <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
  `;
  weatherInfo.classList.add("show");

  // Reset background classes
  body.classList.remove("clear-sky", "sunset", "stormy", "night");

  // 🌍 Time-based logic
  const currentTime = data.dt; // current time at location (unix seconds)
  const sunrise = data.sys.sunrise;
  const sunset = data.sys.sunset;
  const isDay = currentTime >= sunrise && currentTime < sunset;

  // 🌤️ Apply background based on condition + time
  if (condition.includes("clear")) {
    body.classList.add(isDay ? "clear-sky" : "night");
  } else if (condition.includes("cloud") || condition.includes("rain") || condition.includes("storm")) {
    body.classList.add(isDay ? "stormy" : "night");
  } else if (condition.includes("snow")) {
    body.classList.add(isDay ? "sunset" : "night");
  } else {
    body.classList.add(isDay ? "clear-sky" : "night");
  }
}

function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const apiKey = "92c6ee0c5837a83972b04aa0e8d70f13"; 
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

      const response = await fetch(url);
      const data = await response.json();
      displayWeather(data);
    });
  } else {
    alert("Geolocation not supported in your browser.");
  }
}

// Load last searched city on startup
window.onload = () => {
  const lastCity = localStorage.getItem("lastCity");
  if (lastCity) {
    document.getElementById("city").value = lastCity;
    getWeather();
  }
};


