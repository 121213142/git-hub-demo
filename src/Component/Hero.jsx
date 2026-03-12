import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useLoader } from "../Context/LoaderContext";
import "./Hero.css";
import ScrollReveal from "scrollreveal";


/* images */
const images = import.meta.glob("../assets/*.svg", {
   eager: true,
 });
 const slides = Object.values(images).map((img) => img.default);

 const Hero = () => {
   const [current, setCurrent] = useState(0);
   const [activeService, setActiveService] = useState(null);

   const navigate = useNavigate(); 
    const { setLoading } = useLoader();

 useEffect(() => {
     ScrollReveal().reveal(".hero-reveal", {
       duration: 500,
       distance: "40px",
       origin: "top",
       easing: "ease-in-out",
       interval: 200,
       reset: false,
       cleanup: true,
       viewFactor: 0.2,
     });
   }, []);

  const handleNavigate = (path) => {
  // 🔑 sabse pehle scroll top
  window.scrollTo(0, 0);

  // 🔄 loader on
  setLoading(true);

  setTimeout(() => {
    navigate(path);
    setLoading(false);
  }, 700);
};
   const handleToggle = (service) => {
     setActiveService(activeService === service ? null : service);
   };
   useEffect(() => {
     if (!slides.length) return;
     const interval = setInterval(() => {
             setCurrent((prev) => (prev + 1) % slides.length);
 }, 3000);
     return () => clearInterval(interval);
   }, []);


  return (
    <section className="hero" id="hero-section">
      <div className="hero-inner">

        {/* LEFT CONTENT */}
        <div className="hero-content hero-reveal">
          <span className="badge">We’re Hiring</span>
          <br /><br />

          <h1>
            Hire <span className="highlight">IT & Social Media</span>
            <br />
            professionals
          </h1>

          <p>
            Find skilled IT developers and social media experts
            to grow your business faster.
          </p>
           <p className="hero-subtitle">
          Carefully matched talent that fits your vision, your team, and your growth stage.

          </p>


          {/* ACTION BUTTONS */}
          <div className="hero-actions">

            {/* ✅ IT BUTTON → NEW PAGE */}
            <div className="action-wrapper">
                 <button onClick={() => handleNavigate("/jobs/it")}>
        Information Technology
      </button>
            </div>

            {/* ✅ SOCIAL BUTTON → NEW PAGE */}
            <div className="action-wrapper">
               <button onClick={() => handleNavigate("/jobs/social")}>
        Social Media Management
      </button>
            </div>

          </div>
        </div>

         {/* RIGHT SLIDER  */}
        <div className="hero-slider hero-reveal">
          {slides.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="Hiring"
              className={`slide ${index === current ? "active" : ""}`}
            />
          ))}
        </div> 

      </div>
    </section>
  );
};

export default Hero;
