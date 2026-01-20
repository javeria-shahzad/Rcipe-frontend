import { Link } from "react-router-dom";
import Slideshow from "../components/Slideshow";
import BrowseButton from "../components/BrowseButton";
import recipes from "../data/recipes";

const Home = () => {
  const trending = [];
  Object.values(recipes).forEach(category => {
    trending.push(...category.slice(0, 1));
  });
  const trendingTop = trending.slice(0, 4);

  const classic = [];
  Object.values(recipes).forEach(category => {
    classic.push(...category.slice(1, 2));
  });
  const classicTop = classic.slice(0, 4);

  return (
    <div className="home">
      <h1 className="home-title">Discover Delicious Recipes</h1>

      <Slideshow />

      <section className="category-section">
        <h2>🔥 Trending Recipes</h2>
        <div className="category-grid">
          {trendingTop.map((recipe) => (
            <Link key={recipe.id} to={`/recipe/${recipe.id}`} className="category-card">
              <img src={recipe.image} alt={recipe.name} className="category-image" />
              <p className="category-name">{recipe.name}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="category-section">
        <h2>🌸 Classic Recipes</h2>
        <div className="category-grid">
          {classicTop.map((recipe) => (
            <Link key={recipe.id} to={`/recipe/${recipe.id}`} className="category-card">
              <img src={recipe.image} alt={recipe.name} className="category-image" />
              <p className="category-name">{recipe.name}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="browse-btn-container">
        <BrowseButton />
      </div>
    </div>
  );
};

export default Home;
