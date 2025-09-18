import React, { useState, useEffect } from "react";
import "./LiveLocationMap.css";

const LiveLocationMap = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [searchCity, setSearchCity] = useState("");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;

      const geoRes = await fetch(
        `https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}&key=a6583b7504bb4edfa33684da34b7dcc7 `
      );
      const geoData = await geoRes.json();
      const name = geoData.results[0].components.city || geoData.results[0].components.town;
      setCity(name);

      fetchWeather(name);
    });
  }, []);

  const fetchWeather = async (name) => {
    try {
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${name}&units=metric&appid=2206544cf932d55c89f78ec42347edcd&units=metric`
      );
      const weatherData = await weatherRes.json();
      setWeather(weatherData);
    } catch (err) {
      console.error("Error fetching weather:", err);
      setWeather(null);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchCity.trim() !== "") {
      setCity(searchCity);
      fetchWeather(searchCity);
      setSearchCity("");
    }
  };

  return (
    <div className="live-location-container">
      <h2>Your Location: {city || "Loading..."}</h2>

      <form className="live-location-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search City..."
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {weather && (
        <div className="weather-info">
          <p>Temperature: {weather.main.temp} °C</p>
          <p>Weather: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
};

export default LiveLocationMap;
