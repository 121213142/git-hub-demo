import React, { useEffect } from "react";
import "./AboutMe.css";
import ScrollReveal from "scrollreveal";
import { FaBuilding, FaTools, FaHandshake, FaStar } from "react-icons/fa";

const AboutMe = () => {
  useEffect(() => {
    ScrollReveal().reveal(".reveal-left", {
      origin: "left",
      distance: "60px",
      duration: 700,
      easing: "ease-in-out",
      interval: 300,
      reset: true,
      cleanup: true,
      viewFactor: 0.2,
    });
    
   ScrollReveal().reveal(".reveal-left 1", {
      origin: "left",
      distance: "60px",
      duration: 700,
      easing: "ease-in-out",
      interval: 300,
      reset: true,
      cleanup: true,
      viewFactor: 0.2,
    });

      
   ScrollReveal().reveal(".reveal-right 1", {
      origin: "left",
      distance: "60px",
      duration: 700,
      easing: "ease-in-out",
      interval: 300,
      reset: true,
      cleanup: true,
      viewFactor: 0.2,
    });

    ScrollReveal().reveal(".reveal-right", {
      origin: "right",
       distance: "60px",
      duration: 700,
      easing: "ease-in-out",
      interval: 300,
      reset: true,
      cleanup: true,
      viewFactor: 0.2,
    });
  }, []);

  return (
    <section className="about-section">
      <h2>About Roots Technology</h2>
      <p className="about-intro">
        Roots Technology is a forward–thinking digital solutions company focused on
        helping businesses grow through innovation, strategy, and modern technology.
        We build reliable and scalable solutions designed for long-term success.
      </p>

      <div className="about-cards">

        <div className="about-card reveal-left 1">
          <FaBuilding className="icon" />
          <h3>Who We Are</h3>
          <p>
            A digital solutions company delivering websites, applications, and
            software systems designed for scalability and sustainable growth.
          </p>
        </div>

        <div className="about-card reveal-left">
          <FaTools className="icon" />
          <h3>What We Do</h3>
          <p>
            We build websites, applications, software systems, and digital
            strategies tailored to each client’s goals.
          </p>
        </div>

        <div className="about-card reveal-right 1">
          <FaHandshake className="icon" />
          <h3>How We Work</h3>
          <p>
            We collaborate closely with clients, understand real challenges, and
            deliver practical solutions aligned with business goals.
          </p>
        </div>

        <div className="about-card reveal-right">
          <FaStar className="icon" />
          <h3>What Makes Us Different</h3>
          <p>
            Research-driven solutions, modern tech, user-first design, and
            performance-focused execution.
          </p>
        </div>

      </div>
    </section>
  );
};

export default AboutMe;
