import React, { useState, useEffect } from "react";
import { Users, Sprout, Monitor, Scale, Briefcase, MapPin, Clock, Heart, Globe, BookOpen, Coffee } from "lucide-react";
import careers from "../assets/careers.jpg";
import appreview from "../assets/appreview.jfif";
import initialscreening from "../assets/initialscreening.webp";
import technicalin from "../assets/technicalin.webp";
import offerletter from "../assets/offerletter.webp";

import "./Careers.css";
import ScrollReveal from "scrollreveal";

const Careers = () => {
  // Modal ki state (Sahi jagah par hai ab)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState("");

  const openModal = (jobTitle) => {
    setSelectedJob(jobTitle);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    const sr = ScrollReveal({
      distance: "60px",
      duration: 1000,
      delay: 200,
      reset: false,
    });

    sr.reveal(".careers-hero", { origin: "top" });
    sr.reveal(".section-title", { origin: "bottom", distance: "30px" });
    sr.reveal(".section-subtitle", { origin: "bottom", distance: "30px", delay: 400 });
    sr.reveal(".life-cards .card", { interval: 200, origin: "bottom" });
    sr.reveal(".job-card", { interval: 200, origin: "right" });
    sr.reveal(".reveal-left", { origin: "left" });
    sr.reveal(".reveal-right", { origin: "right" });
    sr.reveal(".benefit-card", { interval: 200, scale: 0.85 });
  }, []);

  const processSteps = [
    {
      id: "01",
      title: "Application Review",
      desc: "Our journey together begins here. Our dedicated talent acquisition team meticulously reviews your professional resume, portfolio, and previous project experiences to ensure a perfect alignment with our core values and technical requirements.",
      features: ["Resume Screening", "Portfolio Evaluation", "Culture Fit Check"],
      img: appreview
    },
    {
      id: "02",
      title: "Initial Screening",
      desc: "A friendly introductory conversation designed to understand the person behind the professional. We discuss your career aspirations, technical background, and expectations to see how we can grow together in a mutually beneficial environment.",
      features: ["Personal Introduction", "Career Goal Alignment", "Role Overview"],
      img: initialscreening
    },
    {
      id: "03",
      title: "Technical Interview",
      desc: "This is where we dive deep into your core competencies. Through live coding sessions or architectural discussions, we explore your problem-solving logic, code quality standards, and familiarity with modern development frameworks.",
      features: ["Live Coding Session", "System Design Talk", "Problem Solving Skills"],
      img: technicalin
    },
    {
      id: "04",
      title: "Final Offer",
      desc: "The final milestone of our process! After successful evaluations, we extend a comprehensive offer. We provide a detailed walkthrough of your role, benefits, and our long-term vision before officially welcoming you to the Roots Technology family.",
      features: ["Detailed Offer Letter", "Benefits Walkthrough", "Official Onboarding"],
      img: offerletter
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="careers-hero" style={{ backgroundImage: `url(${careers})` }}>
        <h1>Join Our Journey</h1>
      </section>

      {/* Life at Roots */}
      <section className="life-at-roots">
        <h2 className="section-title">Life at Roots Technology</h2>
        <p className="section-subtitle">At Roots Technology, we believe in continuous learning, collaboration, and building impactful digital solutions together.</p>
        <div className="life-cards">
          <div className="card"><Users className="card-icon" /><h3>Collaborative Culture</h3><p>We foster a supportive environment where every voice is heard and valued.</p></div>
          <div className="card"><Sprout className="card-icon" /><h3>Learning & Growth</h3><p>Unlock your potential with continuous mentorship and skill development programs.</p></div>
          <div className="card"><Monitor className="card-icon" /><h3>Modern Technologies</h3><p>Work with the latest tech stacks and frameworks to build innovative products.</p></div>
          <div className="card"><Scale className="card-icon" /><h3>Work-Life Balance</h3><p>We prioritize your well-being with flexible schedules and a healthy work environment.</p></div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="current-openings">
        <div className="container">
          <h2 className="section-title">Current Openings</h2>
          <p className="section-subtitle">Join our team and help us build the future of technology.</p>
          <div className="job-list">
            {[
              { title: "Frontend Developer", loc: "Remote / Indore", time: "2 days ago" },
              { title: "UI/UX Designer", loc: "On-site", time: "5 days ago" },
              { title: "ReactNative Developer", loc: "On-site", time: "7 days ago" },
              { title: "Backend Engineer (Node.js)", loc: "Remote", time: "1 week ago" }
            ].map((job, i) => (
              <div key={i} className="job-card">
                <div className="job-info">
                  <h3>{job.title}</h3>
                  <div className="job-meta">
                    <span><Briefcase size={16} /> Full-time</span>
                    <span><MapPin size={16} /> {job.loc}</span>
                    <span><Clock size={16} /> Posted {job.time}</span>
                  </div>
                </div>
                <button className="apply-btn" onClick={() => openModal(job.title)}>Apply Now</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Section */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-modal" onClick={closeModal}>&times;</button>
            <h3>Apply for {selectedJob}</h3>
           <form className="apply-form" onSubmit={(e) => e.preventDefault()}>
  <div className="form-row">
    <div className="form-group">
      <label>Full Name</label>
      <input type="text" placeholder="John Doe" required />
    </div>
    <div className="form-group">
      <label>Contact Number</label>
      <input type="tel" placeholder="+91 00000 00000" required />
    </div>
  </div>

  <div className="form-group">
    <label>Email Address</label>
    <input type="email" placeholder="example@gmail.com" required />
  </div>

  <div className="form-row">
    <div className="form-group">
      <label>Total Experience</label>
      <input type="text" placeholder="e.g. 2 Years" required />
    </div>
    <div className="form-group">
      <label>Current/Expected CTC</label>
      <input type="text" placeholder="e.g. 5 LPA" />
    </div>
  </div>

  <div className="form-group">
    <label>Portfolio / LinkedIn Link</label>
    <input type="url" placeholder="https://linkedin.com/in/username" />
  </div>

  <div className="form-group">
    <label>Upload Resume (PDF Only)</label>
    <div className="file-input-wrapper">
      <input type="file" accept=".pdf" required />
    </div>
  </div>

  <button type="submit" className="submit-btn">Submit Application</button>
</form>
          </div>
        </div>
      )}

      {/* Hiring Process */}
      <section className="hiring-zigzag">
        <div className="container">
          <h2 className="section-title">Our Hiring Process</h2>
          <p className="section-subtitle">A simple four-step process to join our innovative team.</p>
          {processSteps.map((step, index) => (
            <div key={step.id} className={`zigzag-row ${index % 2 !== 0 ? "reverse" : ""}`}>
              <div className={`zigzag-image ${index % 2 === 0 ? "reveal-left" : "reveal-right"}`}>
                <img src={step.img} alt={step.title} />
              </div>
              <div className={`zigzag-text ${index % 2 === 0 ? "reveal-right" : "reveal-left"}`}>
                <span className="step-count">STEP {step.id}</span>
                <h3>{step.title}</h3>
                <p className="main-desc">{step.desc}</p>
                <ul className="step-features">
                  {step.features.map((feat, i) => (
                    <li key={i}><span className="check-icon">✓</span> {feat}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits">
        <div className="container">
          <h2 className="section-title">Why Join Us?</h2>
          <p className="section-subtitle">We take care of our team with benefits that matter.</p>
          <div className="benefits-grid">
            <div className="benefit-card"><div className="benefit-icon"><Heart size={28} /></div><h3>Health & Wellness</h3><p>Comprehensive health insurance and wellness programs.</p></div>
            <div className="benefit-card"><div className="benefit-icon"><Globe size={28} /></div><h3>In-office Collaboration</h3><p>Work at our modern office hub.</p></div>
            <div className="benefit-card"><div className="benefit-icon"><BookOpen size={28} /></div><h3>Learning Stipend</h3><p>Annual budget for courses and certifications.</p></div>
            <div className="benefit-card"><div className="benefit-icon"><Coffee size={28} /></div><h3>Great Environment</h3><p>A fun-loving culture with team outings.</p></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;