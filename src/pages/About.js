
import { useNavigate } from "react-router-dom";


const About = () => {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      <div className="about-container">
        <h2 className="about-title">About Les Cook 🍽️</h2>

        <p className="about-text">
          Les Cook is your cozy digital kitchen where you discover 
          <span className="highlight"> delicious recipes </span>
          from all around the world.
        </p>

        <p className="about-text">
          Browse trending dishes, explore classic categories, save your favorites,
          and fall in love with cooking again — one recipe at a time.
        </p>

        <div className="about-btn-wrapper">
          <button 
            className="about-btn"
            onClick={() => navigate("/categories")}
          >
            Start Exploring Recipes →
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
