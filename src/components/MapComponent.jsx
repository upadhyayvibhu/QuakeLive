import React, { useEffect, useState, useCallback } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";
import EarthquakeSidebar from "./EarthquakeSidebar";

// Fetch function
const fetchEarthquakeData = async (startTime, endTime) => {

  const url = 
`https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${startTime}&endtime=${endTime}`;

   
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch earthquake data");
    const data = await response.json();
    return data.features;
  } catch (error) {
    console.error("Error fetching earthquake data:", error);
    throw error;
  }
};

const MapComponent = () => {
  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState(1);
  const [error, setError] = useState(null);
  const [magnitudeFilter, setMagnitudeFilter] = useState(0);
  const [mapReady, setMapReady] = useState(false);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      const endTime = new Date().toISOString();
      const startTime = new Date(
        new Date().getTime() - timeRange * 24 * 60 * 60 * 1000
      ).toISOString();

      try {
        const data = await fetchEarthquakeData(startTime, endTime);
        setEarthquakes(data);
        setError(null);
        setLoading(false);
      } catch (err) {
        setError("Could not load earthquake data.");
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [timeRange]);

  // Filtered data
  const filteredEarthquakes = earthquakes.filter((quake) =>
    magnitudeFilter === 0 ? true : quake.properties.mag >= magnitudeFilter
  );

  // Handle selection
  const handleSelect = useCallback(
    (coordinates) => {
      if (mapReady) {
        const map = window.map;
        map.setView(coordinates, 8);
      }
    },
    [mapReady]
  );

  // Time range change
  const handleTimeRangeChange = (e) => {
    setTimeRange(Number(e.target.value));
  };

  // Leaflet hook
  function MapUpdater({ coordinates }) {
    const map = useMap();
    useEffect(() => {
      if (coordinates) {
        map.setView(coordinates, 8);
      }
    }, [coordinates, map]);
    return null;
  }

  return (
    <div style={{ display: "flex" }}>
      <EarthquakeSidebar
        earthquakes={earthquakes}
        onSelect={handleSelect}
        onMagnitudeFilterChange={setMagnitudeFilter}
      />

      <div style={{ flex: 1, position: "relative" }}>
        {/* Floating Time Range Dropdown */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            zIndex: 1000,
            backgroundColor: "white",
            padding: "10px",
            borderRadius: "8px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
            fontSize: "14px",
          }}
        >
          <label htmlFor="time-range" style={{ marginRight: "8px" }}>
            Time Range:
          </label>
          <select
            id="time-range"
            value={timeRange}
            onChange={handleTimeRangeChange}
          >
            <option value={1}>Last 24 hours</option>
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
          </select>
        </div>

        {/* Optional error display */}
        {error && (
          <p style={{ color: "red", padding: "10px", position: "absolute", top: "80px", zIndex: 1000 }}>
            {error}
          </p>
        )}

        {loading ? (
          <p style={{ padding: "10px" }}>Loading earthquake data...</p>
        ) : (
          <MapContainer
            center={[20, 0]}
            zoom={3}
            style={{ height: "100vh", width: "100%" }}
            preferCanvas={true}
            fadeAnimation={false}
            zoomAnimation={false}
            whenReady={() => setMapReady(true)}
            ref={(el) => (window.map = el)}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />

            <MapUpdater coordinates={null} />

            {filteredEarthquakes.map((quake, index) => {
              const magnitude = quake.properties.mag;
              const coordinates = [
                quake.geometry.coordinates[1],
                quake.geometry.coordinates[0],
              ];

              return (
                <CircleMarker
                  key={index}
                  center={coordinates}
                  radius={magnitude * 2}
                  color={
                    magnitude >= 6
                      ? "red"
                      : magnitude >= 4
                      ? "orange"
                      : "green"
                  }
                  fillColor={
                    magnitude >= 6
                      ? "red"
                      : magnitude >= 4
                      ? "orange"
                      : "green"
                  }
                  fillOpacity={0.7}
                >
                  <Popup>
                    <strong>{quake.properties.place}</strong>
                    <br />
                    Magnitude: {magnitude}
                    <br />
                    Time: {new Date(quake.properties.time).toLocaleString()}
                    <br />
                    Coordinates: {coordinates[0]}, {coordinates[1]}
                  </Popup>
                </CircleMarker>
              );
            })}
          </MapContainer>
        )}
      </div>
    </div>
  );
};

export default MapComponent;
