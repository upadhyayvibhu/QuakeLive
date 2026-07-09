import React from "react";
import { Pie } from "react-chartjs-2";
import useEarthquakeData from "../hooks/useEarthquakeData";
import {
  Chart as ChartJS,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Title, Tooltip, Legend);

const PieChartPage = () => {
  const earthquakes = useEarthquakeData();

  const magnitudeDistribution = {
    "Magnitude ≥ 4.0": 0,
    "Magnitude ≥ 5.0": 0,
    "Magnitude ≥ 6.0": 0,
  };

  earthquakes.forEach((quake) => {
    const mag = quake.properties.mag;
    const range = mag >= 6 ? "Magnitude ≥ 6.0" : mag >= 5 ? "Magnitude ≥ 5.0" : "Magnitude ≥ 4.0";
    magnitudeDistribution[range]++;
  });

  const pieChartData = {
    labels: Object.keys(magnitudeDistribution),
    datasets: [
      {
        data: Object.values(magnitudeDistribution),
        backgroundColor: ["#ff6666", "#ff9933", "#66cc66"],
      },
    ],
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2> 📊 Magnitude Distribution</h2>
      <div style={{ height: "400px", maxWidth: "500px", margin: "0 auto" }}>
        <Pie data={pieChartData} />
      </div>
    </div>
  );
};

export default PieChartPage;
