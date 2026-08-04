import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import PartnerOnboarding from "./pages/PartnerOnboarding";
import "./App.css";

function App() {
  return (
    <div>
      <nav style={{ padding: "10px 20px", borderBottom: "1px solid #333" }}>
        <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
        <Link to="/onboarding">Driver Onboarding</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/onboarding" element={<PartnerOnboarding />} />
      </Routes>
    </div>
  );
}

export default App;