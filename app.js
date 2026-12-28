const form = document.getElementById("weathe-form");
const locationInput = document.getElementById("location");
const statusText = document.getElementById("weather-status");
const cityNameEl = document.getElementById("city-name");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const percipittationEl =  document.getElementById("perciptation");
const windEl = document.getElementById("wind");
async function getCorrdinates(city) {
const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
const response = await fetch(url);
if (!response.ok ) {
    throw new Error ("Could not look up that location")
}
const data = await response.json ();
if (!data.results ||)
}
