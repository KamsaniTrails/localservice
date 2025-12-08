import React, { useState } from "react";
import axios from "axios"; 
import "./Services.css";
import Service from "./ser1.jpg";

const servicesData = {
  chittoor: [
    { name: "Electrician", desc: "Fan Repair • Appliance Fixing • Wiring", price: "₹200 - ₹500", rating: "4.7⭐", time: "30–90 mins", dist:"chittoor", img: "https://i.ibb.co/QvV8g3G/electrician.jpg" },
    { name: "Plumber", desc: "Tap Fix • Motor Issue • Pipe Leakage", price: "₹150 - ₹600", rating: "4.6⭐", time: "40–120 mins", dist:"chittoor", img: "https://i.ibb.co/tK6y9yh/plumber.jpg" },
    { name: "House Cleaning", desc: "Home & Office Deep Cleaning", price: "₹500 - ₹2000", rating: "4.8⭐", time: "2–4 hours", dist:"chittoor", img: "https://i.ibb.co/vv6fZym/house-cleaning.jpg" },
    { name: "Delivery Boy", desc: "Pickup & Drop Service", price: "₹50 onwards", rating: "4.9⭐", time: "20–60 mins", dist:"chittoor", img: "https://i.ibb.co/4pFZVbJ/delivery.jpg" },
    { name: "Painter", desc: "Interior & Exterior Painting", price: "₹1000 - ₹5000", rating: "4.5⭐", time: "Depends on area", dist:"chittoor", img: "https://i.ibb.co/Zx2dqDv/painter.jpg" }
  ],
  tirupati: [
    { name: "AC Repair", desc: "Cooling Issue • Gas Refill • Service", price: "₹300 - ₹1200", rating: "4.9⭐", time: "1–3 hours", dist:"tirupati", img: "https://i.ibb.co/Z6XhKHq/ac-repair.jpg" },
    { name: "Carpenter", desc: "Woodwork • Door Fix • Furniture Repair", price: "₹300 - ₹1500", rating: "4.6⭐", time: "1–5 hours", dist:"tirupati", img: "https://i.ibb.co/vq2Xv7t/carpenter.jpg" }
  ],
  hyderabad: [
    { name: "Laptop Repair", desc: "OS Install • Display Issue • Battery Replace", price: "₹500 - ₹2000", rating: "4.7⭐", time: "1–3 hours", dist:"hyderabad", img: "https://i.ibb.co/0M2Vfx3/laptop.jpg" },
    { name: "Mechanic", desc: "Bike & Car General Servicing at Doorstep", price: "₹300 - ₹1500", rating: "4.6⭐", time: "1–4 hours", dist:"hyderabad", img: "https://i.ibb.co/6XqJtR3/mechanic.jpg" }
  ]
};

export default function Services() {
  const [location, setLocation] = useState("");
  const [services, setServices] = useState(Object.values(servicesData).flat());
  const [openForm, setOpenForm] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({ username: "", mobile: "", address: "" });

  const handleSearch = () => {
    const loc = location.trim().toLowerCase();
    if(!loc){
      setServices(Object.values(servicesData).flat());
    } else {
      const matchedServices = Object.keys(servicesData)
        .filter(key => key.includes(loc))
        .map(key => servicesData[key])
        .flat();
      setServices(matchedServices.length > 0 ? matchedServices : []);
    }
  };

  const handleBookNow = (service) => {
    setSelectedService(service);
    setOpenForm(true);
    setShowSuccess(false);
    setShowPayment(false);
    setFormData({ username: "", mobile: "", address: "" });
  };

  const inputHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitBookingForm = (e) => {
    e.preventDefault();
    if(!formData.username || !formData.mobile || !formData.address){
      alert("Please fill all fields");
      return;
    }
    setOpenForm(false);
    setShowPayment(true);
  };

  const handleCashPayment = async () => {
    try {
      const response = await axios.post("http://localhost:5000/api/bookings", {
        ...formData,
        serviceName: selectedService.name,
        location: selectedService.dist,
        price: selectedService.price,
        paymentMethod: "Cash on Delivery"
      });
      if(response.status === 201){
        alert(`Booking confirmed! Total: ${selectedService.price} (Cash on Delivery)`);
        resetAll();
        setShowSuccess(true);
      }
    } catch(err){
      console.error(err);
      alert("Failed to confirm booking");
    }
  };

  const handleOnlinePayment = async (method) => {
    alert(`Redirecting to ${method} payment page... Total: ${selectedService.price}`);
    try {
      const response = await axios.post("http://localhost:5000/api/bookings", {
        ...formData,
        serviceName: selectedService.name,
        location: selectedService.dist,
        price: selectedService.price,
        paymentMethod: method
      });
      if(response.status === 201){
        alert(`Booking successful via ${method}!`);
        resetAll();
        setShowSuccess(true);
      }
    } catch(err){
      console.error(err);
      alert("Payment failed, please try again");
    }
  };

  const resetAll = () => {
    setFormData({ username: "", mobile: "", address: "" });
    setSelectedService(null);
    setOpenForm(false);
    setShowPayment(false);
  };

  return (
    <div>
      {/* Top Section */}
      <div className="services-container">
        <div className="services-text">
          <h2>Our Professional Services</h2>
          <p>We provide verified and trusted home services across different locations. Whether you need a plumber, technician, or household support — everything is available in one place.</p>
        </div>
        <div className="services-image">
          <img src={Service} alt="services" />
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-center">
        <input type="text" placeholder="Enter location (Chittoor / Tirupati / Hyderabad)" value={location} onChange={(e)=>setLocation(e.target.value)} />
        <button onClick={handleSearch}>Search</button>
      </div>

      {/* Services Grid */}
      <div className="grid-container">
        {services.length > 0 ? services.map((s, i) => (
          <div className="service-card" key={i}>
            <img src={s.img} alt={s.name} />
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
            <p className="price">Price: {s.price}</p>
            <p className="rating-time">
              <span>⭐ {s.rating}</span> | <span>{s.time}</span>
            </p>
            <p className="district">{s.dist}</p>
            <button className="book-btn" onClick={()=>handleBookNow(s)}>Book Now</button>
          </div>
        )) : <h2 className="no-service">No services found for this location.</h2>}
      </div>

      {/* Booking Form Popup */}
      {openForm && selectedService && (
        <div className="popup-overlay">
          <div className="popup-card">
            <h2>Fill Your Details</h2>
            <form onSubmit={submitBookingForm}>
              <label>Full Name *</label>
              <input type="text" name="username" value={formData.username} onChange={inputHandler} required />

              <label>Mobile Number *</label>
              <input type="tel" name="mobile" value={formData.mobile} onChange={inputHandler} required />

              <label>Address *</label>
              <input type="text" name="address" value={formData.address} onChange={inputHandler} required />

              <label>Selected Service</label>
              <input type="text" value={selectedService.name} readOnly />

              <label>Location</label>
              <input type="text" value={selectedService.dist} readOnly />

              <label>Price</label>
              <input type="text" value={selectedService.price} readOnly />

              <div className="btn-row">
                <button className="confirm" type="submit">Proceed to Payment</button>
                <button className="close" type="button" onClick={()=>setOpenForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payment Popup */}
      {showPayment && selectedService && (
        <div className="payment-popup">
          <div className="payment-card">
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
            <button onClick={()=>setShowSuccess(false)}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
}
