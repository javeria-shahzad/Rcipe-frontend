
import { FaFacebookF, FaYoutube, FaInstagram } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="footer">

      <button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑ back to top
      </button>

      <div className="footer-container">


        <div className="footer-section">
          <h4>ABOUT</h4>

          <p onClick={() => navigate("/privacy-policy")}>
            Privacy Policy
          </p>

          <p onClick={() => navigate("/term-of-service")}>
            Terms & Conditions
          </p>


        </div>


        <div className="footer-section">
          <h4>BROWSE</h4>

          <p onClick={() => navigate("/categories")}>
            All Recipes
          </p>



          <p onClick={() => navigate("/trending")}>
            Trending Recipe
          </p>

        </div>

      </div>


      <div className="footer-icons">
        <FaYoutube />
        <FaInstagram />
        <FaFacebookF />
      </div>

      <p className="copyright">
        © 2025 <strong>Les Cooks.</strong> All rights reserved.
      </p>

    </footer>
  );
};

export default Footer;


