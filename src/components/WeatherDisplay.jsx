import React from "react";

const WeatherDisplay = ({ weather, unit }) => {
  if (!weather || !weather.main || !weather.weather) {
    return (
      <p className="text-white text-center mt-6">
        Enter a city to view weather 🌤️
      </p>
    );
  }

  const tempUnit = unit === "metric" ? "°C" : "°F";

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 text-center max-w-sm mx-auto">
      <h2 className="text-2xl font-bold mb-2">{weather.name}</h2>
      <p className="text-gray-500 mb-4 capitalize">
        {weather.weather[0].description}
      </p>
      <div className="text-5xl font-semibold mb-4">
        {Math.round(weather.main.temp)} {tempUnit}
      </div>
      <div className="flex justify-around text-gray-700">
        <p>💧 {weather.main.humidity}%</p>
        <p>🌡️ Feels {Math.round(weather.main.feels_like)} {tempUnit}</p>
      </div>
    </div>
  );
};

export default WeatherDisplay;
