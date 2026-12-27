import Card from "@mui/material/Card";
import { useState } from "react";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import Button from "@mui/material/Button";

function InfoBox({ info }) {
  const [isFahrenheit, setIsFahrenheit] = useState(false);

  const convertTemp = (temp) =>
    isFahrenheit ? (temp * 9) / 5 + 32 : temp;

  const tempColor =
    info.temp > 30 ? "red" : info.temp < 10 ? "blue" : "black";

  const weatherIcon =
    info.temp <= 0 ? (
      <AcUnitIcon />
    ) : info.weather.includes("clear") ? (
      <WbSunnyIcon />
    ) : info.weather.includes("snow") ? (
      <AcUnitIcon />
    ) : info.weather.includes("thunder") ? (
      <ThunderstormIcon />
    ) : null;

  return (
    <Card
      sx={{
        maxWidth: 345,
        margin: "20px auto",
        background: info.temp <= 0 ? "#dff6ff" : "white",
      }}
    >
      <CardMedia
        component="img"
        height="140"
        image="https://images.unsplash.com/photo-1534088568595-a066f410bcda"
        alt="Weather"
      />

      <CardContent>
        <Typography variant="h5">
          {info.city}, {info.country}
        </Typography>

        {weatherIcon}

        <Typography variant="h3" sx={{ color: tempColor }}>
          {convertTemp(info.temp).toFixed(1)}°{isFahrenheit ? "F" : "C"}
        </Typography>

        <Typography>
          Weather: {info.weather}
        </Typography>

        <Typography>
          Minimum: {convertTemp(info.tempMin).toFixed(1)}°{isFahrenheit ? "F" : "C"}
        </Typography>

        <Typography>
          Maximum: {convertTemp(info.tempMax).toFixed(1)}°{isFahrenheit ? "F" : "C"}
        </Typography>

        <Typography>
          Humidity: {info.humidity}%
        </Typography>

        
         <Typography>
  Wind Speed: {info.windSpeed} m/s
</Typography>
    
        <Button
  variant="contained"
  onClick={() => setIsFahrenheit(!isFahrenheit)}
>
  Switch to {isFahrenheit ? "Celsius" : "Fahrenheit"}
</Button>
      </CardContent>
    </Card>
  );
}

export default InfoBox;
