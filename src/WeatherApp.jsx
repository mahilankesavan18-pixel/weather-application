
import { useState, useEffect } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import getWeatherInfo from "./getWeatherInfo";
import Alert from "@mui/material/Alert";
function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [lastUpdated, setLastUpdated] = useState("");
  const [error, setError] = useState(false);
  const updateInfo = async (city) => {
    const result = await getWeatherInfo(city);

    if (result) {
  setWeatherInfo(result);
  setLastUpdated(new Date().toLocaleString());
  setError(false);
} else {
  setError(true);
}
  };

  useEffect(() => {
    updateInfo("Chennai");
  }, []);

  return (
    <div>
      <h1>Weather Application</h1>

      <SearchBox onSearch={updateInfo} />
    {error && (
  <Alert severity="error">
    City Not Found! Please enter a valid city name.
  </Alert>
)}
      {weatherInfo && <InfoBox info={weatherInfo} />}

      {lastUpdated && (
        <p>Last Updated: {lastUpdated}</p>
      )}
    </div>
  );
}

export default WeatherApp;
