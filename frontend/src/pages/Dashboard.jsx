import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboard.service.js";

const CARDS = [["total", "Total"], ["pending", "Pending"], ["inProgress", "In progress"], ["resolved", "Resolved"]];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard().then(setStats).catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <h1>Dashboard</h1>
      {error && <p className="error">{error}</p>}
      {!stats && !error && <p>Loading...</p>}
      {stats && (
        <div className="stats">
          {CARDS.map(([key, label]) => (
            <div className="card" key={key}><b>{stats[key]}</b>{label}</div>
          ))}
        </div>
      )}
    </>
  );
}
