import React, { useState } from "react";

const EarthquakeSidebar = ({ earthquakes, onSelect, onMagnitudeFilterChange }) => {
  const [filter, setFilter] = useState(0);

  const handleMagnitudeChange = (event) => {
    const value = Number(event.target.value);
    setFilter(value);
    onMagnitudeFilterChange(value);
  };

  return (
    <div
      style={{
        backgroundColor: "#061731", 
        padding: "20px",
        margin: "0", 
      }}
    >
      <div
        style={{
          width: "380px",
          height: "100vh",
          backgroundColor: "#0C1F3F",
          padding: "20px 24px 20px 20px",
          paddingRight: "34px", 
          boxSizing: "border-box",
          color: "#FFFFFF",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          border: "1px solid black",
          borderRadius: "12px",
          margin: "10px",
          overflow: "auto",
        }}
      >
        <h2 style={{ marginBottom: "20px", fontWeight: "600", fontSize: "22px" }}>
           Earthquake List
        </h2>

        <div style={{ marginBottom: "24px" }}>
          <label htmlFor="magnitude-filter" style={{ fontWeight: "500" }}>
            Filter by Magnitude:
          </label>
          <select
            id="magnitude-filter"
            value={filter}
            onChange={handleMagnitudeChange}
            style={{
              marginLeft: "10px",
              padding: "6px 10px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#1D3557",
              color: "#fff",
              fontWeight: "500",
            }}
          >
            <option value={0}>All</option>
            <option value={4}>Magnitude ≥ 4.0</option>
            <option value={5}>Magnitude ≥ 5.0</option>
            <option value={6}>Magnitude ≥ 6.0</option>
          </select>
        </div>

        <div
          style={{
            pointerEvents: "auto",
            userSelect: "none",
          }}
        >
          {earthquakes.length === 0 ? (
            <p style={{ color: "#ccc" }}>No earthquakes found.</p>
          ) : (
            earthquakes.map((quake, index) => {
              const { place, mag, time } = quake.properties;
              const coordinates = quake.geometry.coordinates;
              const dotColor = mag >= 6 ? "red" : mag >= 4 ? "orange" : "limegreen";

              return (
                <div
                  key={index}
                  onClick={() => onSelect([coordinates[1], coordinates[0]])}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    marginBottom: "16px",
                    padding: "14px",
                    backgroundColor: "#13294B",
                    borderRadius: "10px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                    cursor: "pointer",
                    transition: "background-color 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#1b3a6b")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#13294B")
                  }
                >
                  {/* Status Dot */}
                  <span
                    style={{
                      width: "10px",
                      height: "10px",
                      backgroundColor: dotColor,
                      borderRadius: "50%",
                      marginTop: "5px",
                      flexShrink: 0,
                    }}
                  ></span>

                  {/* Earthquake Info */}
                  <div style={{ color: "#fff", fontSize: "14px" }}>
                    <div style={{ fontWeight: "600" }}>{place}</div>
                    <div style={{ marginTop: "4px" }}>Mag: {mag}</div>
                    <div style={{ fontSize: "12px", color: "#ccc", marginTop: "2px" }}>
                      {new Date(time).toLocaleString()}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default EarthquakeSidebar;
