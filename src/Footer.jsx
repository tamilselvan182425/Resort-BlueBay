import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* About */}
        <div className="footer-section">
          <h3>BlueBay Resort</h3>
          <p>
            BlueBay Resort offers luxury stays, peaceful beach views,
            and world-class services to make your vacation unforgettable.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/resorts">Resorts</Link></li>
            <li><Link to="/Service">Service</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h4>Our Services</h4>
          <ul>
            <li><Link to={'/Resorts'}>Luxury Rooms</Link></li>
            <li><Link to={'/Resorts'}>Beach Access</Link></li>
            <li><Link to={'/Resorts'}>Spa & Wellness</Link></li>
            <li><Link to={'/Resorts'}>Swimming Pool</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: info@bluebayresort.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Beach Road, Goa, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 BlueBay Resort. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
