import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";

// User Components
import Navbar from "./components/Navbar";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Home from "./pages/user/Home";
import Services from "./pages/user/Services";
import About from "./pages/user/About";
import Contact from "./pages/user/Contact";
import Footer from "./components/Footer";
import Bookings from "./pages/user/Bookings";

// Admin
import Adminav from "./pages/admin/Anavbar";
import ABookings from "./pages/admin/Bookings";
import Aservice from "./pages/admin/Aservices";
import Acontact from "./pages/admin/Acontact";

function Layout({ adminLoggedIn, setAdminLoggedIn }) {
  const location = useLocation();
  const role = localStorage.getItem("role");

  const showAdminNav = role === "admin" && location.pathname.startsWith("/admin");
  const showUserNav = role !== "admin" && !location.pathname.startsWith("/admin");

  return (
    <>
      {showAdminNav && <Adminav setAdminLoggedIn={setAdminLoggedIn} />}
      {showUserNav && <Navbar />}

      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ADMIN */}
          <Route path="/admin/services" element={<Aservice />} />
          <Route path="/admin/bookings" element={<ABookings />} />
          <Route path="/admin/contacts" element={<Acontact />} />
        </Routes>
      </div>

      {showUserNav && <Footer />}
    </>
  );
}

function App() {
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      <Layout adminLoggedIn={adminLoggedIn} setAdminLoggedIn={setAdminLoggedIn} />
    </BrowserRouter>
  );
}

export default App;


