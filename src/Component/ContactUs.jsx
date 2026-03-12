import React from 'react';
import './ContactUs.css';
import Support from "../assets/Support.png"; // Make sure your image name is correct
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const ContactUs = () => {
  return (
    <div className="contact-main-wrapper">
      <div className="contact-container-card">
        
        {/* Left Section: Info */}
        <div className="contact-left-box">
          <h2 className="heading-text">Get In Touch</h2>

          <p className="sub-heading-description">
            We're here to help! Send us a message or reach out through 
            our contact details, and we'll get back to you as soon as possible.
          </p>
          
          <div className="contact-info-list">
            <div className="info-row">
              <div className="icon-wrapper navy-bg">
                <Phone size={16} color="white" />
              </div>
              <div className="info-text">
                <p className="label navy-text">Phone</p>
                <p className="value">+91 9876543210</p>
              </div>
            </div>

            <div className="info-row">
              <div className="icon-wrapper navy-bg">
                <Mail size={16} color="white" />
              </div>
              <div className="info-text">
                <p className="label pink-text">Email</p>
                <p className="value pink-text">support@rootstechnology.com</p>
              </div>
            </div>

            <div className="info-row">
              <div className="icon-wrapper navy-bg">
                <MapPin size={16} color="white" />
              </div>
              <div className="info-text">
                <p className="label navy-text">Location</p>
                <p className="value">Gwalior, Madhya Pradesh, India</p>
              </div>
            </div>
        
            <div className="info-row">
              <div className="icon-wrapper navy-bg">
                <Clock size={16} color="white" />
              </div>
              <div className="info-text">
                <p className="label navy-text">Working Hours</p>
                <p className="value">Mon - Sat : 10:00 AM - 6:00 PM</p>
              </div>
            </div>

          
          </div>

          {/* Background Support Illustration */}
          <div className="support-img-container">
            <img src={Support} alt="Support" />
          </div>
        </div>

        {/* Right Section: Form */}
        <div className="contact-right-box">
          <h2 className="heading-text">Send Us A Message</h2>
          <form className="message-form">
            <input type="text" placeholder="Your Name" className="contact-input" />
            <input type="email" placeholder="Your Email" className="contact-input" />
            <input type="text" placeholder="Phone Number" className="contact-input" />
            
            <select className="contact-input select-field">
              <option>Other Inquiry</option>
              <option>Project Inquiry</option>
              <option>Feedback</option>
            </select>
            
            <textarea placeholder="Write your message..." className="contact-textarea"></textarea>
            
            <div className="button-group">
              <button type="submit" className="send-btn">Send Message</button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default ContactUs;