const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

async function getWeatherInfo(city) {
  try {
    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await fetch(URL);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const jsonResponse = await response.json();

    return {
      city: jsonResponse.name,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      weather: jsonResponse.weather[0].description,
      windSpeed: jsonResponse.wind.speed,
      country: jsonResponse.sys.country,
    };

  } catch (error) {
    console.log("Weather API Error:", error);
    return null;
  }
}

export default getWeatherInfo;