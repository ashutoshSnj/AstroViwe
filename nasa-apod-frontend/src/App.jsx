import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import ApodResult from "./components/ApodResult";
import About from "./components/About";  // naya import

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/result" element={<ApodResult />} />
        <Route path="/about" element={<About />} />   // naya route
      </Routes>
    </BrowserRouter>
  );
}
