
import { createBooking } from "./api/bookingApi";



import React, { useEffect, useRef, useState } from "react";
import "./about.css";



/* Image imports */
import heroImg from "../assets/pexels-quintingellar-2199293.jpg";
import logisticsImg from "../assets/logistics-in-india-1080x675.webp";
import img0008 from "../assets/IMG-20251202-WA0008.jpg";
import img0010 from "../assets/IMG-20251202-WA0010.jpg";
import img0007 from "../assets/IMG-20251202-WA0007.jpg";
import img0005 from "../assets/IMG-20251202-WA0005.jpg";
import img0004 from "../assets/IMG-20251202-WA0004.jpg";
import img0003 from "../assets/IMG-20251202-WA0003.jpg";
/* ================= IMAGE IMPORTS ================= */
import mapTN from "../assets/administrative-and-political-map-of-indian-state-of-tamil-nadu-india-RA25MF.jpg";
import mapKL from "../assets/administrative-and-political-map-of-indian-state-of-kerala-india-R9YNK7.jpg";
import mapKA from "../assets/images.jpeg";

import tnErode from "../assets/erode-slider.png";
import tnCoimbatore from "../assets/coim.jpg";
import tnChennai from "../assets/21chennai11.jpg";

import klKochi from "../assets/kochi.jpg";
import klKollam from "../assets/kollam.jpg";
import klThrissur from "../assets/Ernakulam-City.291Z.png";

import kaBangalore from "../assets/why-bangalore-is-best-city-to-live-in-1200x900.webp";
import kaMysore from "../assets/mysore.jpg";
import kaGokarna from "../assets/ko.jpg";



/* Service data */
const serviceData = {
  logistics: {
    title: "Logistics Support",
    desc: "End-to-end logistics solutions with tracking and timely delivery.",
    feedback: "Excellent logistics planning and on-time delivery.",
    client: "Ayush Ranjan",
    company: "Ranjan Enterprise",
    phone: "📞 +91 90000 11111",
    email: "✉ logistics@greenlogistics.com",
  },
  local: {
    title: "Local Transport",
    desc: "Fast and reliable city & short-distance transport services.",
    feedback: "Very fast local delivery and polite drivers.",
    client: "Rohit Kumar",
    company: "RK Traders",
    phone: "📞 +91 90000 22222",
    email: "✉ local@greenlogistics.com",
  },
  heavy: {
    title: "Heavy Load Transport",
    desc: "Safe movement of machinery and heavy industrial goods.",
    feedback: "Handled heavy machines safely without damage.",
    client: "Suresh Patel",
    company: "Patel Industries",
    phone: "📞 +91 90000 33333",
    email: "✉ heavy@greenlogistics.com",
  },
  storage: {
    title: "Lower Load Storage",
    desc: "Short-term storage solutions with full security.",
    feedback: "Affordable storage with good maintenance.",
    client: "Ankit Verma",
    company: "AV Suppliers",
    phone: "📞 +91 90000 44444",
    email: "✉ storage@greenlogistics.com",
  },
  warehouse: {
    title: "Warehouse Storage",
    desc: "Large-scale warehouse facilities with inventory control.",
    feedback: "Well-managed warehouse and easy access.",
    client: "Neha Sharma",
    company: "NS Exports",
    phone: "📞 +91 90000 55555",
    email: "✉ warehouse@greenlogistics.com",
  },
  supply: {
    title: "Supply Chain Management",
    desc: "Complete supply chain planning and execution.",
    feedback: "Improved our business efficiency greatly.",
    client: "Vikram Singh",
    company: "VS Corp",
    phone: "📞 +91 90000 66666",
    email: "✉ supply@greenlogistics.com",
  },
};

export default function GreenLogistics() {
  const [serviceModal, setServiceModal] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingMessageVisible, setBookingMessageVisible] = useState(false);
  const bookingFormRef = useRef(null);
  const serviceModalRef = useRef(null);
  const bookingModalRef = useRef(null);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => setYear(new Date().getFullYear()), []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setServiceModal(null);
        setBookingOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (serviceModal && serviceModalRef.current && e.target === serviceModalRef.current) {
        setServiceModal(null);
      }
      if (bookingOpen && bookingModalRef.current && e.target === bookingModalRef.current) {
        closeBookingModal();
      }
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, [serviceModal, bookingOpen]);

  function openModal(key) {
    setServiceModal(key);
  }
  function closeModal() {
    setServiceModal(null);
  }
  function openBooking() {
    setBookingOpen(true);
    setBookingMessageVisible(false);
    bookingFormRef.current?.reset();
  }
  function closeBookingModal() {
    setBookingOpen(false);
    setBookingMessageVisible(false);
    bookingFormRef.current?.reset();
  }

async function handleBookingSubmit(e) {
  e.preventDefault();

  const formData = new FormData(e.target);

  const bookingData = {
    customerName: formData.get("name"),
    pickupLocation: formData.get("pickup"),
    deliveryLocation: formData.get("delivery"),
    weight: formData.get("weight"),
    contactNumber: formData.get("contact"),
  };

  try {
    await createBooking(bookingData);
    setBookingMessageVisible(true);
    setTimeout(() => closeBookingModal(), 3000);
  } catch (error) {
    alert("❌ Booking failed. Backend not connected.");
    console.error(error);
  }
};



  
const openMap = (place) => {
  const maps = {
    tamilnadu: "https://www.google.com/maps/place/Tamil+Nadu",
    kerala: "https://www.google.com/maps/place/Kerala",
    karnataka: "https://www.google.com/maps/place/Karnataka",

    erode: "https://www.google.com/maps/place/Erode",
    coimbatore: "https://www.google.com/maps/place/Coimbatore",
    chennai: "https://www.google.com/maps/place/Chennai",

    kochi: "https://www.google.com/maps/place/Kochi",
    kollam: "https://www.google.com/maps/place/Kollam",
    thrissur: "https://www.google.com/maps/place/Thrissur",

    bangalore: "https://www.google.com/maps/place/Bangalore",
    mysore: "https://www.google.com/maps/place/Mysore",
    gokarna: "https://www.google.com/maps/place/Gokarna",
  };

  if (maps[place]) {
    window.open(maps[place], "_blank");
  }
};

  return (
    <div className="App">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">GREEN LOGISTICS</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#routes">Routes</a></li>
          <li><a href="#about">About</a></li>
          <li>
            <a href="#booking" className="nav-btn" onClick={(e)=>{e.preventDefault();openBooking();}}>Booking</a>
          </li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="menu-btn">☰</div>
      </nav>

      {/* HERO */}
      <section
  className="hero"
  id="home"
  style={{
    backgroundImage: `url(${heroImg})`,
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat"
  }}
>

        <div className="hero-content">
          <h1>Fast &amp; Safe<br />Delivery</h1>
          <p>Trusted logistics service across India</p>
          <button id="heroBooking" className="hero-btn btn" onClick={openBooking}>Book Now</button>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <h2>Our Services</h2>
        <div className="service-grid">
          <div className="card" onClick={() => openModal("logistics")}>
            <img src={logisticsImg} alt="Logistics" /><h3>Logistics Support</h3>
          </div>
          <div className="card" onClick={() => openModal("local")}>
            <img src={img0008} alt="Local" /><h3>Local Transport</h3>
          </div>
          <div className="card" onClick={() => openModal("heavy")}>
            <img src={img0010} alt="Heavy" /><h3>Heavy Load Transport</h3>
          </div>
          <div className="card" onClick={() => openModal("storage")}>
            <img src={img0007} alt="Storage" /><h3>Lower Load Storage</h3>
          </div>
          <div className="card" onClick={() => openModal("warehouse")}>
            <img src={img0005} alt="Warehouse" /><h3>Warehouse Storage</h3>
          </div>
          <div className="card" onClick={() => openModal("supply")}>
            <img src={img0004} alt="Supply" /><h3>Supply Chain Mgmt</h3>
          </div>
        </div>
      </section>

      {/* SERVICE MODAL */}
      {serviceModal && (
        <div className="modal" ref={serviceModalRef}>
          <div className="modal-content" role="dialog" aria-modal="true">
            <span className="close" onClick={closeModal}>&times;</span>
            <h2>{serviceData[serviceModal].title}</h2>
            <p>{serviceData[serviceModal].desc}</p>
            <div className="feedback-box">
              <p>{serviceData[serviceModal].feedback}</p>
              <h4>— {serviceData[serviceModal].client}</h4>
              <small>{serviceData[serviceModal].company}</small>
            </div>
            <div className="contact-box">
              <h3>Contact Us</h3>
              <p>{serviceData[serviceModal].phone}</p>
              <p>{serviceData[serviceModal].email}</p>
            </div>
            <form className="feedback-form" onSubmit={(e)=>e.preventDefault()}>
              <h3>Give Your Feedback</h3>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Feedback" required></textarea>
              <button type="submit">Submit Feedback</button>
            </form>
          </div>
        </div>
      )}

      {/* ROUTES */}
            <h3 className="state-title">Our Main State Branches</h3>
           <div className="routes-grid">
        <div className="route-card" onClick={() => openMap("tamilnadu")}>
          <img src={mapTN} alt="Tamil Nadu" />
          <h3>Tamil Nadu</h3>
        </div>

        <div className="route-card" onClick={() => openMap("kerala")}>
          <img src={mapKL} alt="Kerala" />
          <h3>Kerala</h3>
        </div>

        <div className="route-card" onClick={() => openMap("karnataka")}>
          <img src={mapKA} alt="Karnataka" />
          <h3>Karnataka</h3>
        </div>
      </div>

      {/* ================= TAMIL NADU ================= */}
      <h3 className="state-title">Tamil Nadu Branches</h3>
      <div className="routes-grid">
        <div className="route-card" onClick={() => openMap("erode")}>
          <img src={tnErode} alt="Erode" />
          <h4>Erode</h4>
        </div>

        <div className="route-card" onClick={() => openMap("coimbatore")}>
          <img src={tnCoimbatore} alt="Coimbatore" />
          <h4>Coimbatore</h4>
        </div>

        <div className="route-card" onClick={() => openMap("chennai")}>
          <img src={tnChennai} alt="Chennai" />
          <h4>Chennai</h4>
        </div>
      </div>

      {/* ================= KERALA ================= */}
      <h3 className="state-title">Kerala Branches</h3>
      <div className="routes-grid">
        <div className="route-card" onClick={() => openMap("kochi")}>
          <img src={klKochi} alt="Kochi" />
          <h4>Kochi</h4>
        </div>

        <div className="route-card" onClick={() => openMap("kollam")}>
          <img src={klKollam} alt="Kollam" />
          <h4>Kollam</h4>
        </div>

        <div className="route-card" onClick={() => openMap("thrissur")}>
          <img src={klThrissur} alt="Thrissur" />
          <h4>Thrissur</h4>
        </div>
      </div>

      {/* ================= KARNATAKA ================= */}
      <h3 className="state-title">Karnataka Branches</h3>
      <div className="routes-grid">
        <div className="route-card" onClick={() => openMap("bangalore")}>
          <img src={kaBangalore} alt="Bangalore" />
          <h4>Bangalore</h4>
        </div>

        <div className="route-card" onClick={() => openMap("mysore")}>
          <img src={kaMysore} alt="Mysore" />
          <h4>Mysore</h4>
        </div>

        <div className="route-card" onClick={() => openMap("gokarna")}>
          <img src={kaGokarna} alt="Gokarna" />
          <h4>Gokarna</h4>
        </div>
      </div>
    


      {/* ABOUT */}
      <section className="about" id="about">
        <div className="about-text">
          <h2>About Our Company</h2>
          <p>Green Logistics is one of Tamil Nadu's trusted transport and logistics service providers. With over <strong>10+ years of experience</strong>, we deliver goods safely, on-time, and with guaranteed reliability. Our network covers major cities, industrial locations, and rural areas across India.</p>
          <p>We provide a complete logistics solution including container services, warehousing, heavy load transport, long-distance trucking, and supply chain management. Our mission is to keep your business moving smoothly and efficiently.</p>
          <ul>
            <li>24/7 customer service &amp; live tracking</li>
            <li>Experienced drivers and trained team</li>
            <li>Secure delivery with perfect documentation</li>
            <li>Fast response for emergency transport</li>
            <li>Safe warehouse storage options</li>
          </ul>
        </div>
        <div className="about-img"><img src={img0003} alt="Team" /></div>
      </section>

      {/* BOOKING MODAL */}
      {bookingOpen && (
        <div className="modal" ref={bookingModalRef}>
          <div className="modal-content" role="dialog" aria-modal="true">
            <span className="close" onClick={closeBookingModal}>&times;</span>
            <h2>Online Booking</h2>
            <div className="offer-box">🎉 <strong>ONLINE OFFER</strong><br />Get <span>20% DISCOUNT</span> on every booking</div>
            <form ref={bookingFormRef} onSubmit={handleBookingSubmit}>
              <input type="text" name="name" placeholder="Customer Name" required />
              <input type="text" name="pickup" placeholder="Pickup Location" required />
              <input type="text" name="delivery" placeholder="Delivery Location" required />
              <input type="number" name="weight" placeholder="Weight (kg)" required />
              <input type="text" name="contact" placeholder="Contact Number" required />
              <button type="submit">Book Now &amp; Save 20%</button>
            </form>
            {bookingMessageVisible && <p id="bookingMessage">✅ Booking Successful! <br />🎁 You saved 20% on this order.</p>}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="site-footer" id="contact">
        <div className="footer-container">
          <div className="footer-brand">
            <h2 className="footer-logo">Green Logistics</h2>
            <p>India's trusted transport &amp; logistics service.</p>
            <p>Serving 21,000+ PIN codes across India.</p>
            <div className="social-icons">
              <a id="facebook" onClick={()=>window.open("https://www.facebook.com","_blank")}>f</a>
              <a id="instagram" onClick={()=>window.open("https://www.instagram.com","_blank")}>in</a>
              <a id="youtube" onClick={()=>window.open("https://www.youtube.com","_blank")}>▶</a>
              <a id="linkedin" onClick={()=>window.open("https://www.linkedin.com","_blank")}>li</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Account</h4>
            <a href="#">Terms Of Use</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Cookie Policy</a>
            <a href="#">Help &amp; Support</a>
          </div>
          <div className="footer-col">
            <h4>Menu</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
            <a href="#booking" onClick={(e)=>{e.preventDefault();openBooking();}}>Booking</a>
          </div>
        
              <div className="footer-col">
            <h4>Office</h4>
            <p>
              5th Floor, Capital Business Park,<br />
              Badshahpur Sohna Rd Hwy,<br />
              Sector 48, Gurugram,<br />
              Haryana 122003
            </p>
            <p>📧 support@greenlogistics.com</p>
            <p>📞 +91 98765 43210</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© <span id="year">{year}</span> Green Logistics Pvt Ltd. All rights reserved.</p>
          <div className="bottom-links">
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  );
}