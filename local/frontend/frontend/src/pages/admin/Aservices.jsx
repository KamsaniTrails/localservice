import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Aservices.css";
import Anavbar from  "./Anavbar";


export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({ name: "", desc: "", price: "", rating: "", time: "", location: "", img: "" });
  const [editingService, setEditingService] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const res = await axios.get("http://localhost:5000/api/services");
    setServices(res.data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddOrEdit = async (e) => {
    e.preventDefault();
    try {
      if (editingService) {
        await axios.put(`http://localhost:5000/api/services/${editingService._id}`, formData);
      } else {
        await axios.post("http://localhost:5000/api/services", formData);
      }
      setFormData({ name: "", desc: "", price: "", rating: "", time: "", location: "", img: "" });
      setEditingService(null);
      setShowForm(false);
      fetchServices();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditClick = (service) => {
    setEditingService(service);
    setFormData(service);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/services/${id}`);
    fetchServices();
  };

  return (
    <div className="admin-services-container">
      <Anavbar />
      <h2>Manage Services</h2>

      {/* Add Service Button */}
      <button className="add-service-btn" onClick={() => { setShowForm(!showForm); setEditingService(null); setFormData({ name: "", desc: "", price: "", rating: "", time: "", location: "", img: "" }); }}>
        {showForm ? "Close Form" : "Add Service"}
      </button>

      {/* Conditional Form */}
      {showForm && (
        <form className="service-form" onSubmit={handleAddOrEdit}>
          <input name="name" placeholder="Service Name" value={formData.name} onChange={handleChange} required />
          <input name="desc" placeholder="Description" value={formData.desc} onChange={handleChange} required />
          <input name="price" placeholder="Price" value={formData.price} onChange={handleChange} required />
          <input name="rating" placeholder="Rating" value={formData.rating} onChange={handleChange} required />
          <input name="time" placeholder="Time" value={formData.time} onChange={handleChange} required />
          <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
          <input name="img" placeholder="Image URL" value={formData.img} onChange={handleChange} required />
          <button type="submit">{editingService ? "Update Service" : "Add Service"}</button>
        </form>
      )}

      {/* Services Table */}
      <table className="services-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Time</th>
            <th>Location</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.desc}</td>
              <td>{s.price}</td>
              <td>{s.rating}</td>
              <td>{s.time}</td>
              <td>{s.location}</td>
              <td><img src={s.img} alt={s.name} width="50" /></td>
              <td>
                <button onClick={() => handleEditClick(s)}>Edit</button>
                <button onClick={() => handleDelete(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
