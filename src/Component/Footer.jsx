// 📌 src/components/Footer.jsx
import React from "react";
import "./Footer.css";
import { FaTwitter, FaFacebookF, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import logo from "../assets/image.png";
const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-logo">
                <img src={logo} alt="RootsHire Logo" />
              </div>

      <div className="footer-container">

        {/* Address */}
        <div className="footer-section">
          <h3>Address</h3>
          <p>📍 88/1 Station, near Birla Nagar, Sanjay Nagar, Gadhiapura,<br/>
          Gwalior, Madhya Pradesh 474004</p>
          <p>📞 +91 877 060 9424</p>
          <p>📧 hrrootstechnology@gmail.com</p>

          {/* Social Icons */}
          <div className="social-icons">
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaYoutube /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Our Services</li>
            <li>Terms & Condition</li>
            <li>Support</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-section">
          <h3>Newsletter</h3>
          <div className="newsletter-wrapper">
            <input type="email" placeholder="Your email" />
            <button className="newsletter-btn">SignUp</button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Roots Technology, All Rights Reserved.</p>
        <p>Designed by <span>Roots Technology</span></p>
      </div>

    </footer>
  );
};

export default Footer;
