export default function LocationPanel({ onFetch, loading, location, error }) {
    return (
        <section style={{ marginBottom: 24 }}>
            <button onClick={onFetch} disabled={loading}>
                {loading ? "Fetching location…" : "📍 Get My Location"}
            </button>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {location && (
                <p>
                    Latitude: <strong>{location.lat.toFixed(5)}</strong> &nbsp;|&nbsp;
                    Longitude: <strong>{location.lon.toFixed(5)}</strong>
                </p>
            )}
        </section>
    );
}