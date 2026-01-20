import { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import recipes from "../data/recipes";

const RecipeDetails = () => {
  const { id } = useParams();
  const { state, dispatch } = useContext(AppContext);
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    let found = null;
    for (const cat in recipes) {
      found = recipes[cat].find((r) => r.id === id);
      if (found) break;
    }
    setRecipe(found);
  }, [id]);

  if (!recipe) return <p>Recipe not found</p>;

  const isFav = state.favorites.some((r) => r.id === recipe.id);

  const toggleFavorite = () => {
    if (isFav) {
      dispatch({ type: "REMOVE_FAVORITE", payload: recipe });
    } else {
      dispatch({ type: "ADD_FAVORITE", payload: recipe });
    }
  };

  return (
    <div className="recipe-details">
      <div className="recipe-container">
        <img src={recipe.image} alt={recipe.name} className="recipe-image" />
        <div className="recipe-info">
          <h2>{recipe.name}</h2>
          <p>Cooking Time: {recipe.cookingTime}</p>

          <button
            className={`fav-btn ${isFav ? "fav-active" : ""}`}
            onClick={toggleFavorite}
          >
            {isFav ? "❤️ Added to Favorites" : "🤍 Add to Favorites"}
          </button>

          <h3>Ingredients</h3>
          <ul>
            {recipe.ingredients.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <h3>Steps</h3>
          <ol>
            {recipe.steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;


