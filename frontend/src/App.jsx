import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = () => {
    if (!city) {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    axios
      .get(`http://localhost:5000/home/${city}`)
      .then((res) => {
        setWeather(res.data);
        setError("");
      })
      .catch(() => {
        setError("City not found");
        setWeather(null);
      });
  };

  return (
    <div className="app-container">
      <h1>🌌 Weather Search</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div
          className={`weather-card ${
            weather.temperature > 25 ? "hot" : "cold"
          }`}
        >
          <p><strong>ID:</strong> {weather.id}</p>
          <p><strong>City:</strong> {weather.city}</p>
          <p><strong>Weather:</strong> {weather.weather}</p>
          <p><strong>Temperature:</strong> {weather.temperature} °C</p>
        </div>
      )}
    </div>
  );
}

export default App;
