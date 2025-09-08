import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 flex gap-6">
      <Link to="/">Home</Link>
      <Link to="/users">Users</Link>
      <Link to="/roles">Roles</Link>
      <Link to="/teams">Teams</Link>
    </nav>
  );
}