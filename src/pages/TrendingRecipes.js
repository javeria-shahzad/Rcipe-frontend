import { Link } from "react-router-dom";
import recipes from "../data/recipes";

const TrendingRecipes = () => {
  // Pick first recipe from each category as Trending
  const trending = [];
  Object.values(recipes).forEach(category => {
    trending.push(...category.slice(0, 1));
  });
  const trendingTop = trending.slice(0, 4); // max 4 recipes

  return (
    <div className="trending-page">
      <h1>🔥 Trending Recipes</h1>
      <div className="category-grid">
        {trendingTop.map((recipe) => (
          <Link key={recipe.id} to={`/recipe/${recipe.id}`} className="category-card">
            <img src={recipe.image} alt={recipe.name} className="category-image" />
            <p className="category-name">{recipe.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TrendingRecipes;
