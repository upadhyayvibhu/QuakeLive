import React from "react";
import { Line } from "react-chartjs-2";
import useEarthquakeData from "../hooks/useEarthquakeData";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const LineChartPage = () => {
  const earthquakes = useEarthquakeData();
  const magnitudesFrequency = {};

  earthquakes.forEach((quake) => {
    const date = new Date(quake.properties.time).toLocaleDateString();
    magnitudesFrequency[date] = (magnitudesFrequency[date] || 0) + 1;
  });

  const chartData = {
    labels: Object.keys(magnitudesFrequency),
    datasets: [
      {
        label: "Earthquake Frequency",
        data: Object.values(magnitudesFrequency),
        borderColor: "#ff5733",
        fill: false,
        tension: 0.2,
      },
    ],
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Earthquake Frequency Over Time</h2>
      <div style={{ height: "400px", maxWidth: "700px", margin: "0 auto" }}>
        <Line data={chartData} />
      </div>
    </div>
  );
};

export default LineChartPage;
