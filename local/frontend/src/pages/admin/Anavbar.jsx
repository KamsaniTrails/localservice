import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Anavbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // setAdminLoggedIn(false);
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  return (
    <nav className="admin-navbar">
      <h2>Local Services</h2>
      <ul>
        <li><Link to="/admin/bookings">Bookings</Link></li>
        <li><Link to="/admin/services">Services</Link></li>
        <li><Link to="/admin/contacts">Contacts</Link></li>
        <li>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
}
