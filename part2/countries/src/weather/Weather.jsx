import axios from "axios";
import { useEffect, useState } from "react";

const WEATHER_UNIT = "metric";
const WEATHER_UNIT_MAP = {
  metric: {
    temp: "Celsius",
    feels_like: "Celsius",
    humidity: "%",
    visibility: "m",
    speed: "meter/sec",
  },
};

const WeatherIcon = ({ iconCode }) => {
  if (!iconCode) {
    return (
      <div>
        <p>Loading image…</p>
      </div>
    );
  }
  const WEATHER_ICON_URL = `https://openweathermap.org/payload/api/media/file/${iconCode}.png`;
  return (
    <img
      src={WEATHER_ICON_URL}
      style={{ maxWidth: "100%", height: "3em" }}
    ></img>
  );
};

const Weather = ({ city, latlng }) => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    const WEATHER_DATA_URL = `${import.meta.env.VITE_WEATHER_DATA_URL}?lat=${latlng[0]}&lon=${latlng[1]}&units=${WEATHER_UNIT}&appid=${import.meta.env.VITE_WEATHER_API_KEY}`;
    const areValidCoords = (latlng) => {
      return (
        Array.isArray(latlng) &&
        latlng.length === 2 &&
        typeof latlng[0] === "number" &&
        typeof latlng[1] === "number"
      );
    };
    if (areValidCoords(latlng)) {
      axios
        .get(WEATHER_DATA_URL)
        .then((response) => {
          setData(response.data);
        })
        .catch(() => setData(null));
    }
  }, [city, latlng]);

  if (data === null) {
    return <p>Weather data available</p>;
  } else if (data === undefined) {
    return <p>Loading weather data…</p>;
  }

  const temp = `Temperature ${data.main.temp} ${WEATHER_UNIT_MAP[WEATHER_UNIT]["temp"]}`;
  const iconCode = data.weather[0].icon;
  const wind = `Wind ${data.wind.speed} ${WEATHER_UNIT_MAP[WEATHER_UNIT]["speed"]}`;

  return (
    <>
      <h2>
        Weather in <span>{city}</span>
      </h2>
      <WeatherIcon iconCode={iconCode} />
      <p>
        <span>{temp}</span>
      </p>
      <p>
        <span>{wind}</span>
      </p>
    </>
  );
};

export default Weather;
