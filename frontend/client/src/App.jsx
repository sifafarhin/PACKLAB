import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Copilot from "./components/copilot/Copilot";
import Studio from "./pages/Studio";
import FoodProfile from "./pages/FoodProfile";
import Materials from "./pages/Materials";
import Simulator from "./pages/Simulator";
import Compare from "./pages/Compare";
import Scenarios from "./pages/Scenarios";
import History from "./pages/History";
import Reports from "./pages/Reports";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ENTRY FLOW */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* PACKLAB APPLICATION */}
        <Route path="/studio" element={<Studio />} />
        <Route path="/food-profile" element={<FoodProfile />} />
        <Route path="/materials" element={<Materials />} />
        <Route path="/simulator" element={<Simulator />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/scenarios" element={<Scenarios />} />
        <Route path="/history" element={<History />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/copilot" element={<Copilot />} />
       

      </Routes>
    </BrowserRouter>
  );
}