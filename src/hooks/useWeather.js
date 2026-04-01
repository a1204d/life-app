import { useState } from "react";

export function useWeather() {
    const [location, setLocation] = useState(null);       // { lat, lon }
    const [weather, setWeather] = useState(null);         // { temperature, windspeed, weathercode }
    const [locationError, setLocationError] = useState(null);
    const [weatherError, setWeatherError] = useState(null);
    const [locationLoading, setLocationLoading] = useState(false);
    const [weatherLoading, setWeatherLoading] = useState(false);

    // Step 1: Ask the browser for the device's GPS coordinates
    const fetchLocation = () => {
        if (!navigator.geolocation) {
            setLocationError("Geolocation is not supported by your browser.");
            return;
        }

        setLocationLoading(true);
        setLocationError(null);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    lat: position.coords.latitude,
                    lon: position.coords.longitude,
                });
                setLocationLoading(false);
            },
            (err) => {
                setLocationError(`Location error: ${err.message}`);
                setLocationLoading(false);
            }
        );
    };

    // Step 2: Use the stored coordinates to call Open-Meteo
    const fetchWeather = async () => {
        if (!location) {
            setWeatherError("Please fetch your location first.");
            return;
        }

        setWeatherLoading(true);
        setWeatherError(null);

        const { lat, lon } = location;
        const url =
            `https://api.open-meteo.com/v1/forecast` +
            `?latitude=${lat}&longitude=${lon}` +
            `&current_weather=true` +
            `&temperature_unit=celsius`;         // change to fahrenheit if you prefer

        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            setWeather(data.current_weather);   // { temperature, windspeed, weathercode, time }
        } catch (err) {
            setWeatherError(`Weather error: ${err.message}`);
        } finally {
            setWeatherLoading(false);
        }
    };

    return {
        location,
        weather,
        locationError,
        weatherError,
        locationLoading,
        weatherLoading,
        fetchLocation,
        fetchWeather,
    };
}