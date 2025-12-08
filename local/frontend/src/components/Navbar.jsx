import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../components/Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);


  useEffect(() => {
    const username = localStorage.getItem("username");
    const role = localStorage.getItem("role");
    if (username) setUser({ name: username, role });
  }, []);

  const logoutUser = () => {
    localStorage.clear();
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">LocalService</Link>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/services" className="nav-link">Services</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/bookings" className="nav-link">Bookings</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
      </div>
      <div className="nav-right">
        {!user ? (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        ) : (
          <>
            <span className="nav-user">Hi, {user.name}</span>
            <button onClick={logoutUser} className="nav-logout">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

