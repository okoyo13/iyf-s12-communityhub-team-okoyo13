
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Button from "../shared/Button";

function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="header">
      <div className="header-brand">
        <NavLink to="/" className="brand-link">
          <h1>COMMUNITYCONNECT</h1>
        </NavLink>
        <p>Together We Help. Together We Grow.</p>
      </div>

      <nav aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/posts">Posts</NavLink>
        <NavLink to="/about">About</NavLink>

        {isAuthenticated && (
          <NavLink to="/profile">My Profile</NavLink>
        )}
      </nav>

      <div className="user-menu">
        {isAuthenticated ? (
          <>
            <span>
              Welcome, {user?.username || user?.name || "Member"}
            </span>

            <Button variant="secondary" onClick={handleLogout}>
              Logout
            </Button>
          </>
        ) : (
          <>
            <Button onClick={() => navigate("/login")}>
              Login
            </Button>

            <Button
              variant="secondary"
              onClick={() => navigate("/register")}
            >
              Register
            </Button>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;


import "../../styles/Header.css";
