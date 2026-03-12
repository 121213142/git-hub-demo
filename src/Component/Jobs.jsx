import { useParams } from "react-router-dom";
import { useEffect } from "react";
import ScrollReveal from "scrollreveal";
import Social from "./Social";
import "./Jobs.css";

import ITJOBS from "../assets/ITJOBS.jpg";
import java from "../assets/java.png";
import frontend from "../assets/Fronted.webp";
import backend from "../assets/backend.webp";
import fullstack from "../assets/fullstack.png";
import reactNative from "../assets/ReactNative.jpg";
import dataAnalytics from "../assets/dataAnalytics.webp";
import ios from "../assets/ios.webp";
import uiux from "../assets/ui_ux_design.png";
import technical from "../assets/technical.jpg";

const Jobs = () => {
  const { category } = useParams();

  /* 🔁 Animations */
  useEffect(() => {
    ScrollReveal().reveal(".sr-img", {
      duration: 700,
      distance: "40px",
      origin: "top",
      interval: 150,
      easing: "ease-in-out",
      reset: false,
      viewFactor: 0.2,
    });

    ScrollReveal().reveal(".sr-left", {
      origin: "left",
      distance: "50px",
      duration: 800,
      easing: "ease-in-out",
      reset: true,
      viewFactor: 0.2,
    });

    ScrollReveal().reveal(".sr-item", {
      duration: 700,
      distance: "60px",
      origin: "bottom",
      interval: 120,
      opacity: 0,
      scale: 0.95,
      easing: "ease-out",
      reset: true,
      viewFactor: 0.2,
    });
  }, []);

  /* 🔀 ROUTING LOGIC */
  if (category === "social") {
    return <Social />;
  }

 

  /* ✅ IT PAGE (DEFAULT) */
  return (
    <div className="jobs-page">
      {/* HERO */}
      <section
        className="jobs-hero"
        style={{ backgroundImage: `url(${ITJOBS})` }}
      >
        <p>Empowering businesses with cutting-edge IT infrastructure and scalable technology solutions.</p>
      </section>

      {/* IT ROLES */}
      <section className="it-roles">
        <h2>IT Roles We Hire For</h2>
        <p className="it-roles-desc">
          We provide skilled IT professionals across multiple technologies to
          help companies build scalable and high-performance digital solutions.
        </p>

        <div className="it-roles-grid">
          <Role img={java} title="Java Developer" />
          <Role img={frontend} title="Frontend Developer" />
          <Role img={backend} title="Backend Developer" />
          <Role img={fullstack} title="Full Stack Developer" />
          <Role img={reactNative} title="React Native Developer" />
          <Role img={dataAnalytics} title="Data Analytics" />
          <Role img={ios} title="iOS Developer" />
          <Role img={uiux} title="UI / UX Designer" />
          <Role img={technical} title="Technical Support" />
        </div>
      </section>

      {/* WHY US */}
      <section className="why-stats">
        <div className="why-left sr-left">
          <h2>Why Choose Our IT Services?</h2>
          <p>
            We help businesses build scalable, secure, and high-performance
            digital products using modern technologies and best practices.
          </p>

          <ul className="benefits-list">
    <li>
      <div className="icon-box">
        {/* Software Icon SVG */}
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></svg>
      </div>
      Custom Software Development
    </li>
    <li>
      <div className="icon-box">
        {/* Cloud/Infrastructure Icon SVG */}
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" /></svg>
      </div>
      Cloud Infrastructure & Security
    </li>
    <li>
      <div className="icon-box">
        {/* Support Icon SVG */}
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
      </div>
      24/7 Technical Support
    </li>
  </ul>

  <button className="contact-btn">Get Started</button>
        </div>

        <div className="why-right">
          <Stat icon="fa-award" value="10+" label="Years of Experience" />
          <Stat icon="fa-users-gear" value="50+" label="Team Members" />
          <Stat icon="fa-users" value="300+" label="Satisfied Clients" />
          <Stat icon="fa-check" value="150+" label="Projects Completed" />
        </div>
      </section>
    </div>
  );
};

/* 🔹 Small reusable components (clean code) */
const Role = ({ img, title }) => (
  <div className="role-card sr-img">
    <img src={img} alt={title} />
    <h3>{title}</h3>
    <p className="define">
      Roots delivers skilled {title}s who help businesses grow with reliable,
      scalable solutions.
    </p>
  </div>
);

const Stat = ({ icon, value, label }) => (
  <div className="stat-box sr-item">
    <i className={`fa-solid ${icon}`}></i>
    <h4>{value}</h4>
    <span>{label}</span>
  </div>
);

export default Jobs;
