import "./Loader.css";
import logo from "../../assets/image.png"; // 👈 apna logo path

const Loader = () => {
  return (
    <div className="loader-wrapper">
      <div className="logo-loader">
        <img src={logo} alt="Loading Logo" />
        <span className="rotating-ring"></span>
      </div>
    </div>
  );
};

export default Loader;
