import { useEffect, useState } from "react";
import ComplaintList from "../components/ComplaintList.jsx";
import { CATEGORIES } from "../components/ComplaintForm.jsx";
import { getComplaints, deleteComplaint } from "../services/complaint.service.js";

export default function Complaints() {
  const [filters, setFilters] = useState({ rollNumber: "", category: "", status: "" });
  const [complaints, setComplaints] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let current = true; // ignore replies from older filter values
    getComplaints(filters)
      .then((d) => { if (current) { setComplaints(d); setError(""); } })
      .catch((e) => current && setError(e.message));
    return () => { current = false; };
  }, [filters]);

  const change = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  async function remove(id) {
    if (!window.confirm("Delete this complaint?")) return;
    try {
      await deleteComplaint(id);
      setComplaints((list) => list.filter((c) => c._id !== id));
    } catch (e) { setError(e.message); }
  }

  return (
    <>
      <h1>All complaints</h1>
      <div className="filters">
        <input name="rollNumber" placeholder="Search by roll number" value={filters.rollNumber} onChange={change} />
        <select name="category" value={filters.category} onChange={change}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select name="status" value={filters.status} onChange={change}>
          <option value="">All statuses</option>
          <option>Pending</option><option>In Progress</option><option>Resolved</option>
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      <ComplaintList complaints={complaints} onDelete={remove} />
    </>
  );
}
