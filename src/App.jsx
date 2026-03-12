
import { Routes, Route } from "react-router-dom";

import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
import Loader from "./Component/Loader/Loader";

import About from "./Pages/About";
import Services from "./Pages/Services";
import Contact from "./Pages/Contact";
import Careers from "./Pages/Careers";
import Jobs from "./Component/Jobs";
import Social from "./Component/Social";

import FirstHero from "./Content/FirstHero";
import AboutMe from "./Content/AboutMe";
import Service from "./Component/Service";
import ContactUs from "./Component/ContactUs";
import Hero from "./Component/Hero";
import Process from "./Component/Process";
import Technologies from "./Content/Technologies";
import FAQ from "./Content/FAQ";
import Projects from "./Content/Projects";

import { LoaderProvider, useLoader } from "./Context/LoaderContext";

/* 🏠 HOME PAGE */
const HomeLayout = () => {
  return (
    <>
      <FirstHero />
      <AboutMe />
      <Service />
      <ContactUs />
      <Hero />
      <Process />
      <Technologies />
      <FAQ />
      <Projects />
    </>
  );
};

/* 🔁 ROUTES + GLOBAL LOADER */
const AppContent = () => {
  const { loading } = useLoader();

  return (
    <>
      {loading && <Loader />}

      <Routes>
        <Route path="/" element={<HomeLayout />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
         <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/jobs/:category" element={<Jobs />} />
        {/* <Route path="/social/:category" element={<Social />} />  */}
                <Route path="/jobs/:category" element={<Jobs />} />

      </Routes>
    </>
  );
};

function App() {
  return (
    
      <LoaderProvider>
         
        <Navbar />
        <AppContent />
        <Footer />
      </LoaderProvider>
    
  );
}

export default App;
