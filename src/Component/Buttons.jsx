import { useNavigate } from "react-router-dom";
import "./Buttons.css";

const Buttons = () => {
  const navigate = useNavigate();

  const handleClick = (category) => {
    navigate(`/jobs/${category}`);
  };

  return (
    <div className="buttons-wrapper">
      <button
        className="job-btn"
        onClick={() => handleClick("it")}
      >
        IT Jobs
      </button>

      <button
        className="job-btn"
        onClick={() => handleClick("social")}
      >
        Social Media Jobs
      </button>
    </div>
  );
};

export default Buttons;

