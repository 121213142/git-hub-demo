import React, { useState, useEffect } from "react";
import "./Technologies.css";

const techData = [
  {
    label: "Front-End",
    title: "Front-End Technologies",
    subtitle: "High-performance UI development using React, Vue & Angular.",
    items: [
       { img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", name: "HTML" },
       { img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", name: "CSS" },
       { img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", name: "JavaScript" },
      { img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg", name: "React" },
       { img: "https://angular.io/assets/images/logos/angular/angular.svg", name: "Angular" },
     
    ],
  },
  {
    label: "Back-End",
    title: "Back-End Technologies",
    subtitle: "Secure, scalable backend systems with Node.js, Laravel & Django.",
    items: [
    { img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", name: "Node.js" },
    { img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", name: "Express.js" },
    
    { img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg", name: "Django" },
    { img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", name: "Python" },
    { img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg", name: "PHP" },
    ],
  },
  {
    label: "Databases",
    title: "Database Technologies",
    subtitle: "Efficient and scalable databases to support robust applications.",
    items: [
      { img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", name: "MySQL" },
      { img: "https://www.svgrepo.com/show/331488/mongodb.svg", name: "MongoDB" },
      { img: "https://www.vectorlogo.zone/logos/firebase/firebase-icon.svg", name: "Firebase" },
    ],
  },
  {
    label: "CMS",
    title: "CMS Platforms",
    subtitle: "Manage content effortlessly with globally trusted CMS platforms.",
    items: [
      { img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg", name: "WordPress" },
      { img: "https://www.vectorlogo.zone/logos/webflow/webflow-icon.svg", name: "Webflow" },
      { img: "https://www.vectorlogo.zone/logos/shopify/shopify-icon.svg", name: "Shopify" },
    ],
  },
  {
    label: "eCommerce",
    title: "ECommerce Technologies",
    subtitle: "Feature-rich eCommerce solutions using Shopify, Magento & OpenCart.",
    items: [
      { img: "https://www.vectorlogo.zone/logos/shopify/shopify-icon.svg", name: "Shopify" },
    { img: "https://cdn.worldvectorlogo.com/logos/opencart.svg", name: "OpenCart" },
    { img: "https://cdn.iconscout.com/icon/free/png-256/free-wix-3521482-2944927.png", name: "Wix" },
    
     
      
      
    ],
  },
  {
    label: "DevOps & Hosting",
    title: "DevOps & Hosting",
    subtitle: "Optimized hosting & DevOps solutions using AWS, Azure & Docker.",
    items: [
      { img: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg", name: "AWS" },
      { img: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg", name: "Azure" },
      { img: "https://www.docker.com/wp-content/uploads/2022/03/Moby-logo.png", name: "Docker" },
    ],
  },
];

const Technologies = () => {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false); // 🔥 ADD


  // 🔥 Auto-slide until user clicks
 useEffect(() => {
  let interval;

  if (!isPaused) { // ⬅️ rukna / chalna control
    interval = setInterval(() => {
      setActive((prev) => (prev + 1) % techData.length);
    }, 3000);
  }

  return () => clearInterval(interval);
}, [isPaused]); // ⬅️ ye dependency REQUIRED


  // AUTO SLIDE 3 SECONDS
  useEffect(() => {
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % techData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="techSection">
     <h2 className="techTitle ">Technologies We Use</h2>
    
         <p className="techSubtitle">
  We leverage industry-leading technologies to build fast, secure, and scalable digital solutions.
   <br/> 
  Our expertise ensures high-performance products engineered for growth and innovation.
</p>

      <div className="tabButtons">
        {techData.map((tab, i) => (
          <button
            key={i}
            className={`tabBtn ${active === i ? "active" : ""}`}
            onMouseEnter={() => setActive(i)}
            onClick={() => setIsPaused(true)} 
          >
            {tab.label}
          </button>
        ))}
      </div>

      <h2 className="techTitle">{techData[active].title}</h2>
      <p className="techSubtitle">{techData[active].subtitle}</p>

      <div className="tabContent">
        {techData[active].items.map((item, idx) => (
          <div key={idx} className="techCard">
            <img src={item.img} alt={item.name} loading="lazy" />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Technologies;
