import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SubmitComplaint from "./pages/SubmitComplaint.jsx";
import Complaints from "./pages/Complaints.jsx";
import ComplaintDetails from "./pages/ComplaintDetails.jsx";

// CHANGE THESE before submitting
const STUDENT_NAME = "ansh kumar yaadav";
const ROLL_NUMBER = "2500320100223";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/submit" element={<SubmitComplaint />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/complaints/:id" element={<ComplaintDetails />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
      <footer>
        {STUDENT_NAME}, {ROLL_NUMBER}
      </footer>
    </>
  );
}
