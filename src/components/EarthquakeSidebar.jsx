// src/components/EarthquakeSidebar.jsx
import React from "react";

const EarthquakeSidebar = ({ earthquakes, onSelect }) => {
  return (
    <div
      style={{
        width: "300px",
        height: "100vh",
        overflowY: "auto",
        backgroundColor: "#f4f4f4",
        padding: "10px",
        borderRight: "1px solid #ddd",
        boxSizing: "border-box",
      }}
    >
      <h2>Earthquake List</h2>
      {earthquakes.length === 0 ? (
        <p>No earthquakes found.</p>
      ) : (
        earthquakes.map((quake, index) => {
          const { place, mag, time } = quake.properties;
          return (
            <div
              key={index}
              onClick={() =>
                onSelect([
                  quake.geometry.coordinates[1],
                  quake.geometry.coordinates[0],
                ])
              }
              style={{
                marginBottom: "10px",
                cursor: "pointer",
                padding: "8px",
                backgroundColor: "#fff",
                borderRadius: "4px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              }}
            >
              <strong>{place}</strong>
              <br />
              Mag: {mag}
              <br />
              Time: {new Date(time).toLocaleString()}
            </div>
          );
        })
      )}
    </div>
  );
};

export default EarthquakeSidebar;
