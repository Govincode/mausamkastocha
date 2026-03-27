"use strict";

const searchInput = document.getElementById("search");
const searchJsBtn = document.getElementById("search-btn");
const API_KEY = "6a2ef996fc13eabb9c359516d4c05263";

// dynamic elements
const weatherParam = document.getElementById("weather-parameters");
const airQualityMetrics = document.getElementById("air-qualities");
const weather_statusELe = document.getElementById("weather_status");
const tempEle = document.getElementById("temperature");
const locationEle = document.getElementById("city");

//default location and it's weather
window.onload = () => {
  navigator.geolocation.getCurrentPosition(async (position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const data = await weatherData(lon, lat, API_KEY);
    const airData = await AirPollutionData(lon, lat, API_KEY);
    console.log(airData);

    //filtering data from the JSON
    const weather_status = data["weather"][0]["description"];
    const windSpeed = data["wind"]["speed"];
    const humidity = data["main"]["humidity"];
    const pressure = data["main"]["pressure"];
    const visibility = (data["visibility"] / 1000).toFixed(2);
    const sunset = data["sys"]["sunset"];
    const sunrise = data["sys"]["sunrise"];
    const temperature = data["main"]["feels_like"];
    const location = data["name"];
    const co = airData["list"][0]["components"]["co"];
    const pm2_5 = airData["list"][0]["components"]["pm2_5"];
    const nh3 = airData["list"][0]["components"]["nh3"];
    const no = airData["list"][0]["components"]["no"];
    const no2 = airData["list"][0]["components"]["no2"];
    const o3 = airData["list"][0]["components"]["o3"];
    const pm10 = airData["list"][0]["components"]["pm10"];
    const so2 = airData["list"][0]["components"]["so2"];
    const aqi = airData["list"][0]["main"]["aqi"];

    //rendering Elements
    tempEle.textContent = `${temperature}℃`;
    weather_statusELe.textContent = `${weather_status}`;
    locationEle.textContent = location;

    airQualityMetrics.innerHTML = `<div class="air-quality-card">
                  <h4>PM2.5</h4>
                  <h2>${pm2_5}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>PM10</h4>
                  <h2>${pm10}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>SO2</h4>
                  <h2>${so2}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>CO</h4>
                  <h2>${co}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>NO</h4>
                  <h2>${no}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>NO2</h4>
                  <h2>${no2}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>NH3</h4>
                  <h2>${nh3}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>O3</h4>
                  <h2>${o3}</h2>
                </div>`;

    weatherParam.innerHTML = `
            <div class="parameter humidity">
              <h2>Humidity</h2>
              <div class="parameter-logo">
                <img src="assets/weather/humidity.png" alt="humidity" />
                <h4 id="humidity">${humidity}%</h4>
              </div>
            </div>
            <div class="parameter visibility">
              <h2>Visibility</h2>
              <div class="parameter-logo">
                <img src="assets/weather/view.png" alt="visibility" />
                <h4 id="visibility">${visibility}km</h4>
              </div>
            </div>
            <div class="parameter pressure">
              <h2>Pressure</h2>
              <div class="parameter-logo">
                <img src="assets/weather/pressure.png" alt="pressure" />
                <h4 id="pressure">${pressure}hpa</h4>
              </div>
            </div>
            <div class="parameter wind-speed">
              <h2>Wind speed</h2>
              <div class="parameter-logo">
                <img
                  src="assets/weather/wind-speed.png"
                  alt="wind speed"
                  srcset=""
                />
                <h4 id="wind_speed">${windSpeed}m/s</h4>
              </div>
            </div>
    `;
  });
};

//calculate the longitute and latitue
async function CalcLonLat() {
  const searchValue = searchInput.value;

  const response = await fetch(
    `https://api.openweathermap.org/geo/1.0/direct?q=${searchValue}&limit=1&appid=${API_KEY}`,
  );
  const data = await response.json();

  return {
    lon: data[0].lon,
    lat: data[0].lat,
  };
}
//https://api.openweathermap.org/data/2.5/forecast?lat=${latitute}&lon=${longitute}&appid=${key}&units=metric;

//fetch the weather data
async function weatherData(longitute, latitute, key) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${latitute}&lon=${longitute}&appid=${key}&units=metric`,
  );
  if (!response.ok) {
    throw new Error("weather API failed");
  }
  return await response.json();
}

//fetch the air pollutio data
async function AirPollutionData(longitute, latitute, key) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/air_pollution?lat=${latitute}&lon=${longitute}&appid=${key}&units=metric`,
  );
  if (!response.ok) {
    throw new Error("weather API failed");
  }
  return await response.json();
}
searchJsBtn.addEventListener("click", async () => {
  try {
    const coords = await CalcLonLat();

    let data = await weatherData(coords.lon, coords.lat, API_KEY);
    let airData = await AirPollutionData(coords.lon, coords.lat, API_KEY);

    const weather_status = data["weather"][0]["description"];
    const windSpeed = data["wind"]["speed"];
    const humidity = data["main"]["humidity"];
    const pressure = data["main"]["pressure"];
    const visibility = (data["visibility"] / 1000).toFixed(2);
    const sunset = data["sys"]["sunset"];
    const sunrise = data["sys"]["sunrise"];
    const temperature = data["main"]["feels_like"];
    const location = data["name"];

    const co = airData["list"][0]["components"]["co"];
    const pm2_5 = airData["list"][0]["components"]["pm2_5"];
    const nh3 = airData["list"][0]["components"]["nh3"];
    const no = airData["list"][0]["components"]["no"];
    const no2 = airData["list"][0]["components"]["no2"];
    const o3 = airData["list"][0]["components"]["o3"];
    const pm10 = airData["list"][0]["components"]["pm10"];
    const so2 = airData["list"][0]["components"]["so2"];
    const aqi = airData["list"][0]["main"]["aqi"];

    tempEle.textContent = `${temperature}℃`;
    weather_statusELe.textContent = `${weather_status}`;
    locationEle.textContent = location;

    airQualityMetrics.innerHTML = `<div class="air-quality-card">
                  <h4>PM2.5</h4>
                  <h2>${pm2_5}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>PM10</h4>
                  <h2>${pm10}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>SO2</h4>
                  <h2>${so2}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>CO</h4>
                  <h2>${co}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>NO</h4>
                  <h2>${no}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>NO2</h4>
                  <h2>${no2}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>NH3</h4>
                  <h2>${nh3}</h2>
                </div>
                <div class="air-quality-card">
                  <h4>O3</h4>
                  <h2>${o3}</h2>
                </div>`;

    weatherParam.innerHTML = `
            <div class="parameter humidity">
              <h2>Humidity</h2>
              <div class="parameter-logo">
                <img src="assets/weather/humidity.png" alt="humidity" />
                <h4 id="humidity">${humidity}%</h4>
              </div>
            </div>
            <div class="parameter visibility">
              <h2>Visibility</h2>
              <div class="parameter-logo">
                <img src="assets/weather/view.png" alt="visibility" />
                <h4 id="visibility">${visibility}km</h4>
              </div>
            </div>
            <div class="parameter pressure">
              <h2>Pressure</h2>
              <div class="parameter-logo">
                <img src="assets/weather/pressure.png" alt="pressure" />
                <h4 id="pressure">${pressure}hpa</h4>
              </div>
            </div>
            <div class="parameter wind-speed">
              <h2>Wind speed</h2>
              <div class="parameter-logo">
                <img
                  src="assets/weather/wind-speed.png"
                  alt="wind speed"
                  srcset=""
                />
                <h4 id="wind_speed">${windSpeed}m/s</h4>
              </div>
            </div>
    `;
  } catch (error) {
    console.log("Error:", error.message);
  }
});
