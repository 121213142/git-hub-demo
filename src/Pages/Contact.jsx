import React, { useEffect } from "react";
import "./Contact.css";
import contactImg from "../assets/contact.png"; 
import CONTACTUS from "../assets/CONTACTUS.jpg"; 
import ScrollReveal from "scrollreveal";

const Contact = () => {
  useEffect(() => {
    ScrollReveal().reveal(".reveal-content", {
      origin: "bottom",
      distance: "40px",
      duration: 1000,
      delay: 200,
      easing: "ease-in-out",
      reset: false
    });
  }, []);

  return (
    
  <>
     <section
            className="contact-hero reveal-content"
            style={{
              backgroundImage: `url(${CONTACTUS})`,
            }}
          >
            <h1> Contact Us</h1>
     </section>
    <section className="contact-section">
      <div className="contact-container">
        {/* Header Section */}
        <div className="contact-header reveal-content">
          <span className="contact-tag">CONTACT US</span>
          <h2>If You Have Any Query, Please <br /> Feel Free Contact Us</h2>
          <p className="contact-desc">
            Feel free to reach out to us for any questions or business inquiries.
          </p>
        </div>

        {/* Main Content: Image + Form (Side by Side) */}
        <div className="contact-main-content reveal-content">
          
          {/* Left Side: Illustration */}
          <div className="contact-image-box">
            <img src={contactImg} alt="Contact Support Illustration" />
          </div>

          {/* Right Side: Form */}
          <div className="contact-form-box">
            <form className="contact-form">
              <div className="input-row">
                <div className="input-field">
                  <label>Your Name</label>
                  <input type="text" placeholder="Enter your name" />
                </div>
                <div className="input-field">
                  <label>Your Email</label>
                  <input type="email" placeholder="Enter your email" />
                </div>
              </div>

              <div className="input-field">
                <label>Subject</label>
                <input type="text" placeholder="Enter the subject" />
              </div>

              <div className="input-field">
                <label>Message</label>
                <textarea rows="5" placeholder="Write your message here"></textarea>
              </div>

              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>

        </div>
      </div>
    </section>
    {/* --- Satellite Map Section --- */}

{/* --- Full Width Gwalior Satellite Map --- */}
<section className="location-map">
  <iframe 
    title="Office Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.8576366551836!2d78.1831102!3d26.2389645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c6c0d000aa77%3A0x61c923526f6515bb!2z4KS44KSC4KSc4KSvIOCKqOCkleCksCwg4KSs4KS_4KSw4KSy4KS-IOCkqOCkleCksCwg4KSX4KWN4KS14KS-4KSy4KS_4KSv4KSwLCDgpK7gpKfgpY0g4KSq4KWN4KSw4KSm4KWH4KS2!5e0!3m2!1shi!2sin!4v1700000000000"
    width="100%" 
    height="450" 
    style={{ border: 0 }} 
    allowFullScreen="" 
    loading="lazy"
  ></iframe>
</section>
  </>
  );
};

export default Contact;