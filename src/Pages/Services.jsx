import "./Services.css";

// Swiper imports for Slider
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
// src/pages/Services.jsx
import { useEffect } from "react";
import ScrollReveal from "scrollreveal";

import Service from "../assets/Service.jpg";
import WEBSITE from "../assets/WEBSITE.png";
import APPLICATIONDE from "../assets/APPLICATIONDE.png";
import SOCIALMEDIA from "../assets/SOCIALMEDIA.png";
import SOFTWARES from "../assets/SOFTWARES.png";
import MOBILE from "../assets/MOBILE.png";
import UIUX from "../assets/UIUX.png";





const Services = () => {

 useEffect(() => {
    ScrollReveal().reveal(".services-card", {
      duration: 700,
      distance: "60px",
      origin: "top",
      interval: 120,        // ek ke baad ek spread
      opacity: 0,
      scale: 0.95,
      easing: "ease-out",
      reset: true,          // 🔥 bahar jaate hi wapas chipak jayenge
      viewFactor: 0.2,
      cleanup: true
    });

   ScrollReveal().reveal(".sv-images", {
      origin: "bottom",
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
  ScrollReveal().reveal(".testimonial-section", {
      origin: "bottom",
      distance: "60px",
      duration: 900,
      reset: false,
    });

  }, []);


   const rows = document.querySelectorAll(".services-grid");

  ScrollReveal().reveal(
    ".services-card:nth-child(-n+3)", // 1st row
    { distance: "60px", duration: 700 }
  );

  ScrollReveal().reveal(
    ".services-card:nth-child(n+4):nth-child(-n+6)", // 2nd row
    { distance: "60px", duration: 700, delay: 200 }
  );

  ScrollReveal().reveal(
    ".services-card:nth-child(n+7):nth-child(-n+9)", // 3rd row
    { distance: "60px", duration: 700, delay: 400 }
  );

  const reviews = [
    { id: 1, name: "Anjali Patel", role: "Marketing Head", text: "Professional and reliable! They transformed our online presence and provided solutions that perfectly fit our brand." },
    { id: 2, name: "Sunil Mehta", role: "Software Developer", text: "Their technical knowledge and project management skills are impressive. The project was completed on time and with great precision." },
    { id: 3, name: "Priya Nair", role: "Creative Director", text: "An incredible experience from start to finish. The team brought our vision to life with creativity and professionalism." },
    { id: 4, name: "Vikram Singh", role: "CEO, TechFlow", text: "Roots Technology delivered our project with exceptional precision. Their technical expertise is truly top-notch." },
    { id: 5, name: "Sneha Kapoor", role: "Product Manager", text: "An incredible experience from start to finish. They transformed our vision into a scalable digital reality." },
  ];
  return (
    <div className="sign sv-images">
    <section
        className="services-hero"
        style={{
          backgroundImage: `url(${Service})`,
        }}
      >
        <h1> Our Services</h1>
      </section>

    <section className="sign" id="services">   
      <h2>Our Services</h2>
      <p className="sign-desc">
        At Roots Technology, we offer end-to-end digital solutions that help
        businesses grow, innovate, and stay competitive.
      </p>

      
     <div className="services-grid">

         <div className="services-card">
          
           <img src={WEBSITE} alt="Website Development" />
           <h3>Website Development</h3>
           <p>
             Responsive and user-friendly websites built for performance,
             scalability, and business growth.
           </p>
           
         </div>

         <div className="services-card">
           <img src={APPLICATIONDE} alt="Application Development" />
           <h3>Application Development</h3>
           <p>
             Mobile and desktop applications designed around your business
             goals and user needs.
           </p>
         </div>

         <div className="services-card">
           <img src={SOCIALMEDIA} alt="Social Media Management" />
           <h3>SocialMedia Managment</h3>
           <p>
             Grow visibility and build brand authority through strategic
             social media content.
           </p>
         </div>

         <div className="services-card">
           <img src={SOFTWARES} alt="Software Solutions" />
           <h3>Software Solution</h3>
           <p>
             Custom software solutions that automate processes and solve
             complex business challenges.
           </p>
         </div>

         <div className="services-card">
           <img src={MOBILE} alt="Mobile App Development" />
           <h3>MobileApp Development</h3>
           <p>
             High-performance mobile applications built for scalability,
             speed, and seamless experience.
           </p>
         </div>

         <div className="services-card">
           <img src={UIUX} alt="UI UX Design" />
           <h3>UI / UX Design</h3>
           <p>
             Intuitive, visually engaging, and user-focused designs for
             impactful digital experiences.
           </p>
         
            </div>
       </div>
       </section>

       <section className="testimonial-section">
        <div className="testimonial-header">
          <span className="line"></span>
          <span className="badge2">TESTIMONIAL</span>
          <span className="line"></span>
        </div>
        <h2 className="testimonial-main-title">What Our Clients Say!</h2>

        <div className="swiper-container">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={3}
            centeredSlides={true}
            loop={true}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            navigation={{ nextEl: ".next-btn", prevEl: ".prev-btn" }}
            breakpoints={{
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="mySwiper"
          >
            {reviews.map((item) => (
              <SwiperSlide key={item.id}>
                {({ isActive }) => (
                  <div className={`testimonial-card ${isActive ? "active-card" : ""}`}>
                    <div className="user-profile">
                      <div className="avatar">
                        <img src={`https://i.pravatar.cc/150?u=${item.id}`} alt={item.name} />
                      </div>
                      <div className="user-info">
                        <h4>{item.name}</h4>
                        <p>{item.role}</p>
                      </div>
                    </div>
                    <p className="testimonial-text">"{item.text}"</p>
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="nav-controls">
            <button className="prev-btn"><FaChevronLeft /></button>
            <button className="next-btn"><FaChevronRight /></button>
          </div>
        </div>
      </section>
</div>
     );
};

export default Services;
