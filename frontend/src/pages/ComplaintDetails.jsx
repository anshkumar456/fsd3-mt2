import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import StatusBadge from "../components/StatusBadge.jsx";
import { getComplaint, updateComplaint, deleteComplaint } from "../services/complaint.service.js";

export default function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [c, setC] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getComplaint(id).then(setC).catch((e) => setError(e.message));
  }, [id]);

  const setStatus = (status) =>
    updateComplaint(id, { status }).then(setC).catch((e) => setError(e.message));

  async function remove() {
    if (!window.confirm("Delete this complaint?")) return;
    try { await deleteComplaint(id); navigate("/complaints"); }
    catch (e) { setError(e.message); }
  }

  if (!c) return <p className={error ? "error" : ""}>{error || "Loading..."}</p>;

  const rows = [
    ["Student", c.studentName], ["Roll number", c.rollNumber], ["Email", c.email],
    ["Category", c.category], ["Location", c.location], ["Description", c.description],
    ["Submitted", new Date(c.createdAt).toLocaleString()],
    ["Last updated", new Date(c.updatedAt).toLocaleString()],
  ];

  return (
    <>
      <h1>Complaint details</h1>
      {error && <p className="error">{error}</p>}
      <div className="card">
        <StatusBadge status={c.status} />
        <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="filters">
          <button onClick={() => setStatus("In Progress")} disabled={c.status === "In Progress"}>Mark in progress</button>
          <button onClick={() => setStatus("Resolved")} disabled={c.status === "Resolved"}>Mark resolved</button>
          <button className="danger" onClick={remove}>Delete</button>
        </div>
      </div>
    </>
  );
}
