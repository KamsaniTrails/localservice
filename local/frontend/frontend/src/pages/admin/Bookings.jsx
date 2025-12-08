import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Bookings.css";
import Adminav from "./Anavbar";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Check admin role
  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    if (userRole !== "admin") {
      // navigate("/login"); // redirect non-admin users
      navigate("/admin/bookings")
    }
  }, [navigate]);

  // Fetch all bookings from backend
  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/bookings");
      setBookings(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // update the condition which is not present
  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/bookings/${id}`, { status: newStatus });
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: newStatus } : b))
      );
    } catch (err) {
      console.error("Failed to update status:", err);
      alert("Failed to update status");
    }
  };

  return (
    <div className="admin-bookings-container">
      <Adminav />
      <h2>All Bookings</h2>
      {loading ? (
        <p>Loading bookings...</p>
      ) : error ? (
        <p>{error}</p>
      ) : bookings.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        <table className="bookings-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Customer</th>
              <th>Mobile</th>
              <th>Service</th>
              <th>Address</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, index) => (
              <tr key={b._id}>
                <td>{index + 1}</td>
                <td>{b.username}</td>
                <td>{b.mobile}</td>
                <td>{b.serviceName}</td>
                <td>{b.address}</td>
                <td>{b.price}</td>
                <td>{b.status}</td>
                <td>
                  {b.status !== "Completed" && (
                    <button onClick={() => updateStatus(b._id, "Completed")}>
                      Mark Completed
                    </button>
                  )}
                  {b.status !== "Cancelled" && (
                    <button onClick={() => updateStatus(b._id, "Cancelled")}>
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
