import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "./Projects.css";

const projects = [
  { title:"Custom Software Integration", desc:"Connecting tools into a seamless ecosystem that enhances business performance & efficiency.", icon:"💻"},
  { title:"Branding & Identity", desc:"Building memorable brand identities that establish trust, recognition & long-term customer connection.", icon:"🎨"},
  { title:"UI/UX Design", desc:"Designing visually stunning & user-centric interfaces for better digital experiences.", icon:"✨"},
  { title:"CMS Development", desc:"Developing scalable systems to manage, publish & organize content effortlessly.", icon:"🗂️"},
  { title:"Analytics Dashboard", desc:"Providing actionable business insights through advanced dashboards & reporting.", icon:"📊"},
  { title:"Mobile App Development", desc:"Building iOS & Android apps for modern solutions that expand your digital reach.", icon:"📱"},
  { title:"Website Development", desc:"Creating responsive, fast, and conversion-focused websites for your business.", icon:"🌐"},
  { title:"E-Commerce Solutions", desc:"Smart store systems with secure payments, product management, and smooth UX.", icon:"🛒"},
  { title:"IT Consultation", desc:"Guiding businesses with tailored strategies to improve technology efficiency.", icon:"🧠"},
  { title:"Cloud Integration", desc:"Helping organizations scale with secure, high-performance cloud environments.", icon:"☁️"}
];

const Projects = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    responsive: [
     
    {
      breakpoint: 768,    // 🔥 sirf responsive
      settings: {
        slidesToShow: 1,  // ⭐ ek-ek box
        slidesToScroll: 1,
        centerMode: false
      }
    }
  
    ],
  };

  return (
    <section className="project-section">
      <h2 className="proj-heading">Our Projects & Expertise</h2>

      <Slider {...settings} className="project-slider">
        {projects.map((p, index) => (
          <div className="project-card" key={index}>
            <div className="project-icon">{p.icon}</div>
            <div className="project-content">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Projects;
