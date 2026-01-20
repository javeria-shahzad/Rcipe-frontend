
import { useParams, useNavigate } from "react-router-dom";
import recipes from "../data/recipes";

const CategoryPage = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const categoryRecipes = recipes[name] || [];

  return (
    <div className="category-page">
      <h2>{name} Recipes</h2>

      <div className="recipe-grid">
        {categoryRecipes.map((recipe) => (
          <div
            key={recipe.id}
            className="recipe-card"
            onClick={() => navigate(`/recipe/${recipe.id}`)}
          >
            <img src={recipe.image} alt={recipe.name} />
            <h3>{recipe.name}</h3>
            <p>Cooking Time: {recipe.cookingTime}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
