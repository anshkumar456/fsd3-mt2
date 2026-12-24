import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";

export default function ComplaintList({ complaints, onDelete }) {
  if (!complaints.length) return <p>No complaints found.</p>;
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr><th>Student</th><th>Roll no.</th><th>Category</th><th>Location</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c._id}>
              <td>{c.studentName}</td><td>{c.rollNumber}</td><td>{c.category}</td><td>{c.location}</td>
              <td><StatusBadge status={c.status} /></td>
              <td>
                <Link to={`/complaints/${c._id}`}>View</Link>{" "}
                <button className="danger" onClick={() => onDelete(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
