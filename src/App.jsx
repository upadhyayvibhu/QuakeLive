import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import MapComponent from "./components/MapComponent";
import LineChartPage from "./components/LineChartPage";
import PieChartPage from "./components/PieChartPage";
import MagnitudeChartPage from "./components/MagnitudeChartPage";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<MapComponent />} />
        <Route path="/chart/line" element={<LineChartPage />} />
        <Route path="/chart/pie" element={<PieChartPage />} />
        <Route path="/chart/mag" element={<MagnitudeChartPage />} />
      </Routes>
    </>
  );
}

export default App;
