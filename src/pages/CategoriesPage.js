import { useNavigate } from "react-router-dom";

const categories = ["Pakistani", "Italian", "Korean", "Turkish", "English"];

const CategoriesPage = () => {
  const navigate = useNavigate();

  return (
    <div className="category-page">
      <h1>All Categories</h1>

      <div className="category-grid">
        {categories.map((cat) => (
          <div
            key={cat}
            className="category-card"
            onClick={() => navigate(`/category/${cat}`)}
          >
            {cat}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesPage;
