import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AppHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="app-header">
      <div>
        <div className="app-header-title">Lernevo Wellness · Demo</div>
        {user && <div className="app-header-role">{user.name} · {user.role}</div>}
      </div>
      <div>
        {user && (
          <>
            {user.role === "USER" && (
              <>
                <Link to="/user" className="btn btn-ghost">Dashboard</Link>
                <Link to="/messages" className="btn btn-ghost">Messages</Link>
              </>
            )}
            {user.role === "TRAINER" && (
              <>
                <Link to="/trainer" className="btn btn-ghost">Clients</Link>
                <Link to="/messages" className="btn btn-ghost">Messages</Link>
              </>
            )}
            {user.role === "ADMIN" && (
              <Link to="/admin" className="btn btn-ghost">Admin</Link>
            )}
            <button className="btn btn-primary" onClick={handleLogout}>Logout</button>
          </>
        )}
        {!user && (
          <Link to="/login" className="btn btn-primary">Login</Link>
        )}
      </div>
    </header>
  );
}

export default AppHeader;