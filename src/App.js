import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Home from "./pages/Home";
import CategoriesPage from "./pages/CategoriesPage";
import CategoryPage from "./pages/CategoryPage";
import RecipeDetails from "./pages/RecipeDetails";
import Favorites from "./pages/Favorites";
import TrendingRecipes from "./pages/TrendingRecipes";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import About from "./pages/About";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermOfService from "./pages/TermOfService";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import NotFound from "./components/NotFound";
import SearchResults from "./pages/SearchResults";

import "./App.css";
import "./Home.css";
import "./recipe.css";
import "./Profile.css";
import "./About.css";

function App() {
  return (
    <AppProvider>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/category/:name" element={<CategoryPage />} />
          <Route path="/recipe/:id" element={<RecipeDetails />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/trending" element={<TrendingRecipes />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/term-of-service" element={<TermOfService />} />
          <Route path="/search/:query" element={<SearchResults />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </Router>
    </AppProvider>
  );
}

export default App;