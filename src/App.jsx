import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";
import { UnitProvider, useUnit } from "./context/UnitContext";
import "./index.css";

const API_KEY = "918c32587fca18743b32230bf3cc7d8c"; // 🔑 Replace with your OpenWeatherMap API key
// const API_KEY = "";
const WeatherApp = () => {
  const { unit, toggleUnit } = useUnit();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch weather by city
const fetchWeather = async (city) => {
  setLoading(true);
  setError("");

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`
    );
    const data = await res.json();
    console.log("API Response:", data); // helpful for debugging

    if (data.cod !== 200) throw new Error(data.message);

    setWeather(data);
  } catch (err) {
    setError(err.message);
    setWeather(null);
  } finally {
    setLoading(false);
  }
};


  // Auto-detect location (Bonus 🌍)
  useEffect(() => {
    const getLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const { latitude, longitude } = pos.coords;
            setLoading(true);
            try {
              const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=${unit}`
              );
              const data = await res.json();
              setWeather(data);
            } catch {
              setError("Failed to fetch location weather");
            } finally {
              setLoading(false);
            }
          },
          () => setError("Location access denied")
        );
      } else {
        setError("Geolocation not supported");
      }
    };

    getLocation();
  }, [unit]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-200 to-blue-500 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-white mb-6">🌤️ Weather App</h1>

      <button
        onClick={toggleUnit}
        className="mb-4 bg-white text-blue-600 px-4 py-2 rounded-md shadow hover:bg-gray-100"
      >
        Switch to {unit === "metric" ? "Fahrenheit (°F)" : "Celsius (°C)"}
      </button>

      <SearchBar onSearch={fetchWeather} />

      {loading && (
        <div className="text-white font-semibold animate-pulse mt-6">
          Loading weather...
        </div>
      )}

      {error && <p className="text-red-200 font-semibold mt-4">{error}</p>}

      {!loading && !error && <WeatherDisplay weather={weather} unit={unit} />}
    </div>
  );
};

const App = () => (
  <UnitProvider>
    <WeatherApp />
  </UnitProvider>
);

export default App;
