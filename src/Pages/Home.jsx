
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate("/Home")}>
      Go to About
    </button>
  );
};

export default Home;


 
