import React, { useEffect, useState } from "react";
import "./Process.css";

import sharegoal from "../assets/sharegoal.jpg";
import getmatched from "../assets/getmatched.jpg";
import meetyourstragisist from "../assets/meetyourstragisist.jpg";
import launch from "../assets/launch.jpg";
import ScrollReveal from "scrollreveal";

 

const Process = () => {

   useEffect(() => {
    ScrollReveal().reveal(".hw-reveal", {
      duration: 700,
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
    <section className="how-it-works">
      <h1>How it works</h1>
      <h2 className="heading">Simple steps to get started</h2>

      <div className="steps">

        {/* STEP 1 */}
        <div className="step-card  hw-reveal">
          <img src={sharegoal} alt="Share your goals" className="step-image" />

          <div className="step-content ">
            <h2 className="step-title">Share your goals</h2>
            <p className="step-text">
             Tell us about your business goals and priorities so we can understand exactly what you need.

              
            </p>
          </div>
        </div>

        {/* STEP 2 */}
        <div className="step-card  hw-reveal">
          <img src={getmatched} alt="Get matched" className="step-image" />

          <div className="step-content ">
            <h2 className="step-title">Get matched in 48 hours</h2>
            <p className="step-text">
             We review your requirements and match you with vetted experts who fit your goals and working style.

              <br/>
                   </p>
          </div>
        </div>

        {/* STEP 3 */}
        <div className="step-card  hw-reveal">
          <img src={meetyourstragisist} alt="Meet strategist" className="step-image" />

          <div className="step-content hw-reveal">
            <h2 className="step-title">Meet your strategist</h2>
            <p className="step-text">
           {/* Connect with your strategist to align expectations and begin with clarity.  */}
           They’ll evaluate your current structure, identify gaps or opportunities for improvement.
           <br/>
           
            </p>
          </div>
        </div>

        {/* STEP 4 */}
        <div className="step-card  hw-reveal">
          <img src={launch} alt="Launch & scale" className="step-image" />

          <div className="step-content hw-reveal">
            <h2 className="step-title">Launch & scale</h2>
            <p className="step-text">
              Once aligned, the project begins — fast. You can launch campaigns, set up systems, or start development work immediately. 
              <br/>
               
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Process;
