// 📌 AboutRT.jsx
import React, { useEffect, useState } from "react";
import "./Service.css";
import ScrollReveal from "scrollreveal";

// 📌 Images
import about from "../assets/about.jpg";
import website from "../assets/website.jpg";
import application from "../assets/application.png";
import social from "../assets/social.jpg";
import software from "../assets/software.png";
import mobileapp from "../assets/mobileapp.jpg";
import uiux from "../assets/uiux.jpg";

const Service = () => {
 

  useEffect(() => {
    ScrollReveal().reveal(".reveal", {
      duration: 500,
      distance: "40px",
      origin: "bottom",
      easing: "ease-in-out",
      interval: 200,
      reset: false,
      cleanup: true,
      viewFactor: 0.2,
    });
  }, []);

  

/*
const Service = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    ScrollReveal().reveal(".reveal", {
      duration: 500,
      distance: "40px",
      origin: "bottom",
      easing: "ease-in-out",
      interval: 200,
      reset: false,
      cleanup: true,
      viewFactor: 0.2,
    });
  }, []);

  useEffect(() => {
    if (!slides.length) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

*/
  return (
    <section className="aboutRT-section">

      {/* ⭐ CENTERED HEADING AREA */}
      <div className="aboutRT-header reveal">
       
        <h2>Our Services</h2>
  <p>
    From designing seamless user experiences to building scalable applications 
    and growth-focused strategies — we turn ideas into powerful digital outcomes.
  </p>
      </div>

      <div className="aboutRT-main">

        {/* 📌 LEFT IMAGE */}
        <div className="aboutRT-image reveal">
          <img src={about} alt="Roots Technology Workspace" />
        </div>

        {/* 📌 RIGHT SIDE CONTENT */}
        <div className="aboutRT-content reveal">

          <div className="aboutRT-services">

            <div className="service-card reveal">
              <img src={website} alt="" className="service-icon-img" />
              <h3>Website Development</h3>
              <p>Responsive & user-friendly websites for performance & impact.</p>
            </div>

            <div className="service-card reveal">
              <img src={application} alt="" className="service-icon-img" />
              <h3>Application Development</h3>
              <p>Mobile & desktop applications designed around your goals.</p>
            </div>

            <div className="service-card reveal">
              <img src={social} alt="" className="service-icon-img" />
              <h3>Social Media Management</h3>
              <p>Grow visibility & build authority with strategic content.</p>
            </div>

            <div className="service-card reveal">
              <img src={software} alt="" className="service-icon-img" />
              <h3>Software Solutions</h3>
              <p>Automation & tailored software that solves challenges.</p>
            </div>

            <div className="service-card reveal">
              <img src={mobileapp} alt="" className="service-icon-img" />
              <h3>Mobile App Development</h3>
           <p>Mobile & desktop applications built for performance, scalability, and seamless user experience.</p>

            </div>

               <div className="service-card reveal">
         <img src={uiux} alt="" className="service-icon-img" />
        <h3>UI / UX Design</h3>
         <p>Crafting intuitive, visually engaging & user-focused designs for seamless digital experiences.</p>
        </div>


          </div>

        </div>
      </div>
   
    </section>
  );

};

export default Service;
