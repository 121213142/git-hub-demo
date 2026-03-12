import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import { useLoader } from "../Context/LoaderContext";
import logo from "../assets/image.png";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { setLoading } = useLoader();
  const [open, setOpen] = useState(false);

  /* 🔁 PAGE NAVIGATION WITH LOADER */
  const goTo = (path) => {
    setOpen(false);
    setLoading(true);

    setTimeout(() => {
      navigate(path);
      setLoading(false);
    }, 700);
  };

  /* 🎯 SCROLL TO HERO */
  const scrollToHero = () => {
    const heroSection = document.getElementById("hero");
    if (heroSection) {
      heroSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">

        {/* LOGO */}
        <div className="logo" onClick={() => goTo("/")}>
          <img src={logo} alt="RootsHire Logo" />
        </div>

        {/* RIGHT SIDE */}
        <div className="nav-right">

          {/* DESKTOP NAV */}
          <div className="nav-links">
            <button onClick={() => goTo("/")}>Home</button>
            <button onClick={() => goTo("/about")}>About</button>
             <button onClick={() => goTo("/careers")}>Careers</button>
            <button onClick={() => goTo("/services")}>Services</button>
            <button onClick={() => goTo("/contact")}>Contact</button>
            
          </div>

          {/* HIRE BUTTON */}
          
         <HashLink 
          smooth 
           to="/#hero-section" 
           className="nav-btn"
          >
            Hire Me
        </HashLink>

          {/* <button className="nav-btn" onClick={scrollToHero}>
            Hire Talent
          </button> */}

          {/* HAMBURGER */}
          <div className="hamburger" onClick={() => setOpen(true)}>
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>

        {/* MOBILE MENU */}
        <div className={`mobile-menu ${open ? "show" : ""}`}>
          <button className="close-btn" onClick={() => setOpen(false)}>×</button>
          <button onClick={() => goTo("/")}>Home</button>
          <button onClick={() => goTo("/about")}>About</button>
           <button onClick={() => goTo("/careers")}>Careers</button>
          <button onClick={() => goTo("/services")}>Services</button>
          <button onClick={() => goTo("/contact")}>Contact</button>
          
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
