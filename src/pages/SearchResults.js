import { useParams, Link } from "react-router-dom";
import recipes from "../data/recipes";

const SearchResults = () => {
  const { query } = useParams();
  const search = query.toLowerCase();

  // combine all categories into one array
  const allRecipes = Object.values(recipes).flat();

  const results = allRecipes.filter((r) =>
    r.name.toLowerCase().includes(search)
  );

  if (results.length === 0) {
    return <h2>No results found for "{query}"</h2>;
  }

  return (
    <div className="search-results">
      <h2>Search Results for: "{query}"</h2>

      <div className="recipe-grid">
        {results.map((recipe) => (
          <Link
            to={`/recipe/${recipe.id}`}
            key={recipe.id}
            className="recipe-card"
          >
            <img src={recipe.image} alt={recipe.name} />
            <h3>{recipe.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
