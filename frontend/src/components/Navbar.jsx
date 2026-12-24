import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <strong>Campus Complaints</strong>
      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/submit">Submit complaint</NavLink>
      <NavLink to="/complaints">All complaints</NavLink>
    </nav>
  );
}
