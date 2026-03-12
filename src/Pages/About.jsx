import React, { useEffect } from "react";
import "./About.css";

import us from "../assets/us.webp";
import eventroots from "../assets/eventroots.jpg";
import event2 from "../assets/event2.jpg";
import event3 from "../assets/event3.jpg";
import event4 from "../assets/event4.jpg";
import event5 from "../assets/event5.jpg";

import understandbrand from "../assets/understandbrand.webp";
import planning from "../assets/planning.jpg";
import optimizestrategy from "../assets/optimizestrategy.jpg";
import executetime from "../assets/executetime.jpg";

import option1 from "../assets/option1.jpg";
import option2 from "../assets/option2.jpg";
import option3 from "../assets/option3.jfif";

import ScrollReveal from "scrollreveal";

const steps = [
  {
    id: 1,
    title: "Understand Your Brand",
    text: "We analyze your brand vision, audience, and positioning.",
    img: understandbrand,
  },
  {
    id: 2,
    title: "Build the Right Strategy",
    text: "We design a scalable roadmap aligned with your goals.",
    img: planning,
  },
  {
    id: 3,
    title: "Optimize & Improve",
    text: "We refine strategies using performance insights.",
    img: optimizestrategy,
  },
  {
    id: 4,
    title: "Execute with the Right Team",
    text: "Execution driven by clarity, ownership, and precision.",
    img: executetime,
  },
];
const teamMembers = [
  {
    id: 1,
    name: "Full Name",
    designation: "Designation",
    image: option1, // Apni image ka path yahan dalein
     showSocial: true,
  },
  {
    id: 2,
    name: "Full Name",
    designation: "Designation",
    image: option2,
     showSocial: true,
  },
  {
    id: 3,
    name: "Full Name",
    designation: "Designation",
    image: option3,
    showSocial: true, // Teesri profile par social icons dikhane ke liye
  }
];
const About = () => {

  /* ✅ HOOK MUST BE INSIDE COMPONENT */
  useEffect(() => {
    ScrollReveal().reveal(".sr-belief", {
      origin: "bottom",
      distance: "40px",
      duration: 700,
      interval: 150,
      easing: "ease-out",
      reset: false,
      viewFactor: 0.2,
      viewOffset: { top: 80 }, // fixed navbar
      cleanup: true,
    });

    /* FORCE REVEAL FOR IMAGES */
  ScrollReveal().reveal(".sr-images", {
    origin: "left",
    distance: "60px",
    duration: 900,
    easing: "ease-out",
    opacity: 0,
    scale: 0.95,
    reset: false,
    viewFactor: 0,
    beforeReveal: (el) => {
      el.style.visibility = "visible";
    },
  });

  /* FORCE REVEAL FOR STORY */
  ScrollReveal().reveal(".sr-story", {
    origin: "right",
    distance: "60px",
    duration: 900,
    easing: "ease-out",
    opacity: 0,
    reset: false,
    viewFactor: 0,
    beforeReveal: (el) => {
      el.style.visibility = "visible";
    },
  });
  }, []);

  return (
    <div className="innovative-about sr-images">
   
      <section
            className="megha-hero"
            style={{
              backgroundImage: `url(${us})`,
            }}
          >
            <h1></h1>
           
          </section>
    

      {/* ABOUT ROOTS SECTION */}
      <section className="about-roots">
           
        <h2 className="roots-heading sr-images">
  Where <span>Strong Roots</span> Build Strong Brands
</h2>
        <div className="about-wrapper">
       
   


          {/* LEFT – IMAGE COLLAGE */}
          <div className="about-images  sr-images">
            <img src={eventroots} className="img big" alt="" />
            <img src={event4} className="img medium one" alt="" />
            <img src={event3} className="img medium two" alt="" />
            <img src={event2} className="img small one" alt="" />
            <img src={event5} className="img small two" alt="" />
          </div>

          {/* RIGHT – STORY + BELIEFS */}
          <div className="about-content  sr-story">
            <h2>Strong brands grow from strong roots</h2>

            <p>
              Roots was built with a simple belief — real growth doesn’t happen
              overnight. We saw businesses struggling with scattered strategies,
              unreliable teams, and short-term digital solutions.
            </p>

            <p>
              So we created Roots to help brands build a strong digital foundation
              first, and then scale with confidence.
            </p>

            <h3 className="belief-title">What We Believe In</h3>

            <div className="belief-grid">

              <div className="belief-item sr-belief">
                <span>🌱</span>
                <div>
                  <h4>Sustainable Growth</h4>
                  <p>We focus on long-term value, not quick wins.</p>
                </div>
              </div>

              <div className="belief-item sr-belief">
                <span>🧭</span>
                <div>
                  <h4>Strategy First</h4>
                  <p>Every solution starts with clarity and planning.</p>
                </div>
              </div>

              <div className="belief-item sr-belief">
                <span>🤝</span>
                <div>
                  <h4>Transparency</h4>
                  <p>Clear communication builds trust.</p>
                </div>
              </div>

              <div className="belief-item sr-belief">
                <span>👥</span>
                <div>
                  <h4>People Matter</h4>
                  <p>Great results come from the right team.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>


      <section className="hows-roots">
      <h2 className="roots-heading double-line">How Roots Works</h2>
      <p className="subtitle">
        Our process is simple, transparent, and built for long-term success.
      </p>

      <div className="steps">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`step ${index % 2 === 0 ? "left" : "right"}`}
          >
            <div className="step-img">
              <img src={step.img} alt={step.title} />
            </div>

            <div className="step-content">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  
      {/* SECTION 3: CORE PILLARS (UNCHANGED) */}
      <section className="team-container">
      <h2 className="team-title">We Are A Creative Team For <br /> Your Dream Project</h2>
      
      <div className="team-grid">
        {teamMembers.map((member) => (
          <div className="team-card" key={member.id}>
            <div className="image-wrapper">
              <img src={member.image} alt={member.name} />
            </div>
            <h3 className="member-name">{member.name}</h3>
            <p className="member-designation">{member.designation}</p>
            
            {member.showSocial && (
              <div className="social-icons">
                <i className="fab fa-facebook-f"></i>
                <i className="fab fa-twitter"></i>
                <i className="fab fa-instagram"></i>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
    </div>
  );
};

export default About;
