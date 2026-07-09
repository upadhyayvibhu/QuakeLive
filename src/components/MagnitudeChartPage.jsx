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

const MagnitudeChartPage = () => {
  const earthquakes = useEarthquakeData();

  const labels = earthquakes.map((q) => new Date(q.properties.time).toLocaleTimeString());
  const magnitudes = earthquakes.map((q) => q.properties.mag);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Magnitude Over Time",
        data: magnitudes,
        borderColor: "rgb(75, 192, 192)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        fill: false,
        tension: 0.1,
      },
    ],
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🥧 Magnitude of Earthquakes</h2>
      <div style={{ height: "400px", maxWidth: "700px", margin: "0 auto" }}>
        <Line data={chartData} />
      </div>
    </div>
  );
};

export default MagnitudeChartPage;
