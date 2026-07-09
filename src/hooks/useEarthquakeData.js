import { useEffect, useState } from "react";

const useEarthquakeData = () => {
  const [earthquakes, setEarthquakes] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const endTime = new Date().toISOString();
      const startTime = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(); // Last 24h
      const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${startTime}&endtime=${endTime}`;

      try {
        const res = await fetch(url);
        const data = await res.json();
        setEarthquakes(data.features);
      } catch (error) {
        console.error("Failed to fetch earthquake data:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5 * 60 * 1000); // Refresh every 5 minutes
    return () => clearInterval(interval);
  }, []);

  return earthquakes;
};

export default useEarthquakeData;
