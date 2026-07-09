import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

// Register required components for Chart.js
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const EarthquakeChart = ({ earthquakes }) => {
  // Manage chart data state
  const [chartData, setChartData] = useState(null); 
  const [showChart, setShowChart] = useState(false); // Manage visibility of the chart

  useEffect(() => {
    if (earthquakes.length > 0) {
      const labels = earthquakes.map((quake) => new Date(quake.properties.time).toLocaleString());
      const magnitudes = earthquakes.map((quake) => quake.properties.mag);

      setChartData({
        labels,
        datasets: [
          {
            label: 'Magnitude of Earthquakes',
            data: magnitudes,
            borderColor: 'rgb(75, 192, 192)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            fill: false,
            tension: 0.1,
          },
        ],
      });
    }
  }, [earthquakes]);

  const handleButtonClick = () => {
    setShowChart((prevShowChart) => !prevShowChart); 
  };

  return (
    <div>
      <button
        onClick={handleButtonClick}
        style={{
          marginBottom: '20px',
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        {showChart ? 'Hide Chart' : 'Show Chart'}
      </button>

      {showChart && chartData ? (
        <Line data={chartData} />
      ) : (
        !showChart && <p>Chart hidden. Click the button to show it.</p>
      )}
    </div>
  );
};

export default EarthquakeChart;
