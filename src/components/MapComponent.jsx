import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import EarthquakeSidebar from "./EarthquakeSidebar";

// Fetch live earthquake data from USGS API
const fetchEarthquakeData = async (startTime, endTime) => {
  const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${startTime}&endtime=${endTime}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch earthquake data");
    }
    const data = await response.json();
    return data.features;
  } catch (error) {
    console.error("Error fetching earthquake data:", error);
    throw error;
  }
};

// Component to fly to the selected marker
const FlyToLocation = ({ position }) => {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, 6);
    }
  }, [position, map]);
  return null;
};

const MapComponent = () => {
  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState(1);
  const [error, setError] = useState(null);
  const [mapReady, setMapReady] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState(null);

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

  const getMarkerColor = (magnitude) => {
    if (magnitude >= 6) return "red";
    else if (magnitude >= 4) return "orange";
    else return "green";
  };

  const getMarkerSize = (magnitude) => magnitude * 2;

  const Legend = () => (
    <div
      style={{
        position: "absolute",
        bottom: "30px",
        left: "310px",
        background: "white",
        padding: "10px",
        borderRadius: "5px",
        boxShadow: "0 0 5px rgba(0,0,0,0.3)",
        zIndex: 1000,
        fontSize: "14px",
      }}
    >
      <strong>Magnitude Legend</strong>
      <div><span style={{ color: "green" }}>●</span> &lt; 4.0</div>
      <div><span style={{ color: "orange" }}>●</span> 4.0 - 5.9</div>
      <div><span style={{ color: "red" }}>●</span> ≥ 6.0</div>
    </div>
  );

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <EarthquakeSidebar
        earthquakes={earthquakes}
        onSelect={(pos) => setSelectedPosition(pos)}
      />

      <div style={{ flex: 1 }}>
        <div style={{ padding: "10px", background: "#f9f9f9" }}>
          <label htmlFor="time-range">Time Range: </label>
          <select
            id="time-range"
            value={timeRange}
            onChange={(e) => setTimeRange(Number(e.target.value))}
          >
            <option value={1}>Last 24 hours</option>
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
          </select>
        </div>

        {error && <p style={{ color: "red", paddingLeft: "10px" }}>{error}</p>}
        {loading ? (
          <p style={{ paddingLeft: "10px" }}>Loading earthquake data...</p>
        ) : (
          <MapContainer
            center={[20, 0]}
            zoom={3}
            style={{ height: "90vh", width: "100%" }}
            preferCanvas={true}
            fadeAnimation={false}
            zoomAnimation={false}
            whenReady={() => setMapReady(true)}
          >
            {/* Colorful map TileLayer */}
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap contributors'
            />

            {mapReady &&
              earthquakes.map((quake, index) => {
                const magnitude = quake.properties.mag;
                const coordinates = [
                  quake.geometry.coordinates[1],
                  quake.geometry.coordinates[0],
                ];

                return (
                  <CircleMarker
                    key={index}
                    center={coordinates}
                    radius={getMarkerSize(magnitude)}
                    color={getMarkerColor(magnitude)}
                    fillColor={getMarkerColor(magnitude)}
                    fillOpacity={0.7}
                  >
                    <Popup>
                      <strong>{quake.properties.place}</strong>
                      <br />
                      Magnitude: {magnitude}
                      <br />
                      Time: {new Date(
                        quake.properties.time
                      ).toLocaleString()}
                      <br />
                      Coordinates: {coordinates[0]}, {coordinates[1]}
                    </Popup>
                  </CircleMarker>
                );
              })}

            {selectedPosition && <FlyToLocation position={selectedPosition} />}
            <Legend />
          </MapContainer>
        )}
      </div>
    </div>
  );
};

export default MapComponent;
