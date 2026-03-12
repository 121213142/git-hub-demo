import React, { useEffect } from "react";
import "./FirstHero.css";
import ScrollReveal from "scrollreveal";
const FirstHero = () => {
    useEffect(() => {
      ScrollReveal().reveal(".first-images", {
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
    }, []);
  return (
    <section className="first-hero first-images" id="first-hero">
      <div className="first-hero-content first-images">
        <h1>
          Here Strong Roots <br />
          <span>Build Powerful Growth</span>
        </h1>

        <p>
          RootsHire partners with businesses to deliver
          reliable technology solutions and digital expertise
          that drive long-term success.
        </p>
      </div>
    </section>
  );
};

export default FirstHero;
