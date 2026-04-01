import { useWeather } from "./hooks/useWeather";
import LocationPanel from "./components/LocationPanel";
import WeatherPanel from "./components/WeatherPanel";


export default function App() {
    const {
        location,
        weather,
        locationError,
        weatherError,
        locationLoading,
        weatherLoading,
        fetchLocation,
        fetchWeather,
    } = useWeather();

    return (
        <div style={{ fontFamily: "sans-serif", maxWidth: 480, margin: "60px auto", padding: "0 16px" }}>
            <h1>🌤 Weather App</h1>

            <LocationPanel
                onFetch={fetchLocation}
                loading={locationLoading}
                location={location}
                error={locationError}
            />

            <WeatherPanel
                onFetch={fetchWeather}
                loading={weatherLoading}
                weather={weather}
                error={weatherError}
                locationReady={!!location}
            />
        </div>
    );
}