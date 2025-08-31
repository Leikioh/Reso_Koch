import { BrowserRouter, Routes, Route } from "react-router-dom";
import MaquettePlombier, { RealisationsPage } from "./components/MaquettePlombier";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MaquettePlombier />} />
        <Route path="/realisations" element={<RealisationsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
