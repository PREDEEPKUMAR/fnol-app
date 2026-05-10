import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ClaimsList from "./pages/ClaimsList";
import SubmitClaim from "./pages/SubmitClaim";
import ClaimDetail from "./pages/ClaimDetail";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/claims" element={<ClaimsList />} />
        <Route path="/submit" element={<SubmitClaim />} />
        <Route path="/claims/:id" element={<ClaimDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
