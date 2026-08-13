import React, { useEffect, useState } from "react";
import { GoArrowUpRight } from "react-icons/go";
import axios from "axios";
import { FcSearch } from "react-icons/fc";

function Home() {
  const API_KEY = import.meta.env.VITE_API_URL;
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [greeting, setGreeting] = useState("");


  const getDataLog = (latitude, longitude) => {
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
      )
      .then((res) => {
        setWeather(res.data);
      })
      .catch((err) => {
        console.error("Error fetching weather:", err);
      });
  };

 const getDataCity = () => {
  const cleanCity = city.trim().replace(/\s+/g, " ").toLowerCase();

  if (!cleanCity) {
    setError("please enter a city name.");
    setWeather(null);
    return;
  }

  axios
    .get(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        cleanCity
      )}&appid=${API_KEY}&units=metric`
    )
    .then((res) => {
      setWeather(res.data);
      setError("");
    })
    .catch((err) => {
      if (err.response && err.response.status === 404) {
        setError("city not found. please try again.");
      } else {
        setError("something went wrong. try again later.");
      }

      setWeather(null);
    });
};

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        setLat(latitude);
        setLon(longitude);
        getDataLog(latitude, longitude);
      },
      () => {
        setError("Unable to access your location. Try searching by city instead.");
      }
    );
  }, []);

  useEffect(() => {
    const updateGreeting = (timezoneOffset) => {
      if (timezoneOffset === undefined || timezoneOffset === null) {
        setGreeting("Good Day");
        return;
      }

      const now = new Date();
      const utcTime = now.getTime() + now.getTimezoneOffset() * 60 * 1000;
      const locationTime = new Date(utcTime + timezoneOffset * 1000);
      const hours = locationTime.getHours();

      if (hours >= 5 && hours < 12) {
        setGreeting("Good Morning");
      } else if (hours >= 12 && hours < 17) {
        setGreeting("Good Afternoon");
      } else if (hours >= 17 && hours < 21) {
        setGreeting("Good Evening");
      } else {
        setGreeting("Good Night");
      }
    };

    if (weather?.timezone) {
      updateGreeting(weather.timezone);
    } else {
      setGreeting("");
    }
  }, [weather]);

  const fetchWeather = async (e) => {
    e.preventDefault();
    const cleanCity = city.trim().replace(/\s+/g, " ");

    if (!cleanCity) return;

    getDataCity(cleanCity);
  };

  const weatherImages = {
    Clear: "/icons/sun.png",
    Clouds: "/icons/cloud.png",
    Rain: "/icons/rain.png",
    Snow: "/icons/snow.png",
    Thunderstorm: "/icons/thunderstorm.png",
    Drizzle: "/icons/drizzle.png",
    Mist: "/icons/mist.png",
    Haze: "/icons/haze.png",
  };

  return (
    <div className="h-full w-full p-4 sm:p-6 ">
      <form
        onSubmit={fetchWeather}
        className="flex sm:flex-row  gap-5  items-center justify-center"
      >
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="rounded-3xl px-4 py-2 text-lg sm:text-2xl w-full sm:w-[60%] text-center outline-1"
        />
        <button className="text-3xl sm:text-5xl  hover:scale-110 transition duration-200">
          <FcSearch
            onClick={() => {
              getDataCity();
            }}
          />
        </button>
      </form>

      {error && (
        <p className="text-red-500 text-center mt-3 text-base sm:text-lg font-medium">
          {error}
        </p>
      )}

      <div className="flex  sm:flex-row justify-between items-center sm:items-start mt-5">
        <h2 className="text-lg sm:flex-xl  flex items-center gap-1 text-zinc-400 mt-5">
          {weather?.name} <GoArrowUpRight />
        </h2>
        <h3 className="text-xl sm:text-2xl text-zinc-700 mt-5">{greeting}</h3>
      </div>

      <div className="h-[40%] w-full flex flex-col items-center justify-center mt-6">
        <div className="h-[150%] sm:h-[200px] w-[60%]  sm:w-[50%] rounded-3xl flex items-center justify-center">
          {weather && weather.weather?.[0] && (
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-6 text-center">
              <img
                src={weatherImages[weather.weather[0].main]}
                alt={weather.weather[0].description}
                className="w-42 h-32 sm:h-40 object-contain mx-auto"
              />
            </div>
          )}
        </div>

        <h1 className="text-3xl sm:text-5xl text-zinc-600 font-semibold mt-4">
          {weather?.main?.temp}°C
        </h1>
        <p className="text-sm sm:text-md font-medium tracking-wider capitalize">
          {weather?.weather?.[0]?.description}
        </p>
      </div>

      <div className="h-[40%] w-full flex flex-col gap-3 mt-10 pl-7 pr-7">
        <div className="flex  sm:flex-row w-full justify-between text-center sm:text-left">
          <div className="mb-3 sm:mb-0">
            <p className="text-base sm:text-lg text-zinc-400">Humidity</p>
            <p className="text-xl sm:text-2xl font-medium text-zinc-700">
              {weather?.main?.humidity}%
            </p>
          </div>
          <div>
            <p className="text-base sm:text-lg  text-zinc-400">Pressure</p>
            <p className="text-xl sm:text-2xl  font-medium text-zinc-700">
              {weather?.main?.pressure} hPa
            </p>
          </div>
        </div>

        <div className="flex flex-row sm:flex-row  w-full justify-between sm:text-left mt-5">
          <div className="mb-3 sm:mb-0">
            <p className="text-base sm:text-lg text-zinc-400">Wind Speed</p>
            <p className="text-xl sm:text-lg font-medium text-zinc-700">
              {Math.round(weather?.wind?.speed * 3.6)} km/h
            </p>
          </div>
          <div>
            <p className="text-base sm:text-lg text-zinc-400">Feels Like</p>
            <p className="text-xl sm:text-2xl font-medium text-zinc-700">
              {weather?.main?.feels_like}°C
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


export default Home;
