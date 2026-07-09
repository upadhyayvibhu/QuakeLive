import React, { useState } from "react";
import { Line, Pie } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend } from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement, // Register ArcElement for pie chart
  Title,
  Tooltip,
  Legend
);

const EarthquakeStatistics = ({ earthquakes }) => {
  const [chartType, setChartType] = useState("line");
  
  // Process earthquake data to generate stats for charts
  const processData = () => {
    const magnitudes = [];
    const timestamps = [];
    const magnitudesFrequency = {};
    const magnitudeDistribution = {
      "Magnitude ≥ 4.0": 0,
      "Magnitude ≥ 5.0": 0,
      "Magnitude ≥ 6.0": 0,
    };

    earthquakes.forEach((quake) => {
      const mag = quake.properties.mag;
      const timestamp = new Date(quake.properties.time).getTime();
      const magnitudeRange = mag >= 6 ? "Magnitude ≥ 6.0" : mag >= 5 ? "Magnitude ≥ 5.0" : "Magnitude ≥ 4.0";

      magnitudes.push(mag);
      timestamps.push(new Date(timestamp).toLocaleDateString());

      // Count frequencies for magnitude distribution
      magnitudeDistribution[magnitudeRange]++;

      // Count frequency for each hour/day (timestamp)
      const date = new Date(timestamp).toLocaleDateString();
      magnitudesFrequency[date] = (magnitudesFrequency[date] || 0) + 1;
    });

    return {
      magnitudes,
      timestamps,
      magnitudesFrequency,
      magnitudeDistribution,
    };
  };

  // Generate the frequency of earthquakes over time (line chart data)
  const { magnitudes, timestamps, magnitudesFrequency, magnitudeDistribution } = processData();

  const lineChartData = {
    labels: Object.keys(magnitudesFrequency), // Date or time
    datasets: [
      {
        label: "Earthquake Frequency",
        data: Object.values(magnitudesFrequency), // Frequency counts
        borderColor: "#ff5733", // Line color
        fill: false,
        tension: 0.1,
      },
    ],
  };

  // Generate magnitude distribution data (pie chart data)
  const pieChartData = {
    labels: Object.keys(magnitudeDistribution),
    datasets: [
      {
        label: "Magnitude Distribution",
        data: Object.values(magnitudeDistribution),
        backgroundColor: ["#ff6666", "#ff9933", "#66cc66"],
      },
    ],
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Earthquake Statistics</h2>

      {/* Chart Type Toggle */}
      <div style={{ marginBottom: "20px" }}>
        <label htmlFor="chart-type">Select Chart Type: </label>
        <select
          id="chart-type"
          value={chartType}
          onChange={(e) => setChartType(e.target.value)}
        >
          <option value="line">Frequency Over Time</option>
          <option value="pie">Magnitude Distribution</option>
        </select>
      </div>

      {/* Chart Container with Fixed Size */}
      <div style={{ width: "100%", height: "400px", maxWidth: "600px", margin: "0 auto" }}>
        {/* Conditional Rendering of Line or Pie Chart */}
        {chartType === "line" && (
          <Line
            data={lineChartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                title: {
                  display: true,
                  text: "Earthquake Frequency Over Time",
                },
                tooltip: {
                  mode: "nearest",
                  intersect: false,
                },
              },
            }}
            style={{ height: "100%" }} // Ensure chart scales with the container
          />
        )}

        {chartType === "pie" && (
          <Pie
            data={pieChartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                title: {
                  display: true,
                  text: "Magnitude Distribution",
                },
              },
            }}
            style={{ height: "100%" }} // Ensure chart scales with the container
          />
        )}
      </div>
    </div>
  );
};

export default EarthquakeStatistics;
