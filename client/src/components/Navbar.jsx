import { Link } from "react-router-dom";

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="p-3 bg-blue-600 text-white flex justify-between">
      <h1 className="font-bold">Task Manager</h1>
      <div className="flex gap-4">
        {user?.role === "ownerAdmin" && <Link to="/users">Users</Link>}
        {(user?.role === "ownerAdmin" || user?.role === "normalAdmin") && <Link to="/tasks">Tasks</Link>}
        {user?.role === "user" && <Link to="/tasks">My Tasks</Link>}
        <button onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
