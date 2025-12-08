import React, { useState } from "react";
import axios from "axios";
import "./Booking.css";

const allServices = [
  { id: 1, name: "Electrician", desc: "Fan installation • Wiring • Switchboard fixing", location: "Chittoor", price: "₹200 - ₹500" },
  { id: 2, name: "Plumber", desc: "Leak fix • Tap repair • Bathroom fittings", location: "Tirupati", price: "₹300 - ₹800" },
  { id: 3, name: "Painter", desc: "Interior painting • Wall design • Exterior coating", location: "Chittoor", price: "₹1500 - ₹4000" },
  { id: 4, name: "Carpenter", desc: "Furniture work • Door fixing • Shelf installation", location: "Kadapa", price: "₹500 - ₹1500" }
];

export default function Bookings() {
  const [search, setSearch] = useState("");
  const [openForm, setOpenForm] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [formData, setFormData] = useState({ username: "", mobile: "", address: "" });
  const [showSuccess, setShowSuccess] = useState(false);

  // Filter services based on search
  const filteredServices = allServices.filter(service =>
    service.location.toLowerCase().includes(search.toLowerCase())
  );

  // Open booking form
  const handleBookNow = (service) => {
    setSelectedService(service);
    setOpenForm(true);
    setFormData({ username: "", mobile: "", address: "" });
  };

  // Form input handler
  const inputHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit booking form → open payment popup
  const submitBookingForm = (e) => {
    e.preventDefault();
    if (!formData.username || !formData.mobile || !formData.address) {
      alert("Please fill all fields");
      return;
    }
    setOpenForm(false);
    setShowPayment(true);
  };

  // Cash on Delivery
  const handleCashPayment = async () => {
    try {
      const response = await axios.post("http://localhost:5000/api/bookings", {
        ...formData,
        serviceName: selectedService.name,
        location: selectedService.location,
        price: selectedService.price,
        paymentMethod: "Cash on Delivery"
      });
      if (response.status === 201) {
        alert(`Booking confirmed! Total: ${selectedService.price} (Cash on Delivery)`);
        resetAll();
      }
    } catch (err) {
      console.error(err);
      alert("Failed to confirm booking");
    }
  };

  // Online Payment (mock)
  const handleOnlinePayment = async (method) => {
    alert(`Redirecting to ${method} payment page... Total: ${selectedService.price}`);
    try {
      const response = await axios.post("http://localhost:5000/api/bookings", {
        ...formData,
        serviceName: selectedService.name,
        location: selectedService.location,
        price: selectedService.price,
        paymentMethod: method
      });
      if (response.status === 201) {
        alert(`Booking successful via ${method}!`);
        resetAll();
      }
    } catch (err) {
      console.error(err);
      alert("Payment failed, please try again");
    }
  };

  // Reset all states
  const resetAll = () => {
    setFormData({ username: "", mobile: "", address: "" });
    setSelectedService(null);
    setOpenForm(false);
    setShowPayment(false);
    setShowSuccess(false);
  };

  return (
    <div className="booking-page">
      <h1 className="main-heading">Book Your Service</h1>

      {/* Search */}
      <div className="search-area">
        <input 
          type="text" 
          placeholder="Search by Location or District..."
          value={search} 
          onChange={(e)=>setSearch(e.target.value)}
        />
      </div>

      {/* Services */}
      <div className="service-container">
        {filteredServices.length > 0 ? filteredServices.map(service => (
          <div className="service-box" key={service.id}>
            <h2>{service.name}</h2>
            <p>{service.desc}</p>
            <span className="loc">📍 {service.location}</span>
            <h4>{service.price}</h4>
            <button className="book-btn" onClick={()=>handleBookNow(service)}>Book Now</button>
          </div>
        )) : <p className="no-data">No services found</p>}
      </div>

      {/* Booking Form */}
      {openForm && selectedService && (
        <div className="popup-overlay">
          <div className="popup-card">
            <h2>Fill Your Details</h2>
            <form onSubmit={submitBookingForm}>
              <label>Full Name *</label>
              <input type="text" name="username" value={formData.username} onChange={inputHandler} required />

              <label>Mobile Number *</label>
              <input type="tel" name="mobile" pattern="[0-9]{10}" value={formData.mobile} onChange={inputHandler} required />

              <label>Address *</label>
              <input type="text" name="address" value={formData.address} onChange={inputHandler} required />

              <label>Selected Service</label>
              <input type="text" value={selectedService.name} readOnly />

              <label>Location</label>
              <input type="text" value={selectedService.location} readOnly />

              <label>Price</label>
              <input type="text" value={selectedService.price} readOnly />

              <div className="btn-row">
                <button className="confirm" type="submit">Proceed to Payment</button>
                <button type="button" className="close" onClick={resetAll}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payment Popup */}
      {showPayment && selectedService && (
        <div className="popup-overlay">
          <div className="popup-card">
            <h2>Choose Payment Method</h2>
            <p>Total Amount: <b>{selectedService.price}</b></p>
            <button className="confirm" onClick={handleCashPayment}>Cash on Delivery</button>
            <button className="confirm" onClick={()=>handleOnlinePayment("Google Pay")}>Pay via Google Pay</button>
            <button className="confirm" onClick={()=>handleOnlinePayment("PhonePe")}>Pay via PhonePe</button>
            <button className="close" onClick={resetAll}>Cancel</button>
          </div>
        </div>
      )}

      {/* Success Message */}
      {showSuccess && selectedService && (
        <div className="success-popup">
          <div className="success-box">
            <h2>🎉 Booking Confirmed!</h2>
            <p>Your service <b>{selectedService.name}</b> has been successfully booked.</p>
            <p>We will contact you shortly.</p>
            <button onClick={resetAll}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
}
