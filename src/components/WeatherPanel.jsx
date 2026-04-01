import { describeWeatherCode } from "../utils/weatherCodes";

export default function WeatherPanel({ onFetch, loading, weather, error, locationReady }) {
    return (
        <section style={{ marginBottom: 24 }}>
            <button
                onClick={onFetch}
                disabled={!locationReady || loading}
                title={!locationReady ? "Fetch your location first" : ""}
            >
                {loading ? "Fetching weather…" : "🌡 Get Weather"}
            </button>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {weather && (
                <div style={{ marginTop: 12, lineHeight: 1.8 }}>
                    <p>🌡 Temperature: <strong>{weather.temperature} °C</strong></p>
                    <p>💨 Wind speed: <strong>{weather.windspeed} km/h</strong></p>
                    <p>🌤 Condition: <strong>{describeWeatherCode(weather.weathercode)}</strong></p>
                    <p style={{ fontSize: 12, color: "#888" }}>Updated: {weather.time}</p>
                </div>
            )}
        </section>
    );
}