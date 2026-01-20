import { useNavigate } from "react-router-dom";

const BrowseButton = () => {
  const navigate = useNavigate();

  return (
    
<>
    <button
        className="browse-btn"
        onClick={() => navigate("/categories")}
      >
        Browse Recipe
      </button></>
  );
};

export default BrowseButton;
