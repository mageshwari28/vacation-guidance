import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CityDetails from "./pages/CityDetails";
import PlaceDetails from "./pages/PlaceDetails";
import Navbar from "./components/Navbar"; // 👈 add pannunga
import Cities from "./pages/Cities";
import About from "./pages/About";


function App() {
  return (
    <BrowserRouter>

      {/* ✅ Navbar ellaa page-layum varum */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cities" element={<Cities />} />
        <Route path="/about" element={<About />} />
        <Route path="/city/:name" element={<CityDetails />} />
        <Route path="/place/:id" element={<PlaceDetails />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
