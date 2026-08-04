import useGeolocation from "../hooks/useGeolocation";
import LiveMap from "../components/LiveMap";

export default function Home() {
  const { position, error } = useGeolocation();

  return (
    <main style={{ padding: "20px" }}>
      <h1>🚗 NeoRide</h1>

      {error && <p style={{ color: "red" }}>Location error: {error}</p>}

      <LiveMap position={position} />

      {position && (
        <p>
          Current coordinates: {position[0].toFixed(5)}, {position[1].toFixed(5)}
        </p>
      )}
    </main>
  );
}