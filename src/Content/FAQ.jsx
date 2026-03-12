
import React, { useEffect, useState } from "react";
import "./FAQ.css";
import ScrollReveal from "scrollreveal";

const FAQ_DATA = [
  { q: "Hire IT & Social Media professionals?", a: "We provide vetted talent for IT development & social media support." },
  { q: "How does the hiring process work?", a: "Share needs → Screening → Interview → Hire. We simplify talent onboarding." },
  { q: "Can I hire on contract or full-time?", a: "Yes! Contracts, hourly, project-based & full-time options available." },
  { q: "What kind of IT roles can I hire?", a: "Frontend, Backend, Full-stack, UI/UX, QA, Cloud, DevOps, Mobile App & more." },
  { q: "Do you also support Social Media & Marketing roles?", a: "Yes, designers, content creators, strategists, ad managers & brand managers." },
  { q: "How long does it take to get a candidate?", a: "In most cases 24-72 hours depending on your requirements & availability." },

  { q: "Is there a minimum hiring duration?", a: "No minimum commitment — hire as per your requirement." },
  {
  q: "Do you provide project-based developers?",
  a: "Yes, we offer project-based hiring where you can onboard developers for specific tasks or modules."
},
{
  q: "Can I interview candidates before hiring?",
  a: "Yes, you can interview shortlisted candidates to evaluate skills and experience before deciding."
},
{
  q: "What industries do you support?",
  a: "We support IT, e-commerce, education, healthcare, finance, retail, startups, and service-based industries."
}

];

const FAQ = () => {
  const [open, setOpen] = useState(null);
 
   useEffect(() => {
     ScrollReveal().reveal(".faq-reveal", {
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
  return (
    <section className="faq-wrapper">
      <h2 className="faq-title">FAQs</h2>

      <div className="faq-container faq-reveal">
        {FAQ_DATA.map((item, index) => (
          <div
            className={`faq-card ${open === index ? "active" : ""}`}
            key={index}
            onClick={() => setOpen(open === index ? null : index)}
          >
            <div className="faq-row">
              <p className="faq-question">{item.q}</p>
              <span className={`arrow ${open === index ? "open" : ""}`}>▼</span>
            </div>
            {open === index && <div className="faq-answer">{item.a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
