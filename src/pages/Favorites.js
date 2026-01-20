// import { useContext } from "react";
// import { AppContext } from "../context/AppContext";
// import RecipeCard from "../components/RecipeCard";

// const Favorites = () => {
//   const { state } = useContext(AppContext);

//   if (state.favorites.length === 0)
//     return <p>You have no favorite recipes yet.</p>;

//   return (
//     <div className="favorites-page">
//       <h2>My Favorites</h2>
//       <div className="recipe-grid">
//         {state.favorites.map((recipe) => (
//           <RecipeCard key={recipe.id} recipe={recipe} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Favorites;
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import RecipeCard from "../components/RecipeCard";

const Favorites = () => {
  const { state } = useContext(AppContext);

  if (state.favorites.length === 0)
    return (
      <div className="no-fav-box">
        <h2>No Favorites Yet</h2>
        <p>Save your favorite recipes to see them here!</p>
        <button className="browse-btn" onClick={() => window.location.href = "/"}>
          Browse Recipes
        </button>
      </div>
    );

  return (
    <div className="favorites-page">
      <h2>My Favorites</h2>
      <div className="recipe-grid">
        {state.favorites.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default Favorites;
