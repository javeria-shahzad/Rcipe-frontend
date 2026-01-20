import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const FavoritesPage = () => {
  const { state } = useContext(AppContext);
  const navigate = useNavigate();

  if (state.favorites.length === 0)
    return <p>You have no favorite recipes yet.</p>;

  return (
    <div className="category-page">
      <h1>My Favorites</h1>
      <div className="recipe-grid">
        {state.favorites.map((recipe) => (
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

export default FavoritesPage;
